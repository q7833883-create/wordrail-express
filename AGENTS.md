# Wordrail Express — Agent 规则

- 这是《词轨快线 · WORDRAIL EXPRESS》：原创 3D 四六级英语跑酷游戏，Three.js + Vite + TypeScript，竖屏优先。
- 在线试玩：https://cmd.kingwang.me （由维护者部署 dist 到静态主机；本仓库只放源码，`dist/` 不入库）。
- 改代码前先读 README.md；词库改动必须读 VOCABULARY.md，音频改动读 AUDIO.md。
- 每次完成可玩版本更新后：跑 `npm test` 和 `npm run build`，两者都必须通过；更新 `package.json` 版本号；汇报改动与测试结果。测试或构建失败先修好，不许把坏版本当完成。
- 保持手机 60fps 目标：对象池、控制 draw call、后处理与阴影按性能分档。
- 不复制任何现有游戏的角色、美术、音乐或商标；不引入付费 API；不把 API Key / Token 写进代码或仓库。
- 词库数据许可见 VOCABULARY.md 与 LICENSE，不要删除第三方许可文件。
