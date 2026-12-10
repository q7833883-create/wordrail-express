# 小美 1.16.20

游戏造型以提供的 T-pose 三视图为准。黑长双马尾、CUSP 黑短背心、牛仔短裤、条纹过膝袜和黑靴为三套皮肤共用的造型。参考图及下载权重保存在本机。

| 皮肤 | 外观 | 实装截图 |
| --- | --- | --- |
| 小美 · CUSP 原版 | 布料纹理和深色发束 | [游戏画面](xiaomei-screenshots/courier.jpg) |
| 小美 · 极光 | 青色亮边与流动光纹 | [游戏画面](xiaomei-screenshots/aurora.jpg) |
| 小美 · 虹焰 | 彩色边缘光、粒子和选择性辉光 | [游戏画面](xiaomei-screenshots/nova.jpg) |

[普通皮肤正面](xiaomei-screenshots/portrait.png)

## 资源清单

最终 GLB 为 **4,739,164 字节**。每套在场景中显示 **28,037 个三角面**。内嵌 6 个动画，含跑步、跳跃、落地、滑铲、受击和待机。每张贴图均为 1024×1024。

| 内嵌贴图 | 字节 |
| --- | ---: |
| Xiaomei-Original | 282387 |
| Xiaomei-Roughness | 19533 |
| Xiaomei-BlackHair | 116921 |
| Xiaomei-Aurora-Emission | 64323 |
| Xiaomei-FabricNormal | 20713 |
| Xiaomei-Aurora | 298521 |
| Xiaomei-Nova-Emission | 66871 |
| Xiaomei-Nova | 305648 |

## 重建和导出

使用 `tools/prepare-xiaomei-views.py` 将三视图拆成同尺度透明 PNG，生成相机文件。将 `views` 目录作为 [Pixal3D](https://github.com/raven38/pixal3d.cpp/releases/tag/v0.10.1-desktop-alpha) 的多视图输入，使用 [Q8 多视图权重](https://huggingface.co/raven38/pixal3d-q8_0-v1)。比较种子 42 和 73 的网格后选用 42。本机显存无法完成 Pixal3D 贴图阶段，因此使用 Pixal3D 网格和 Blender 的三视图投影烘焙。

骨骼和六段动作沿用 1.16.19 的 Mixamo 兼容骨架和 CC0 Quaternius 动作。可从提交 `32d3ebe232378857dc4bfef69824964d0cad5093` 的 `src/assets/character/runner.glb` 提取参考动作。服装、头发和左右马尾都是独立网格。马尾各绑定三节骨骼，运行时随移动和转向摆动。低画质减少粒子并关闭角色辉光。

```sh
blender -b --factory-startup --python-exit-code 1 --python tools/prepare-xiaomei-views.py -- reference
trellis-cli --views reference/views --models pixal3d-models --seed 42 --res 1024 --max-tokens 9500 --threads 6 --atlas 1024 --no-texture xiaomei-raw.glb
blender -b --factory-startup --python-exit-code 1 --python tools/build-xiaomei.py -- xiaomei-raw.glb reference/views motion-reference.glb output 180
blender --factory-startup -b output/xiaomei.blend --python-exit-code 1 --python tools/export-xiaomei.py -- export src/assets/character/runner.glb
node --experimental-strip-types tools/check-runner-asset.mjs
```

竖屏镜头进一步拉近，人物显示比例由 1.12 调整到 1.20，镜头稍多跟随换道以保留边轨视野。截图来自桌面 Edge 的移动视口。当前 ADB 未发现安卓真机，真机 60 FPS 和传说特效 55 FPS 待测。

## 1.16.21 人体、蒙皮与动作

保留 Pixal3D 小美的脸和黑色双马尾。躯干、四肢和靴子换用 [HumanForge 的 CC0 成人女性网格](https://github.com/abdulrehman043/humanforge/blob/b629cbc9106f0565c909c4fa15cd91e5c98b38cf/LICENSE.ASSETS.md)，使用同一套 Mixamo 兼容骨架。大臂、前臂、大腿和小腿的中段随对应骨骼刚性转动，在肩、肘、腕、髋、膝和踝周围保留平滑过渡。衣服边沿沿既有拓扑切分，保留 UV 和蒙皮权重。跑步的摆臂和视线独立调整，落地缓冲跟随触地状态，另有滑板和火箭背包姿势。

新版 GLB 共 **2,742,008 字节**，每套 **27,379 个三角面**，8 个动作，贴图 1024×1024。

准备 HumanForge 提交 `b629cbc9106f0565c909c4fa15cd91e5c98b38cf` 的检出和 CC0 [glTF Universal Animation Library](https://github.com/J-Ponzo/gltf-universal-animation-library/tree/e24c23cf2a1323488a3faa226ea7ea21f644b73e) 的 glTF 与同目录 BIN。以下用 1.16.20 的 Blender 文件作为头像来源。

```sh
node tools/export-xiaomei-donor.mjs /path/to/HumanForge donor.glb
blender -b --factory-startup --python-exit-code 1 --python tools/rebuild-xiaomei-body.py -- portrait.blend donor.glb reference/views output
blender -b output/xiaomei.blend --factory-startup --python-exit-code 1 --python tools/export-xiaomei.py -- export base.glb --mesh-only
node tools/retarget-xiaomei.mjs base.glb /path/to/AnimationLibrary_Godot_Standard.gltf src/assets/character/runner.glb
node --experimental-strip-types tools/check-runner-asset.mjs
```
