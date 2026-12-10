# 角色资产与验收

游戏从 `src/assets/character/runner.glb` 加载模型、服装、贴图和动画。骨骼使用 Mixamo 兼容关节命名。人体、基础贴图和服装网格来自 [HumanForge 的 CC0 素材包](https://github.com/abdulrehman043/humanforge/blob/b629cbc9106f0565c909c4fa15cd91e5c98b38cf/LICENSE.ASSETS.md)，上游是 MakeHuman／MPFB2。服装配色、光纹和粒子使用本项目的设计。

六个动作从 [Quaternius Universal Animation Library](https://quaternius.itch.io/universal-animation-library) 的 CC0 动画重定向。滑铲由低姿动作调整成单腿前伸，移除水平根位移，由游戏物理控制移动与起落。动画状态由 AnimationMixer 淡入淡出。

- 晨线信使（普通）使用织物材质。
- 极光巡线员（稀有）加入青色流动光纹和菲涅尔描边。
- 星火列车长（传说）加入橙金光纹、辉光和粒子。降低画质时减少粒子并关闭角色辉光，开启减少动态效果时关闭粒子。
- 在设置里选择角色皮肤。WebGL 使用骨骼角色，Canvas 兼容渲染沿用原有角色。

## 资源清单

| 项目 | 大小或数量 |
| --- | ---: |
| 打包 GLB | 4,448,424 字节 |
| 晨线信使可见网格 | 26,022 三角面 |
| 极光巡线员可见网格 | 27,898 三角面 |
| 星火列车长可见网格 | 30,000 三角面 |
| 内嵌贴图 | 16 张，均为 1024 × 1024 |
| 内嵌动画 | 6 段 |

运行 `node --experimental-strip-types tools/check-runner-asset.mjs` 获取逐张贴图体积、角色面数和动作清单。

## 游戏截图

使用桌面 Edge 的移动视口运行构建产物。1.16.19 拉近了竖屏镜头，并将角色视觉模型放大 12%。真机帧率已移出本次验收。

[晨线信使](runner-screenshots/courier.jpg) · [极光巡线员](runner-screenshots/aurora.jpg) · [星火列车长](runner-screenshots/nova.jpg)
