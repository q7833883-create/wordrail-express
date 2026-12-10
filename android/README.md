# 单词快跑 Android

安装 [GitHub 上的正式 APK](https://github.com/q7833883-create/wordrail-express/releases/latest/download/wordrail.apk)。游戏、四六级词库和发音随包提供，离线可正常游玩。Android 6.0+，建议使用更新过的 Android System WebView。

点击首页「公告」旁的「登录」，用和官网相同的邮箱接收验证码。登录后，两端同步学习进度、待带跑词和个人纪录。金币、皮肤、画质和打卡保存在各设备上。

APK 在 GitHub 上自动发布，不会在手机上静默安装。下载新版后打开并覆盖安装，保留应用内词本和成绩。不要先卸载。正式包 ID 固定为 `me.kingwang.wordrail`；如已有同 ID 的正式包，必须继续使用它原来的密钥。

从 v1.11.1 起，正式 App 打开时联网检查 GitHub 的最新正式 APK。有更新时在站台提示，点「下载更新」后校验安装包，再由安卓弹出安装确认。首次使用时可能需要允许单词快跑安装应用。较早的版本需先手动覆盖安装一次。

## 维护者：仅第一次配置签名

先备份长期使用的 PKCS12 密钥和密码，分开安全保存。若没有旧版 Android 签名，可在可信电脑生成新密钥：

```sh
umask 077
keytool -genkeypair -storetype PKCS12 -keystore wordrail.p12 \
  -alias wordrail -keyalg RSA -keysize 3072 -validity 10000 -dname 'CN=Wordrail Express'
```

在仓库 **Settings → Secrets and variables → Actions** 添加这两个 **Repository secrets**，不要把值放进聊天、Issue 或源码：

- `WORDRAIL_KEYSTORE_B64`：`wordrail.p12` 的 Base64 编码。
- `WORDRAIL_KEYSTORE_PASSWORD`：生成密钥时输入的密码（PKCS12 使用同一密码）。

如电脑已经登录了具有仓库管理权限的 GitHub CLI，可直接从本地文件写入，不必复制到网页：

```sh
base64 < wordrail.p12 | tr -d '\r\n' | gh secret set WORDRAIL_KEYSTORE_B64 --repo q7833883-create/wordrail-express
gh secret set WORDRAIL_KEYSTORE_PASSWORD --repo q7833883-create/wordrail-express
```

合并到 `main` 后，Actions 自动运行网页测试、编译、打包、验证签名，再把固定文件名 `wordrail.apk` 和 SHA-256 校验文件发到 Releases。每次发布都跟踪对应的源码提交，Android 安装版本号递增。补配密钥后可从 **Actions → Build and publish Android APK → Run workflow** 对 `main` 重跑。不要重命名该工作流文件或更换签名密钥，否则可能无法覆盖安装。签名缺失或失败不会替换上一版可下载的正式包。

## 本机打包测试版

正式版可以在游戏内的「设置」手动检查更新。手动检查或启动提示都先显示下载进度，校验完成后再处理安卓安装权限。

Linux、JDK 17+、Node 24、Android SDK Platform 35 及 Build Tools 35.0.0：

```sh
npm ci
npm test
npm run build
bash android/build-apk.sh preview
bash android/check-apk.sh android-out/wordrail-preview.apk me.kingwang.wordrail.preview
```

测试版用独立的包名和临时签名，可与正式版并存，但测试版之间不能保证覆盖安装，也不作为正式发布。测试版的数据不会转入正式版。

验证邮箱登录时，设置公开的 `VITE_WORDRAIL_SYNC_API=https://sync.kingwang.me/wordrail-sync`，并使用 `npm run build -- --mode android`。验收使用测试邮箱和测试进度。

## 桌面图标

「字母跑鞋」为原创浅色矢量插画，源稿是 `android/art/launcher.svg`。Android 8 起使用独立背景和前景，随系统裁成圆形或圆角等图标；Android 13 起另带主题图标轮廓。Android 6–7 使用同图案的圆角版。

图标资源已入库，日常打包不需要图形软件。改动原稿后，用 Python 3 和 Inkscape 1.x 重新导出：`python3 android/art/render-launcher.py`；追加一个 PNG 路径可同时导出大图预览。
