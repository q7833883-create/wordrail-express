# 小美角色制作

游戏造型以用户提供的 T-pose 三视图为准。黑长双马尾、CUSP 黑短背心、牛仔短裤、条纹过膝袜及黑靴是三套皮肤共用的视觉特征。全身定妆图用于比对脸型和妆容。原始参考和模型权重保存在本机素材目录。

## 从三视图到 Blender

使用 Blender 运行 `tools/prepare-xiaomei-views.py`，参数为包含 `xiaomei-three-view.webp` 的目录。脚本输出同尺度的正、侧、背三张透明 PNG 以及相机文件。

使用 [Pixal3D Windows 运行包](https://github.com/raven38/pixal3d.cpp/releases/tag/v0.10.1-desktop-alpha)和[多视图 GGUF 权重](https://huggingface.co/raven38/pixal3d-q8_0-v1)。按发布清单核对权重 SHA-256。将 `views` 目录作为多视图输入，生成 1024 分辨率 GLB。记录最终选用的随机种子和运行包版本。

```sh
blender -b --factory-startup --python-exit-code 1 --python tools/export-xiaomei.py -- prepare xiaomei-raw.glb xiaomei.blend
```

在 Blender 中校对人物的正、侧、背轮廓，修复手指、发束和面部拓扑。校准共享骨架和权重参照网格 `WeightDonor`，将裸露皮肤、衣物、左右马尾分成独立网格。左右马尾网格命名为 `HairTail_L` 和 `HairTail_R`。服装组沿用游戏的三个 `Outfit_*` 节点，动画名称沿用 `idle`、`run`、`jump`、`land`、`slide`、`hit`。

```sh
blender --factory-startup -b xiaomei-fitted.blend --python-exit-code 1 --python tools/export-xiaomei.py -- bind xiaomei-bound.blend
blender --factory-startup -b xiaomei-bound.blend --python-exit-code 1 --python tools/export-xiaomei.py -- export src/assets/character/runner.glb
node --experimental-strip-types tools/check-runner-asset.mjs
```

重点检查跑步摆臂、滑铲和落地时的双马尾与肩背接触。正式资源须满足每套可见网格最多 30,000 三角面、贴图 1024×1024、完整 GLB 不超过 8,000,000 字节。
