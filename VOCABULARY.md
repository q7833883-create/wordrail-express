# 《单词快跑》词库与词频来源

## 1.17.0 双语词卡

四级 3,442 词，六级 5,117 词，四级包含在六级内。保持原词条 ID、词头和级别，历史学习记录继续按 ID 读取。部分旧记录对应的主释义发生变化，未自动重置掌握度。

- src/cet-revisions.ts 在筛选后校订释义和词性。保留旧义用于干扰项排除，过时的搭配不参与出题。
- tools/cet-bilingual.json 含 2,110 条项目新编双语例句（含按词性分组编写的句型）。其中 1,330 条补缺，776 条替换无译文的旧例句，4 条调整多义词例句。旧数据及许可保留。其他仅按词形关联的例句在卡片上标明“用法参考”。
- npm run prepare:examples 合并旧分片、新增词源与校订层，生成离线 v2 分片。npm test、npm run dev、npm run build 会先执行此步骤。测试核对双语覆盖、修订条目词形和重点义项。覆盖检查不等于教师逐句审校。

## 历史清单（1.13.5）

- 四级 3,442 词、六级 5,117 词（四级全部也在六级）。依据委托方提供的 01-CET-4.txt、08-CET-6.txt 的词头筛选，**未把附件释义或音标原文放入仓库**。
- 保留 3,869 张同词义旧卡及其稳定 ID（含 5 张拼写对齐的旧卡）。排除词的旧记录不会被擦除，也不会再被复习或待带跑抽中。大写 Pole 和三月义项不沿用到小写 pole、march。
- 1,248 张新卡的释义/音标选自下述固定版本 ECDICT（MIT）及 [Word Atlas contributors](https://github.com/designfuchen/word-atlas/blob/a0116273219cd826303d0c2e5f485b3b342fb878/CONTENT_LICENSE.md)（CC BY 4.0），另有少量原创新编简释；按门牌长度选取完整义项，不截断为半句话。自动选取的释义尚未逐词审校。
- 当前 3,787 张卡有离线例句（四级 2,579 张）。其中 351 条是新增 Word Atlas 例句，保留原句与原译文，按单词匹配标为「用法参考」。新增单词不因此承诺都有真人录音，仍走原来的设备发音回退。
- 可用原两份清单和固定词源重跑：`python3 tools/make-cet-selection.py 01-CET-4.txt 08-CET-6.txt ecdict.csv word-atlas.json`。词库变更应同时通过 `npm test` 的词头全量匹配检查。

## 历史底库 · WR-LEX-2.0

原个人学习底库包含 **7,322 个显示词形，7,324 张可练卡片**。四级 **5,260 张**，六级 **7,225 张**，其中 5,161 张在两个入口共用学习记录。六级线路纳入补充表的基础词，不只考带星词。保留原版 361 张手写卡、ID、释义和旧记录；同词不同义（如 *charge* 的收费、充电）继续分开。新版增加的绝大多数为自动生成卡，**未经教师逐条复核**；高频多义词优先补短语境。

## 覆盖口径

| 来源 | 包含与核对 | 许可 |
| --- | --- | --- |
| [skywind3000/ECDICT](https://github.com/skywind3000/ECDICT/tree/39cfb9672c0906b63569e0453c2e6abfb9ab182a) | 固定 CSV 中所有 5,805 个带 CET 标签的词形：四级 3,849，六级 5,407，交集 3,451。合并少量英美拼写和明显录入变体，仍从别名映射及继承原标签；基库共 5,791 个显示词形、5,793 张卡。 | MIT（[原始许可](https://github.com/skywind3000/ECDICT/blob/39cfb9672c0906b63569e0453c2e6abfb9ab182a/LICENSE)）。本站使用部分中文释义、词标及语料排名，没有捆绑整部词典或词典录音。 |
| [exam-data/CETVocabulary](https://github.com/exam-data/CETVocabulary/tree/1d8547ce8042380b41759f53a63d1beb6bfd72c1) · 个人学习可选补充 | 覆盖其标为“完整词表 · 词频顺序”的 5,278 行，含 1,253 个带星条目。只采用词头、六级标记和出现次数。4,025 个非星条目进四级和六级；带星条目进六级，已有 ECDICT 归属仍保留。别名及同形异义处理后 5,277 个索引键，带来 1,531 张以前没有的卡，无释义空缺。 | 数据作者为 exam-data/CETVocabulary 贡献者。适配数据块仍按 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) 提供。改动包括筛列、词形对照、级别并集、词频重新索引。**不包含此库的释义、音标、例句、真题原文或机器翻译**。 |
| 原版及新增编写内容 | 原版 361 张保留；新的常见多义词按本项目场景写短搭配。其余卡用 ECDICT 短释义和同词性干扰项池，不把释义拆到只剩无意义的片段。 | 本项目内容。原型中少量搭配源于委托方方案。发音与音乐见 [AUDIO.md](AUDIO.md)。 |

[中国教育考试网大纲入口](https://cet.neea.edu.cn/xhtml1/folder/16113/1588-1.htm)所列 2016 年修订版以 5,418 个**词目**为口径，六级用星号，并另处理词形、派生词与同形异义。本项目核对了上述两份可复核的资料，但没有把官方 PDF 原稿或派生词排版当作可再分发内容；**不声称逐项核准覆盖官方大纲全部词目、派生词或所有义项，不是考试院发布或认证的词库**。

## 游戏内词汇难度

普通模式使用上述新版筛选清单，不再使用完整底库。困难模式在同一清单上再用 `src/study.ts` 的入门词表筛选显示词形和别名，不按长度或词频误删，也不修改源卡片、词级归属、复习日期或已保存进度。该表是面向本游戏的编辑筛选，不是考试院难度评级。

## 高频字段

- `examCount`：补充表所统计的出现次数；上游语料混合四六级、考研和专四专八，**不是单独的考试官方频次**。`examRank` 仅对正次数定义，数字越小越靠前；同次数沿用固定来源行序。
- `rank`：ECDICT 语料排名。优先使用正值当代语料 `frq`（COCA），无该值再用正值 BNC `bnc`；别名优先取可用且排名最小的 frq，再取 bnc；两者皆无的置末。不能把这两个排名当作确切出现次数。
- 排名和列表按词形统计，不把同拼写的不同义项当作多次出现。自动卡常见多义词可带限定英文题面；没有人工语境的仅给词性提示。所有当前门牌不超过六个字。

## 维护与构建

`src/words.ts` 中 `TABLE` 是 MIT 基库的紧凑行表；`EXAM_DATA` / `EXAM_ADDITIONS` 是可独立去除的非商业补充表。已提交的生成结果可离线构建。要重新生成，先自行取得两个固定版本，然后在源码根目录运行：

```sh
python3 tools/make-vocabulary.py /path/to/ecdict.csv --cet-data /path/to/cet_full_list.json
python3 tests/verify_lexicon.py --ecdict /path/to/ecdict.csv --cet-data /path/to/cet_full_list.json
```

如只需要 MIT 基库（例如商业发行准备），**省略 `--cet-data` 重建**，确认两个补充块为空，再移除发行包中有关补充表的内容。可用 `python3 tests/verify_lexicon.py --base --ecdict /path/to/ecdict.csv` 校验；该步骤仅处理词库，商业发行仍应自行排查其他资产许可。无原始文件也可运行 `python3 tests/verify_lexicon.py` 检查当前个人学习版。已有义项改变时应另起新的稳定 ID，不应改写旧 ID 指向。构建包随附 [ECDICT MIT](public/licenses/ECDICT-MIT.txt) 与 [CETVocabulary attribution / CC BY-NC-SA 4.0](public/licenses/CETVocabulary-CC-BY-NC-SA-4.0.txt)。

固定输入的 SHA-256：

- [ecdict.csv](https://raw.githubusercontent.com/skywind3000/ECDICT/39cfb9672c0906b63569e0453c2e6abfb9ab182a/ecdict.csv)：`d1ecbdf9ee2b920afb6f430ca6b6bb9f559588cf0dff86e04bd255f9390843cc`
- [cet_full_list.json](https://raw.githubusercontent.com/exam-data/CETVocabulary/1d8547ce8042380b41759f53a63d1beb6bfd72c1/cet_full_list.json)：`2ef4e605968c133b2d8b1e37d6b52acdbf53945b86dfdbb0d8055531618981e7`

## 1.4 的词音与选项

本版本从同一固定 SHA-256 的 ECDICT CSV 中提取已有的发音转写与可核对的简短中文义项，不更换词源或教学词 ID。7,264 张卡有音标，缺少音标的词不显示占位符；359 个随包发音的实际名单由 `tools/make-audio-index.py` 生成。听音题只对随包可播放的录音开放。

动态选项会排除词库中收录的同词其他义项、同义词族和重合词形；有审定语境的示例优先使用固定选项。语境填空使用独立审核的固定三选一，不把整个词库自动转换成填空。自动筛查能降低歧义，不等于所有义项已逐条人工审阅。

## 背词页离线例句 v1

历史底库有 **6,626 / 7,324** 张词卡配例句（四级 5,034 / 5,260，六级 6,539 / 7,225）。它不是题门语料，既不替换原有义项也不参与出题。自动筛选尚未逐句人工校对；只匹配到词形、未确认对应释义的句子会标成「用法参考」。无例句时若有搭配，会明确标作搭配。没有使用上述 CETVocabulary 的例句，也没有从任何来源复制音频。

- 5,484 条选自 [Word Atlas contributors（词光）](https://github.com/designfuchen/word-atlas/blob/a0116273219cd826303d0c2e5f485b3b342fb878/CONTENT_LICENSE.md)，按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 署名。按词形及现有义项筛选并重新索引，仅使用英句和原有译文，未改句子原文。原数据由其项目生成、未逐条人工审校。
- 1,129 条补充英文选自 [Tatoeba 英语 CC0 子集](https://tatoeba.org/en/downloads)，[CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)，保留原句编号。该部分不自动生成中文翻译。
- 13 条常用词义例句为本项目编写。

复现：将本仓库词库导出为 JSON，指定两个固定输入，然后运行筛选脚本：

```sh
node --input-type=module -e "import {WORDS} from './src/words.ts'; console.log(JSON.stringify(WORDS))" > /tmp/wordrun-words.json
python3 tools/make-card-examples.py /tmp/wordrun-words.json /path/to/word-atlas.json /path/to/eng_sentences_CC0.tsv.bz2
```

固定输入 SHA-256：Word Atlas `c892cccac179b3812693282b84f9f0c4653b224f302a111cd2f980e091c91ca5`（上面的固定提交）；Tatoeba 英文 CC0 导出 `5f618742ccf2485934b2f56573d6b4f61bc7a6ccc6e87e0c12ddb6a47f554cfa`（2026-12-09 获取，周更导出的当前字节可能不同）。
