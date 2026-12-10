# 邮箱登录与云存档（预览）

仅在 `VITE_WORDRAIL_SYNC_API` 配置 HTTPS 网关路由后显示入口。本预览不修改 DNS，不启用按量付费，不接入 GitHub 登录或 APK。未配置时不向云端发送请求。启用前应以两个测试账号和不同设备从官网域名验证发码、首次注册、已有账号登录、隔离、离线重试，再决定是否开启正式构建。

## 部署约束

- 先核对体验版额度、超额停服和到期日。用云开发已开启的邮件代发，不开独立的收费邮件推送。
- 新建独立 **HTTP 云函数**，设置 9000 端口。网关只为该路由关闭跨域代管，让函数处理 CORS；环境其他路由不动。关闭路径透传。默认网关域名仅用于开发验证，不能假设它具有生产可用性。
- 用所有者身份按顺序执行 `schema.sql` 和 `rpc.sql`。数据库不对公网开放直连。三张业务表在非公开 schema；唯一暴露的 RPC 按明确的操作名单调用，函数体首先拒绝匿名和普通用户，即使网关不检查 EXECUTE 授权也不会泄露数据。
- 云函数环境变量：`WORDRAIL_JWT_SECRET`（至少 32 字节密码学随机值）、`WR_CB_ENV_ID`、`WR_CB_PUBLISHABLE_KEY`、`WR_CB_SERVICE_API_KEY`（专用隔离环境的服务端 Key，绝不可进入 Git、官网或 APK）。只在确认网关会覆盖客户端同名头后，才可配置 `WORDRAIL_GATEWAY_IP_HEADER`；未配置时未知来源共用较严上限。
- 构建函数包：将 `scf_bootstrap` 与 `api.mjs`、`server.mjs`、`rpc-store.mjs` 打包（运行不依赖 npm 包）。不要把环境变量、日志或 ZIP 提交进仓库。健康路由不打印凭证，只验证连通性，不代表数据库或登录已配置。
- 首轮验证从 `https://cmd.kingwang.me` 发起 GET 和 JSON/Bearer 预检，检查 `Access-Control-Allow-Origin` 仅限官网。再测试异常 origin 被拒。正式公网如不能零新增成本，保持构建变量为空。

## 同步行为

游客继续使用既有本地存档。登录后账号各自保存本地数据与待同步队列，退出回到游客存档。首次全量拉取完成后，本地旧版本记录不标记为新数据，只补云端从未有过的词或纪录；有云端删除标记的词不补回。同一个浏览器只允许首次选定的一个账号继承游客记录。会话随浏览器标签保存；没有第三方 Cookie 依赖。短期 JWT 和一次性轮换的续期凭证只发给已验证用户，云端关闭会话后旧 JWT 也不能读写。

学习进度和待带跑词逐条比较写入时间，等时按变更 ID 决定；个人纪录不会向下覆盖。每个账号用事务内提交序号增量拉取，删除标记跟随正常增量。云端结果不在玩家正在跑酷时改状态。断网或限流不覆盖本地队列；下次联网尝试。不同设备的金币、皮肤、画质和打卡不参与同步。

## 独立验收页

在能访问腾讯云测试网关的电脑上，从本分支运行 `node cloud-sync/acceptance.mjs`，浏览器打开 <http://127.0.0.1:8793>。本地服务只监听回环地址，并固定转发到体验环境的 `/wordrail-sync-test`。它不会随游戏打包。请使用两个不同的测试邮箱，在页面输入各自收到的验证码。JWT 只在页面内存中暂存。

账号 A 登录后，可先点击「验证账号 A 存档读写并清理」，再点击「退出并检查会话撤销」验证旧 JWT 被拒绝。重新登录 A 并登录 B 后，点击「验证读写、隔离并清理测试记录」。验收页为两个账号分别写入同名的随机测试词标记，核对各自只能读到自己的记录，最后写入删除标记。「检查官网跨域预检」会直接向公网网关发送官网来源和非官网来源的 OPTIONS 请求。真实验证码与存档请求经本地转发，用来独立核对云端功能。完整官网浏览器联调仍需要从官网来源实际发起 fetch。

## 生产网关

- 使用 `node cloud-sync/production-sql.mjs` 生成生产迁移，以数据库所有者身份执行。生产使用 `wordrail_production_private` 和 `wordrail_production_store`，与验收数据、会话和限频计数分开。CloudBase 邮箱身份和环境额度由两个部署共用。
- 另建 HTTP 云函数，使用独立的 JWT 签名密钥和服务端 API Key，设置 `WORDRAIL_DEPLOYMENT=production`。优先在云函数的「API Key 设置」中选择生产密钥，由 CloudBase 注入。该函数的环境变量与 Worker Secret 使用同一个随机 `WORDRAIL_PROXY_SECRET`（至少 32 字节）。将 `/wordrail-sync-live` 指向生产函数，关闭路径透传和此路由的网关跨域代管。生产函数会拒绝缺少 Worker 凭据的直接请求。
- 将 `worker.mjs` 部署到 Workers，绑定专用域名 `sync.kingwang.me`。仅转发 `/wordrail-sync` 下明确列出的 API，请求正文与响应不得缓存或写入日志。
- `node cloud-sync/acceptance.mjs --production` 只访问生产 Worker，使用专门的验收邮箱与可清理的测试标记。完成跨域、登录、双账号隔离、会话撤销和离线重试验收后，将 GitHub 仓库变量 `WORDRAIL_SYNC_API` 设为 `https://sync.kingwang.me/wordrail-sync`。清空变量并重跑 Pages 工作流可关闭网页登录入口。
