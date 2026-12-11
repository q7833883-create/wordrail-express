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

## 1.16.21 角色体态、庆祝与 2K 贴图

保留 Pixal3D 小美的脸和黑色双马尾。躯干、四肢和靴子使用 [HumanForge 的 CC0 成人女性网格](https://github.com/abdulrehman043/humanforge/blob/b629cbc9106f0565c909c4fa15cd91e5c98b38cf/LICENSE.ASSETS.md) 和 Mixamo 兼容骨架。大臂、前臂、大腿和小腿中段各随自己的骨骼转动，关节附近平滑过渡。上臂、前臂沿同一个屈肘平面摆动。收窄肩胯和腰，腹部保留浅线条。网格与骨架一起调整骨盆、膝盖的位置，让腿部略长。

庆祝用独立动作，转正面后单手举高、抬头眨眼。腾空时一腿伸直、一腿后翘，躯干保持直立。镜头先展示腾空，再推进到抬头眨眼的面部特写。眼线和唇线在重投影时单独增强。高画质手机绘制比例上限为 2.5×，同时受设备原生像素比、像素预算和 GPU 尺寸上限约束。

黑发、皮肤、面部、眨眼、三套服装及靴子的底色贴图均为 2048×2048。CUSP 背心收实黑位，牛仔短裤由正、背面参考图重投影口袋和走线，袜纹以同一高度函数对称绘制。极光和虹焰自发光纹路沿用原图，法线、粗糙度和发光贴图为 1024×1024。

新版 GLB 共 **5,758,732 字节**，每套 **27,499 个三角面**，9 段动作。

准备 HumanForge 提交 `b629cbc9106f0565c909c4fa15cd91e5c98b38cf` 的检出和 CC0 [glTF Universal Animation Library](https://github.com/J-Ponzo/gltf-universal-animation-library/tree/e24c23cf2a1323488a3faa226ea7ea21f644b73e) 的 glTF 与同目录 BIN。以下用 1.16.20 的 Blender 文件作为头像来源。

```sh
node tools/export-xiaomei-donor.mjs /path/to/HumanForge donor.glb
blender -b --factory-startup --python-exit-code 1 --python tools/rebuild-xiaomei-body.py -- portrait.blend donor.glb reference/views output
blender -b output/xiaomei.blend --factory-startup --python-exit-code 1 --python tools/export-xiaomei.py -- export base.glb --mesh-only
node tools/retarget-xiaomei.mjs base.glb /path/to/AnimationLibrary_Godot_Standard.gltf animated.glb
blender -b --factory-startup --python-exit-code 1 --python tools/texture-xiaomei.py -- animated.glb reference/views/front.png src/assets/character/runner.glb output/textures
node --experimental-strip-types tools/check-runner-asset.mjs
```

## 1.16.23 体态与材质校正

以 1.16.22 的 GLB 为输入，不重绑骨骼、不重定向动画。按下列顺序处理底色与可见网格，最后校验九段动作、三套皮肤和原有网格面数：

```sh
python tools/finish-xiaomei-colors.py runner-1.16.22.glb runner-colors.glb
python tools/refine-xiaomei-silhouette.py runner-colors.glb runner-shaped.glb
node --experimental-strip-types tools/check-runner-asset.mjs runner-shaped.glb
```

两个 Python 脚本用于离线资产制作，不增加运行时依赖。前者需 Pillow 和 NumPy，后者需 NumPy。体态处理只写顶点位置、法线和相应包围盒：头部与头发一起调整；躯干与服装共用轮廓；下移裤裆和胯部网格来缩短腿的视觉比例，不改髋膝踝骨段或脚底接触点。原有动画轨道、蒙皮权重、UV、发光图与游戏判定保留。

固定顶点取样：正脸同一组点宽 +9.0%，可见腿内侧长 −6.4%，肩宽 +4.4%，腰周 −11.2%。从靴底到发冠、用下颏到发冠计一头，得到约 7.37 个头高；这不是改动腿骨长度。三套服装网格彼此一致。

当前纹理以既有 2048² 正脸/眨眼投影为底图；没有把游戏截图当成三视图，也没有改脸部 alpha。原始正、侧、背三视图和头像 Blender 文件未随仓库提供，拿到原始文件后才可完成源图重投影和颈部拓扑接合。现有修订按原 UV 提亮皮肤、收实黑发和背心、还原蓝牛仔，并以同一物理高度重画左右袜纹。2K 底图保留，原法线、粗糙度和发光图逐字节保留。

## 1.16.24 还原脸型

1.16.23 对脸部横向拉伸并压低发顶，庆祝特写里显得更圆。新版恢复 1.16.22 原脸顶点和法线，不改新底色与眨眼图，也不改变下颏和颈部接合的位置。发型只在发冠最高处削减约 18 mm，不压前额发际线。按同一靴底／原下颏／发冠口径约 7.55 个头高；肩、腰、腿与三套服装保持 1.16.23。重建命令不变，使用本提交的体态脚本。

## 1.16.25 按原三视图重新投影

本轮取得用户提供的 1920×1280 正、侧、背参考图。正面从原图定位刘海下的眉眼、鼻尖、鼻翼、嘴唇和腮红，侧面用于脸颊与耳区的遮挡边缘，避免把眼睛或嘴唇贴到太阳穴。背面按马尾结构核对。中性与眨眼使用同一人的参考底色。原图留在私有工作区，不随仓库分发。

```sh
python tools/finish-xiaomei-colors.py runner-1.16.22.glb runner-colors.glb --turntable /path/to/authorized-three-view.jpg
python tools/refine-xiaomei-silhouette.py runner-colors.glb runner-shaped.glb
python tools/add-xiaomei-reference-details.py runner-shaped.glb runner-final.glb
node --experimental-strip-types tools/check-runner-asset.mjs runner-final.glb
```

第三步只为参照图的黑颈圈、发顶、发尾与颈部接合处添加共用的少量支撑面；原脸型、旧网格、UV、原骨架、九套动作和原有材质设置不重写。三套衣服共用新增细节，保留 PBR 和发光图。补面不等于焊合旧扫描网格；侧鬓和下颌仍可见少量原来的锯齿。正面和侧面用同角度截图对照，游戏镜头另验跑步、庆祝及眨眼。

## 1.16.26 平肩修整

沿原三视图调整肩颈轮廓：降低颈根外侧高起的斜方肌，略抬肩峰，肩宽不变。躯干和三套服装轮廓同步修整。脸、颈圈、侧鬓、骨架、权重、九段动画和所有贴图均未改；侧鬓碎面与下颌至脖子的旧接缝仍需后续修复。

```sh
python tools/refine-xiaomei-shoulders.py runner-final.glb runner-flat-shoulder.glb
node --experimental-strip-types tools/check-runner-asset.mjs runner-flat-shoulder.glb
```

## 1.16.27 小美积木人偶

角色采用圆柱头、印刷表情、C 形握手和带膝轴的双腿。暖象牙色用于脸、颈部、手臂和腿部皮肤。日系高层次刘海从偏分发根向眉间散开，耳前分束延伸到眼尾、颧骨和下颌。双马尾、CUSP 背心、牛仔短裤和条纹袜沿用小美的造型。上臂最宽处为 0.100 模型单位，大腿为 0.155。

![小美正面、侧面与游戏庆祝镜头](xiaomei-screenshots/brick-1.16.27.webp)

从 1.16.26 的 GLB 重建，新网格采用硬质零件蒙皮，马尾沿原骨链混合。58 个关节、逆绑定矩阵和九段动作的关键帧沿用交接版。脚本直接绘制中性与眨眼表情、服装印花和极光、虹焰发光纹。离线依赖为 NumPy 和 Pillow。

```sh
python tools/build-xiaomei-brick.py runner-1.16.26.glb src/assets/character/runner.glb
node --experimental-strip-types tools/check-runner-asset.mjs
```

最终 GLB 为 1,584,044 字节，每套服装显示 10,216 个三角面。三套服装均在 390 CSS px 的 WebGL2 游戏中完成字母拾取、举手眨眼、一次奖励与复跑。安卓真机帧率待测。

## 1.16.28 印刷眼睛与眨眼

放大双眼，补出眼白、琥珀色虹膜和两点高光。庆祝时闭眼的弧线与新眼形配套。使用上方同一条命令重建，最终 GLB 为 1,587,216 字节，每套仍为 10,216 个三角面。

![小美全身、新眼形与举手动作](xiaomei-screenshots/brick-1.16.28.webp)
