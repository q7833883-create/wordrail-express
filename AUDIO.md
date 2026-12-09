# 音频来源与重建

- **背景音乐**《Harbor Switchback / 滨水折返线》是为词轨快线新写的 16 小节原创配乐，106 BPM。和声垫、木质拨音、低音、鼓、节拍和残响均由代码合成；没有采样商业曲目、轨道提示音或现实列车广播。源旋律和合成器见 `tools/make-audio.py`。左右声道独立混音，跨小节末端的尾音环绕到开头；带无缝时长信息的 MP3，实测还原音频长度 36.226 秒。个别移动浏览器的循环调度仍可能有极短停顿。
- **单词朗读**：使用本机 FFmpeg 7.1.5 的 Flite 2.2 / CMU `slt` 美式女声在构建阶段逐词合成，只打包渲染后的 MP3，不随游戏分发合成器、英文词典或原始语料。为 30 个容易因词性而改变读音或重音的词条单独指定音素（例如动词 record、separate 与名词 survey），重建时核对合成器实际采用的音素、重音后再编码。不是由外教录制或逐条审音。词的拼写来自游戏的原创分级练习集；同一拼写的义项共享同一条读音。语料、模型与工具的权利属于各自权利人；不暗示 CMU 或其他机构认可本游戏。[Flite 授权文本](https://github.com/festvox/flite/blob/master/COPYING) 与 [SLT 声音注册源和声明](https://github.com/festvox/flite/blob/master/lang/cmu_us_slt/cmu_us_slt.c)。本机分发包提供的原文声明附在 `public/audio/FLITE-NOTICES.txt`，不是项目其余文件的许可证。
- **接口**：音乐为 `audio/harbor-loop.mp3`，单词为 `audio/words/<小写拼写>.mp3`，均相对应用地址。词包 22.05 kHz 单声道 MP3；移动端按需加载当前单词。设备不允许播放或未提供音色时，中文文字和选道仍应独立工作。
- **重建**：从项目根目录运行 `python3 tools/make-audio.py --all`，然后 `python3 tools/check-audio.py`。只重建配乐用 `--music`，只更新词音用 `--words`。需要 Python 3、NumPy、含 Flite 与 libmp3lame 的 FFmpeg，Flite 原生运行库与 CMU US SLT 语音库，以及可读取 TS 的 Node 22.18+。只运行或试玩成品不需要这些工具。
- **验收边界**：校验会逐个解码成品，核对拼写覆盖、音量、长度、缺失、削波，以及配乐循环边界。它不代替听辨审校，也不证明真机扬声器或浏览器权限状态。

- **1.1 词库扩展**：仍随包保留首版人工策划词条的 359 个音频；词库自动扩展部分按需使用设备英语朗读。设备没有可用英文声线时只保留文字，不请求不存在的 MP3。生成工具只重建实际随包的部分。

## 1.5 原创运行音效

`src/audio.ts` 在设备端生成短立体声 PCM，不引用任何现成游戏的旋律、声源、采样或音频文件。`letter(index)` 的玻璃音逐格升高；拼齐单词使用错位的 E–B–F♯–D 音型、D6/9 空旷和声、空气层和交叉反射尾音。错答提示用短促温和的下降音型，保留朗读的空间。来车提示为两层柔和铁路号音；撞车音从金属接触、橡胶压扁转为延后的飞离气流与俏皮滑音，对应约 0.88 秒的画面。金币按即刻主音和少量短促副音处理，连捡时最多排入约 55 毫秒内的三个音，限制并发并随高频音适度减弱。

音效、音乐、朗读的独立音量和总开关保留。无 Web Audio 或未授权播放时，玩法和文字反馈不依赖声音。运行 `node tests/audio.test.mjs` 验证音频数学指标和路由逻辑。可选设置 `WORDRAIL_SFX_WAVS=/tmp/wordrail-sfx` 将七类原始合成音另存为 WAV，供听辨，不影响正式构建。
`CHROMIUM=/实际/Chromium node tests/audio-browser.mjs` 使用 Chromium 原生 Web Audio 离线图进行同一组音效的连播、静音和峰值测试，不需要网站或音频输出设备；实体手机的主观听感仍需要单独试听。

## 拼词庆祝更新：《Harbor Laurels / 滨水桂冠》

拼词庆祝换成 1.82 秒的原创交响风格短奏。跳跃上行的弦乐先起，圆号感和短号感的铜管接过，定音鼓、钹和轻铃点亮约 0.7 秒的 D 大调终止，随后由弱合唱与短教堂式反射收尾。1.16 秒后开始给单词朗读让位，1.4 秒后仅留很轻的空间尾音。乐句和音色均由本项目自行合成，没有取样原声、现成游戏配乐或商业曲目。播放器接口、其他音效及音量设置不变。

## 1.11 Kokoro 美音

全库 7,320 个拼写使用 Kokoro-82M v1.0 Q8 的 af_heart 美式女声。构建脚本使用游戏已有的美式音素与重音，转换为模型的符号后离线渲染。音频用同样的 MP3 与分片格式分发，网页和 APK 无需模型或外部接口。Kokoro 权重采用 [Apache 2.0 授权](https://huggingface.co/hexgrad/Kokoro-82M)，模型及推理工具不随游戏分发。

重新生成时准备 [ONNX 版模型、af_heart.bin 和 tokenizer.json](https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX/tree/main)，在构建环境安装 onnxruntime、numpy 和 lameenc 后运行：

```sh
python tools/make-kokoro-speech.py --model model_quantized.onnx --voice af_heart.bin --tokenizer tokenizer.json --out /tmp/wordrail-kokoro
```

先在临时目录生成并检查音频，再用生成的 MP3 和分片替换对应资源，运行 `npm test` 和 `node tools/voice-assets.mjs pack`。

## 旧版 Flite 全词库美音和连续朗读

所有 **7,320 个唯一拼写**（对应 7,324 个义项）现在都有随站发布的美式合成音频。原 359 条词音仍走原 MP3 路径；另外 6,961 个拼写用同一 CMU SLT 美式音色构建成 291 个分片。分片最多包含 24 个独立 MP3；首次点读只读取一个小分片，不下载整套语音。手机优先用已由点击解锁的 Web Audio 解码、播放；必要时退回浏览器的媒体播放器。普通读词只有在本地媒体不可用时才尝试设备明确报告的本机 `en-US` 声线，不使用设备默认语言、联网语音或第三方 API。听力题只接受随站音频，未能及时播放时改为同一道词义题。

新增录音依据 [固定版本的 CMU Pronouncing Dictionary](https://github.com/cmusphinx/cmudict/tree/74790861f652b15e4ac49015a90074ad62a27690) 和构建机 Flite 的发音规则；6,897 个扩展词匹配前者，其余 64 个使用 Flite 规则或有短语拆读。71 个扩展词（含 `read`、`lead`、`bass`、`résumé` 等）按当前词性、义项或拼写固定音素，并对照合成结果校验。音标来自实际美式合成音素；包括原有审校录音的音标对齐。新增 MP3 根据音素边界保留弱辅音及收尾，不按音量裁断，不作人声录音或逐词外教审音的承诺。词本会播完当前词再读下一词；快速连点时只保留最后一个未开始的手动请求。连续点同一个正在朗读的词会合并。听力题仅在首遍结束且有充足时间时重播，过门后不会启动排队的旧题语音。显式静音、切到后台或暂停仍可停止当前播放。

需要重建时：

```sh
curl -fL https://raw.githubusercontent.com/cmusphinx/cmudict/74790861f652b15e4ac49015a90074ad62a27690/cmudict.dict -o cmudict.dict
python3 -B tools/make-speech-packs.py --cmudict cmudict.dict
WORDRAIL_VERIFY_PCM=1 node tests/audio-pack.test.mjs
```

除上文 Flite 要求外，分片工具需要可从 Python 载入的 `libmp3lame`。完整重建不修改原 `public/audio/words/` 下的审校 MP3。CMUdict 授权随 `public/audio/us-v1/CMUDICT-LICENSE.txt` 一起分发；LAME 只用于构建编码，未随站发布。测试检查全库索引和分片边界，并用 FFmpeg 解码 19 个代表词和短语，校验可听部分与末尾裕量；实际移动设备扬声器和个别音色的听感仍需实机抽听。

## 1.6.6 朗读听感和伴音避让

在构建机对全部 7,320 个原有录音做统一母带处理：轻抬声音的低中频，适度压低刺耳频段，对非常尖锐的瞬时齿音作温和处理，并统一常态音量。没有更换合成音色、重读单词、修改音标或裁掉辅音；各片段解码后的采样率和采样数与原版逐词一致。网页播放器和 Web Audio 都读取同一批处理后的媒体。291 个分片合计约 20.32 MiB，最大分片 93,440 字节，仍按需请求。

人声播放时，背景音乐柔和降低约 11 dB，金币和追赶哨声降低约 11 dB，其他音效仅轻度让位，读完自动回到设定音量。仍保留独立设置；设备临时不可用时才尝试本机美式英语声线，其音色由系统决定。

重建时用前文命令生成**尚未处理**的原始 MP3 和分片，再运行下列命令（依赖 SciPy、NumPy、libmpg123、libmp3lame）。不要给已处理的 MP3 再执行一轮母带。检查通过后，只把输出目录里的 `words/*.mp3` 与 `us-v1/*.bin` 覆盖到 `public/audio` 的对应位置即可。

```sh
python3 -B tools/master-pronunciation.py public/audio /tmp/wordrail-voice-master --check-output
```

全库逐个解码校验长度及峰值；清亮频段相对人声主体的中位能量降约 5 dB。浏览器离线图检查了避让和恢复，手机外放的实际听感仍需设备试听。

### GitHub 源码与离线安装

GitHub 仓库的 `voice-source/` 包含按校验清单分块的完整语音资源。`npm ci` 自动在本地恢复并校验 `public/audio/words/*.mp3` 与 `public/audio/us-v1/*.bin`，不另行下载语音或改变游戏的网址和音频内容。需要手动恢复可运行 `node tools/voice-assets.mjs restore`；替换或重新生成音频后，用 `node tools/voice-assets.mjs pack` 更新并提交清单和分块，不提交还原后的副本。

## 1.14 四六级专项发音

构建从本项目的 [Release 音频包](https://github.com/q7833883-create/wordrail-express/releases/tag/audio-cet46-20261210) 取用 `cet-audio.zip`。按 `CET-4/`、`CET-6/` 中的词名分别找发音，分别覆盖 3,442、5,117 个词；同词在不同级别不强行共用。同包少数词组的下划线在构建时映射为词库中的空格。原始 MP3 保存在 Release，不换声线；词卡音标只是参考，不标注这批音频为特定口音。

`npm run build`（以及 `npm run dev`）会先下载并校验固定 SHA-256，再按词库检查 ZIP 文件名与覆盖。不会把 ZIP 或解压后的 MP3 提交到 Git。已有本地 ZIP 可使用环境变量 `CET_AUDIO_ZIP`，或保存到 `.cache/cet-voice/cet-audio.zip`。下载需支持 HTTPS 的系统 curl（GitHub Actions 与现代 Windows 都提供）。若文件尚未缓存且无法联网，构建会报错，避免静默发布没有新音频的版本。

浏览器只按需加载当前单词对应的同站 MP3，不下载整包；Android 构建使用同一 dist，装好后可离线朗读。单条音频加载失败时优先用旧版随包读音，再依原规则处理设备发音或文字回退。音频来源、词名匹配和部分样本可解码性已验证；没有逐词听辨或真机审音。

### 1.14.1 不重新编码的静音裁尾与共用

发布构建使用 libmpg123 或 FFmpeg 解码校验，只移除尾部完整 MP3 帧。将低于 −65 dBFS 峰值且低于 −80 dBFS 均方根的末尾视为近静音，最后一个非静音窗口后至少保留 240 毫秒；只要裁后的 PCM 不是与原片段逐字节相同的前缀，就保留原文件。不同级别的同名词只在裁尾后文件相同或解码 PCM 完全相同时共用；仍然保留两级各自的词库和播放范围。音频没有重新编码。

两级音频采用同站资源；四级会读取小型清单以判断哪些录音与六级共用。构建会生成普通文件名的 `inventory.json`，避免安卓工具漏打包隐藏的校验标记。发布流水线启用 `CET_AUDIO_TRIM=1`，需要 FFmpeg；本地开发没有 FFmpeg 的话可照常构建原版音频（`CET_AUDIO_TRIM=0` 可明确选用原版）。无 MP3 或 ZIP 入库。带重音、空格和撇号的词形仍按原拼写查找，磁盘文件名使用 ASCII 转义，以兼容安卓 APK 打包工具的 ZIP 文件名。
