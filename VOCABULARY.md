# 《词轨快线》词库与词频来源 · WR-LEX-2.0

本次个人学习版包含 **7,322 个显示词形，7,324 张可练卡片**。四级 **5,260 张**，六级 **7,225 张**，其中 5,161 张在两个入口共用学习记录。六级线路纳入补充表的基础词，不只考带星词。保留原版 361 张手写卡、ID、释义和旧记录；同词不同义（如 *charge* 的收费、充电）继续分开。新版增加的绝大多数为自动生成卡，**未经教师逐条复核**；高频多义词优先补短语境。

## 覆盖口径

| 来源 | 包含与核对 | 许可 |
| --- | --- | --- |
| [skywind3000/ECDICT](https://github.com/skywind3000/ECDICT/tree/39cfb9672c0906b63569e0453c2e6abfb9ab182a) | 固定 CSV 中所有 5,805 个带 CET 标签的词形：四级 3,849，六级 5,407，交集 3,451。合并少量英美拼写和明显录入变体，仍从别名映射及继承原标签；基库共 5,791 个显示词形、5,793 张卡。 | MIT（[原始许可](https://github.com/skywind3000/ECDICT/blob/39cfb9672c0906b63569e0453c2e6abfb9ab182a/LICENSE)）。本站使用部分中文释义、词标及语料排名，没有捆绑整部词典或词典录音。 |
| [exam-data/CETVocabulary](https://github.com/exam-data/CETVocabulary/tree/1d8547ce8042380b41759f53a63d1beb6bfd72c1) · 个人学习可选补充 | 覆盖其标为“完整词表 · 词频顺序”的 5,278 行，含 1,253 个带星条目。只采用词头、六级标记和出现次数。4,025 个非星条目进四级和六级；带星条目进六级，已有 ECDICT 归属仍保留。别名及同形异义处理后 5,277 个索引键，带来 1,531 张以前没有的卡，无释义空缺。 | 数据作者为 exam-data/CETVocabulary 贡献者。适配数据块仍按 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) 提供。改动包括筛列、词形对照、级别并集、词频重新索引。**不包含此库的释义、音标、例句、真题原文或机器翻译**。 |
| 原版及新增编写内容 | 原版 361 张保留；新的常见多义词按本项目场景写短搭配。其余卡用 ECDICT 短释义和同词性干扰项池，不把释义拆到只剩无意义的片段。 | 本项目内容。原型中少量搭配源于委托方方案。发音与音乐见 [AUDIO.md](AUDIO.md)。 |

[中国教育考试网大纲入口](https://cet.neea.edu.cn/xhtml1/folder/16113/1588-1.htm)所列 2016 年修订版以 5,418 个**词目**为口径，六级用星号，并另处理词形、派生词与同形异义。本项目核对了上述两份可复核的资料，但没有把官方 PDF 原稿或派生词排版当作可再分发内容；**不声称逐项核准覆盖官方大纲全部词目、派生词或所有义项，不是考试院发布或认证的词库**。

## 游戏内词汇难度

普通模式使用原词库。困难模式用 `src/study.ts` 的入门词表筛选显示词形和别名，不按长度或词频误删，也不修改源卡片、词级归属、复习日期或已保存进度。该表是面向本游戏的编辑筛选，不是考试院难度评级。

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
