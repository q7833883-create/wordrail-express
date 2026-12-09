#!/usr/bin/env python3
"""Regenerate the pinned, offline CET snapshot in src/words.ts from ECDICT CSV."""
import argparse
import collections
import csv
import hashlib
import io
import json
import re
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOURCE_SHA256 = "d1ecbdf9ee2b920afb6f430ca6b6bb9f559588cf0dff86e04bd255f9390843cc"
UNRANKED = 1_000_000_000

def norm(word):
    return unicodedata.normalize("NFKC", word).strip().casefold()

# A small explicit set of shared senses or true spelling corrections.
# Keep each source spelling as an alias; merge only known alternatives.
ALIASES = {
    "aeroplane": "airplane", "aluminium": "aluminum", "analyse": "analyze",
    "catalogue": "catalog", "endeavour": "endeavor", "fibre": "fiber",
    "grey": "gray", "harbour": "harbor", "licence": "license", "tyre": "tire",
    "ice-cream": "ice cream", "reflexion": "reflection", "reservior": "reservoir",
    "uptodate": "up-to-date", "vitamine": "vitamin",
}
DISPLAY = {"core": "core", "fax": "fax", "conservative": "conservative", "x-ray": "X-ray"}

# For high-frequency polysemes and imperfect source labels, write short, exact
# sense contexts. Existing game-authored cards take precedence over these rows.
# word | part of speech | Chinese label | optional context for quiz and cue
EDITED = {}
for _item in """
state|n.|州|a state border
might|aux.|可能|it might rain
part|n.|部分|part of the plan
against|prep.|反对|vote against the plan
system|n.|系统|
program|n.|程序|run a program
government|n.|政府|
point|n.|要点|the main point
happen|v.|发生|
area|n.|地区|a rural area
national|adj.|全国性的|a national survey
fact|n.|事实|
business|n.|生意|run a business
power|n.|电力|a power outage
line|n.|线路|a subway line
political|adj.|政治的|
lose|v.|弄丢|lose a passport
however|adv.|然而|
law|n.|法律|obey the law
continue|v.|继续|
later|adv.|稍后|
community|n.|社区|the local community
least|adj.|最少的|the least time
president|n.|总统|elect a president
real|adj.|真实的|
team|n.|队伍|
kid|n.|小孩|a little kid
lead|v.|带领|lead the team
social|adj.|社交的|a social event
follow|v.|跟随|follow the guide
public|adj.|公共的|public transport
level|n.|水平|a high level
allow|v.|允许|
add|v.|添加|add some salt
art|n.|艺术|
war|n.|战争|
history|n.|历史|
within|prep.|在…之内|within two days
result|n.|结果|
win|v.|赢得|win a race
research|n.|研究|
guy|n.|家伙|
force|v.|迫使|force them to wait
education|n.|教育|
although|conj.|虽然|
toward|prep.|朝向|walk toward the exit
policy|n.|政策|
consider|v.|考虑|consider an offer
appear|v.|出现|a face may appear
actually|adv.|实际上|
probably|adv.|很可能|
human|n.|人类|
sense|n.|感觉|a sense of relief
nation|n.|国家|
interest|n.|兴趣|an interest in music
death|n.|死亡|
course|n.|课程|take a course
experience|n.|经验|gain experience
reach|v.|到达|reach the station
kill|v.|杀死|
remain|v.|仍然是|remain calm
effect|n.|影响|the effect on health
control|v.|控制|control the speed
perhaps|adv.|也许|
former|adj.|前任的|a former president
major|adj.|主要的|a major issue
role|n.|角色|play a role
economic|adj.|经济的|
rate|n.|比率|the birth rate
drug|n.|药物|test a drug
leader|n.|领导者|
voice|n.|嗓音|a gentle voice
whole|adj.|整个的|the whole book
police|n.|警察|
finally|adv.|终于|
military|adj.|军事的|military spending
less|adv.|较少|spend less
decision|n.|决定|
view|n.|看法|share your view
relationship|n.|关系|
federal|adj.|联邦的|
difference|n.|差异|
value|n.|价值|the value of work
international|adj.|国际的|
action|n.|行动|
model|n.|模型|a scale model
society|n.|社会|
tax|n.|税款|
director|n.|导演|the film director
position|n.|位置|check the position
player|n.|球员|a football player
especially|adv.|尤其|
special|adj.|特别的|a special prize
space|n.|空间|a small space
event|n.|事件|
official|adj.|官方的|the official website
couple|n.|夫妻|a married couple
site|n.|地点|a building site
project|n.|项目|a new project
hit|v.|击中|hit the target
base|n.|底部|the base of a lamp
activity|n.|活动|
court|n.|法院|appear in court
produce|v.|生产|produce steel
oil|n.|油|a bottle of oil
situation|n.|状况|
industry|n.|产业|the steel industry
figure|n.|数字|read the figure
a/an|art.|一个|
Africa|n.|非洲|
African|n.|非洲人|
antisocial|adj.|不合群的|
attent|adj.|留心的|
B.C.|abbr.|公元前|
CORE|n.|核心|the core issue
catholic|n.|天主教徒|
crippling|adj.|严重的|crippling debts
crime|n.|犯罪|
equipe|n.|运动队|
ere|prep.|在…之前|
FAX|n.|传真|send a fax
first-rate|adj.|一流的|
funding|n.|资金|
gonna|v.|将要|
grants|n.|补助金|
hypotheses|n.|假设|
i.e.|adv.|也就是说|
ice cream|n.|冰淇淋|
internet|n.|互联网|
jealous|adj.|嫉妒的|
Jupiter|n.|木星|
licence|n.|许可证|a driving licence
license|n.|许可证|a driving license
Marxism|n.|马克思主义|
mechanics|n.|力学|
Mister|n.|先生|
outskirt|n.|近郊|
P.M.|abbr.|下午|
Pole|n.|波兰人|
Polish|adj.|波兰的|a Polish writer
rainforest|n.|雨林|
reflection|n.|倒影|a reflection in water
reservoir|n.|水库|
second-hand|adj.|二手的|
seminate|v.|播种|
sitting-room|n.|起居室|
so-called|adj.|所谓的|
tactics|n.|策略|
tire|n.|轮胎|a flat tire
up-to-date|adj.|最新的|
upside-down|adj.|倒置的|
Venus|n.|金星|
well-known|adj.|著名的|
world-wide|adj.|全球的|
X-ray|n.|X光|take an X-ray
data|n.|数据|
phone|n.|电话|a mobile phone
certain|adj.|某个的|a certain day
personal|adj.|个人的|
chance|n.|机会|a chance to learn
realize|v.|意识到|realize the danger
available|adj.|可用的|available seats
term|n.|术语|a technical term
condition|n.|条件|a working condition
administration|n.|行政管理|
campaign|n.|活动|an election campaign
medical|adj.|医疗的|medical care
risk|n.|风险|
current|adj.|当前的|the current plan
involve|v.|涉及|involve several teams
security|n.|安全|airport security
board|n.|木板|a wooden board
officer|n.|警官|a police officer
deal|n.|交易|make a deal
performance|n.|表现|team performance
fight|v.|战斗|fight for freedom
focus|n.|重点|the main focus
drop|v.|下降|prices may drop
upon|prep.|一…就|upon arrival
agency|n.|机构|a news agency
nature|n.|自然|the beauty of nature
share|v.|分享|share a story
natural|adj.|自然的|natural light
race|n.|比赛|a cycling race
concern|n.|担忧|a safety concern
series|n.|系列|a TV series
rise|v.|上升|prices may rise
shoot|v.|拍摄|shoot a film
save|v.|节省|save time
scene|n.|场景|a movie scene
stock|n.|库存|check the stock
career|n.|职业生涯|
despite|prep.|尽管|despite the rain
thus|adv.|因此|
treatment|n.|治疗|medical treatment
beyond|prep.|在…之外|beyond the gate
protect|v.|保护|
fund|n.|基金|an emergency fund
serious|adj.|严重的|a serious mistake
sign|n.|标志|a road sign
list|n.|清单|a shopping list
individual|n.|个人|
quality|n.|质量|water quality
pressure|n.|压力|
argue|v.|争论|argue over the bill
amount|n.|数量|
staff|n.|员工|the station staff
character|n.|角色|the main character
growth|n.|增长|population growth
degree|n.|学位|earn a degree
wonder|v.|想知道|wonder why
general|adj.|一般的|a general rule
feeling|n.|感受|
section|n.|部分|the final section
environmental|adj.|环境的|environmental policy
operation|n.|操作|train operation
financial|adj.|财务的|
authority|n.|权力|have the authority
design|v.|设计|design a circuit
sort|n.|种类|this sort of fabric
act|v.|行动|act quickly
rather|adv.|相当|rather difficult
executive|n.|高管|a senior executive
hang|v.|悬挂|hang a mirror
entire|adj.|整个的|
remove|v.|移除|
cold|adj.|寒冷的|cold weather
final|adj.|最终的|the final decision
main|adj.|主要的|
cell|n.|细胞|a blood cell
trial|n.|试验|a clinical trial
firm|n.|公司|a law firm
management|n.|管理|
imagine|v.|想象|
respond|v.|回应|
popular|adj.|受欢迎的|a popular song
onto|prep.|到…上|step onto the stage
shake|v.|摇晃|shake the bottle
interview|n.|面试|a job interview
manage|v.|管理|manage a team
particular|adj.|特定的|a particular route
treat|v.|治疗|treat an injury
throughout|prep.|贯穿|throughout the year
fear|n.|恐惧|
bar|n.|酒吧|a hotel bar
stuff|n.|东西|some useful stuff
tough|adj.|艰难的|a tough decision
pattern|n.|模式|a regular pattern
agent|n.|代理人|
coach|n.|教练|a football coach
reality|n.|现实|
yard|n.|院子|the back yard
violence|n.|暴力|
total|adj.|总计的|the total cost
tend|v.|倾向于|tend to agree
shot|n.|射门|a shot at goal
safe|adj.|安全的|a safe route
capital|n.|首都|the capital city
threat|n.|威胁|
attorney|n.|律师|
account|n.|账户|a bank account
relate|v.|有关联|relate to the issue
citizen|n.|公民|
born|adj.|出生的|born in May
senior|adj.|资深的|a senior engineer
professional|adj.|专业的|professional advice
alone|adv.|独自|travel alone
southern|adj.|南部的|
eventually|adv.|最终|
global|adj.|全球的|
access|n.|使用权|access to the lab
release|v.|发布|release a report
recall|v.|回想|recall an event
version|n.|版本|
neighborhood|n.|街区|
troop|n.|队伍|
directly|adv.|直接地|
hurt|v.|伤害|
species|n.|物种|
immediately|adv.|立刻|
track|n.|轨道|a railway track
basic|adj.|基本的|
object|n.|物体|a moving object
refer|v.|提及|refer to our work
touch|v.|触摸|
variety|n.|多样性|
nuclear|adj.|核能的|a nuclear power plant
press|v.|按压|press a button
argument|n.|论点|the main argument
camp|n.|营地|a summer camp
feature|n.|特征|a common feature
dozen|num.|十二个|a dozen eggs
fan|n.|风扇|an electric fan
stick|n.|棍子|a wooden stick
normal|adj.|正常的|
scale|n.|规模|the scale of the project
attempt|v.|尝试|
spot|n.|地点|a quiet spot
lack|v.|缺乏|lack experience
roll|v.|滚动|roll down a hill
screen|n.|屏幕|
gain|v.|获得|gain confidence
hide|v.|隐藏|hide the key
potential|n.|潜力|great potential
presence|n.|在场|
independent|adj.|独立的|
express|v.|表达|express a view
apartment|n.|公寓|
band|n.|乐队|a rock band
wild|adj.|野生的|wild animals
observe|v.|观察|observe a change
facility|n.|设施|a sports facility
average|n.|平均值|
pound|n.|磅|weigh one pound
tiny|adj.|微小的|
settle|v.|解决|settle a dispute
feed|v.|喂养|feed the birds
highly|adv.|高度地|
mostly|adv.|主要地|
marry|v.|与…结婚|
survive|v.|生存下来|
lift|v.|举起|lift a box
border|n.|边界|
gather|v.|收集|gather evidence
associate|v.|联想到|associate it with rain
annual|adj.|年度的|
spread|v.|传播|spread a rumour
editor|n.|编辑|
review|v.|回顾|review the facts
engage|v.|参与|engage in discussion
cross|v.|穿过|cross the road
commit|v.|犯下|commit a crime
youth|n.|青年|
wave|n.|波浪|a huge wave
slightly|adv.|略微|
reaction|n.|反应|
suit|v.|适合|it may suit you
construction|n.|建造|
aware|adj.|意识到的|
function|n.|功能|
extend|v.|延长|extend the deadline
chief|n.|首领|
moral|adj.|道德的|
academic|adj.|学术的|
negative|adj.|负面的|a negative effect
following|adj.|接下来的|the following day
grab|v.|抓住|grab the handle
fair|adj.|公平的|a fair decision
hire|v.|雇用|hire a driver
tie|v.|系|tie the rope
eastern|adj.|东部的|
primary|adj.|首要的|
lean|v.|倚靠|lean against a wall
application|n.|申请|an application form
shut|v.|关闭|shut the door
extra|adj.|额外的|an extra ticket
session|n.|场次|
northern|adj.|北部的|
paint|v.|刷漆|paint a wall
nod|v.|点头|
pool|n.|泳池|a swimming pool
corporate|adj.|公司的|
favorite|adj.|最喜欢的|my favorite book
complex|adj.|复杂的|a complex system
repeat|v.|重复|
panel|n.|小组|an expert panel
supreme|adj.|最高的|the supreme authority
sight|n.|视力|lose your sight
poll|n.|民意调查|
aid|n.|援助|
prime|adj.|主要的|a prime example
struggle|v.|挣扎|
being|n.|生物|a living being
locate|v.|找到|locate the station
appearance|n.|外貌|change your appearance
accident|n.|事故|
internal|adj.|内部的|
ethnic|adj.|族群的|
link|n.|连接|a network link
hardly|adv.|几乎不|hardly enough
launch|v.|启动|launch a project
defend|v.|保卫|
guide|n.|向导|
due|adj.|到期的|the bill is due
rating|n.|评分|
equal|adj.|相等的|of equal size
meanwhile|adv.|与此同时|
division|n.|部门|the rail division
fix|v.|修好|fix the bicycle
appeal|v.|呼吁|appeal for help
occasion|n.|场合|
aside|adv.|到一边|step aside
bond|n.|纽带|a bond between friends
master|n.|大师|a master of ceramics
somewhat|adv.|有点|
pour|v.|倒入|pour the water
stir|v.|搅拌|stir the soup
tear|n.|眼泪|a tear fell
tip|n.|建议|a useful tip
opening|n.|开端|
multiple|adj.|多个的|multiple routes
essential|adj.|必不可少的|
rush|v.|冲向|rush toward the exit
household|n.|家庭|
resolution|n.|分辨率|screen resolution
apart|adv.|相隔|five metres apart
sector|n.|领域|the energy sector
flow|n.|流动|the flow of water
faculty|n.|全体教师|the university faculty
teenager|n.|青少年|
stadium|n.|体育场|
twin|n.|双胞胎之一|
historic|adj.|有历史意义的|
characterize|v.|描述特征|
cart|n.|推车|a shopping cart
sneak|v.|偷偷走|sneak past the guard
eligible|adj.|有资格的|
bore|v.|使厌烦|bore the audience
jerk|v.|猛拉|jerk the rope
unpleasant|adj.|令人不快的|
batch|n.|一批|
paradox|n.|悖论|
pest|n.|害虫|
worthwhile|adj.|值得的|
indispensable|adj.|不可或缺的|
bourgeois|adj.|中产阶级的|
underline|v.|画下划线|
Marxist|n.|马克思主义者|
clockwise|adv.|顺时针|turn clockwise
predominant|adj.|占优势的|
maiden|adj.|首次的|the maiden flight
unsatisfactory|adj.|不合格的|
tramp|v.|重步行走|
vitally|adv.|极其|
disillusioned|adj.|理想破灭的|
sophisticate|v.|使老练|
fahrenheit|n.|华氏温标|
telex|n.|电传|
""".strip().splitlines():
    _w,_p,_m,_q = _item.split("|")
    EDITED[norm(_w)] = (_p,_m,_q)

POS = {
    "v":"v.", "vt":"v.", "vi":"v.","aux":"aux.",
    "n":"n.", "pl":"n.","adj":"adj.","a":"adj.",
    "ad":"adv.","adv":"adv.","int":"interj.","interj":"interj.",
    "c":"conj.","conj":"conj.","prep":"prep.","pron":"pron.",
    "num":"num.","abbr":"abbr.","art":"art.","det":"det.","pref":"pref.",
    "inter":"interj.","suf":"suf.",
}
POS_RE = re.compile(r"^\s*("+"|".join(sorted(POS, key=lambda p:(-len(p),p)))+r")\.\s*", re.I)
SEGMENTS = re.compile(r"[,，、;；|/：:。!?！？]+")
NOTES = re.compile(r"\[[^\]\n]*\]|【[^】\n]*】|(?:\([^)\n]*\)|（[^）\n]*）)|<[^>\n]*>")
CJK = re.compile(r"[\u3400-\u9fff]")
FORMAT = re.compile(r"[^\u3400-\u9fff…A-Z0-9]")
MAX_LABEL = 6

# Original, same-POS distractor pools. Use unrelated senses rather than allowing
# the compiler to present a synonym or one of another documented sense. Keep
# several lengths and grammatical profiles to avoid visual giveaways.
POOL_TEXT = {
    "n.":"指南针 岩浆 课表 肩膀 样本 闪电 窗帘 帆布 车票 沙漏 温度 灯笼 书签 卷轴 列车 渔网 工资 索道 硬币 食堂 毛毯 石灰 船票 车厢 玻璃 草稿 台阶 玫瑰 皮革 灯泡 车灯 铅笔 小提琴 温度计 月票 鼓槌 收音机 讲义 截面图 垃圾桶 移动硬盘 水闸 电源 插座 螺帽 调色板 书架 窗框 洗衣机 马蹄铁 售票窗口 跨海大桥 冷却装置 木椅 青苔 贝壳 座垫 台灯 绿茶 树叶 浓雾 问号 草原 小船 河床 鞋跟 餐桌 鞋带 年鉴 夕阳",
    "v.":"填满 旋转 拆开 缝补 褪色 抛掷 染红 排队 凝结 借阅 溶解 搭建 削弱 眨眼 着陆 遮挡 擦亮 擦干 扭动 催促 退还 延误 敲门 翻译 订阅 计数 缩短 猜测 校准 伸展 分装 种植 跳跃 扎紧 盘起 点燃 弯腰 颤动 撕破 绕行 卸货 打印 收割 奔跑 传染 加热 减速 折返 打瞌睡 做记录 追踪来源 倒车入库 剪断绳索 通风散热 涂抹颜料",
    "adj.":"陡峭的 透明的 平滑的 生锈的 油腻的 沉重的 干燥的 刺耳的 寒冷的 酸甜的 灰白的 发霉的 轻柔的 昂贵的 浑浊的 破旧的 结实的 矮小的 潮湿的 光滑的 热闹的 蓬松的 发亮的 弯曲的 脆弱的 微凉的 无效的 偷懒的 狭窄的 直线的 加厚的 褶皱的 积雪的 斜向的 密封的 半透明的 不均匀的 折叠式的 带磁性的 可溶解的 耐热 耐磨 干燥 透明 遮光的 静止的 防水的 含盐的",
    "adv.":"悄悄地 横向地 先前 意外地 悄然 初次 向前 直截了当 宁愿 始终 早先 近来 偶然地 常常 分别 斜着 迟早 独自 悄声 立刻 仓促地 暂时 至今 逐步 相继 格外 远远 分别地 非常 快速地",
    "prep.":"位于上方 绕过 夹在中间 与…同在 源自 紧靠 除…以外 跨过 经过 沿着 靠近 对面 在…之下 在…之前 在…之外 关于 朝向 比着 向着",
    "conj.":"尽管 因为 否则 除非 直到 或者 以免 于是 因而 同时 只要 要不 若非 然而 况且 反之 假如 例如 一旦 何况",
    "pron.":"谁 它们 其他人 所有人 各位 他自己 你们 谁也没有 有些人 每一样 两者 任意一个 她们 彼此 我的",
    "num.":"四十 九百 两百 百分之三 第六 四分之一 四十万 六万 两亿 六分之一 十三 第八 百分之四 三分之二",
    "aux.":"将要 曾经 必须 本该 不必 可以 应当 绝不会 不敢 不妨 想要 正在",
    "interj.":"糟了 哎呀 嘿 喂 呀 哟 嘘 慢着 真棒 当心 唉 哦",
    "abbr.":"下午 公元前 公元 分钟 例如 上午 厘米 以…为例 转身之时 医学博士 调频 像素",
    "art.":"定冠词 不定冠词 数词 人称代词 指示代词 形容词",
    "det.":"每个 某个 一些 任何 这几种 那个 所有 三个 两者",
    "pref.":"十分之四 反向 事先 双重 不再 试图",
    "suf.":"人员 材料 集体 技能 状态 比例",
}
POOLS = {k:v.split() for k,v in POOL_TEXT.items()}

def clean_piece(text):
    text = NOTES.sub("", text)
    text = re.sub(r"\.{2,}|⋯+|…+", "…", text)
    text = FORMAT.sub("", text.strip())
    return text.strip("…")

def simple_piece(text):
    text = clean_piece(text)
    if not text or not CJK.search(text):
        return None
    return text

def senses(line):
    chunks = line.replace("\\n", "\n").splitlines()
    result = []
    all_glosses = set()
    for chunk in chunks:
        chunk = chunk.strip()
        if not chunk:
            continue
        domain = bool(re.match(r"^\[",chunk))
        chunk = NOTES.sub("",chunk).strip()
        match = POS_RE.match(chunk)
        pos = POS[match.group(1).lower()] if match else None
        if match:
            chunk = chunk[match.end():]
        for piece in SEGMENTS.split(chunk):
            gloss = simple_piece(piece)
            if gloss:
                all_glosses.add(gloss)
                if not domain or pos:
                    result.append((pos,gloss))
    return result, all_glosses

def get_sense(raw_items, key):
    excluded = set()
    options = []
    for raw in raw_items:
        choices, known = senses(raw["translation"])
        excluded |= known
        options.extend(choices)
    if key in EDITED:
        pos,meaning,question = EDITED[key]
        return pos,meaning,question,excluded
    for pos,meaning in options:
        if pos and 1 <= len(meaning) <= MAX_LABEL and not meaning.endswith(("行为的","词尾","总称")):
            return pos,meaning,"",excluded
    tail = [(pos or "n.", gross, "", excluded) for pos,gross in options if len(gross) <= MAX_LABEL]
    if tail:
        return tail[0]
    for pos,gross in options:
        if len(gross) <= 12:
            return pos or "n.",gross,"",excluded
    raise ValueError(f"Needs a short, accurate gloss: {key} {raw_items[0]['translation']!r}")

def digest(text):
    return hashlib.sha256(text.encode()).digest()

def overlap(a,b):
    a,b=a.replace("的",""),b.replace("的","")
    if not a or not b:
        return False
    if a in b or b in a:
        return True
    if 1 <= len(a) <= 2 and 1 <= len(b) <= 2 and set(a) & set(b):
        return True
    if len(a)>2 and len(b)>2 and any(a[i:i+2] in b for i in range(len(a)-1)):
        return True
    return False

def distractors(key,pos,meaning,excluded):
    blocked = {meaning,*excluded}
    maybe = [s for s in POOLS.get(pos,POOLS["n."]) if all(not overlap(s,v) for v in blocked)]
    if len(maybe) < 2: # Sparse POS inventory. Still reject every known exact sense.
        maybe = [s for s in POOLS.get(pos,POOLS["n."]) if s not in blocked]
    if len(maybe) < 2:
        raise ValueError(f"Needs hand-authored distractors: {key} / {pos} / {meaning}")
    maybe.sort(key=lambda s:(abs(len(s)-len(meaning)), digest(key+"|"+s)))
    a = maybe[0]
    b = next((v for v in maybe[1:] if not overlap(a,v)), maybe[1])
    return a,b

def read_rows(p):
    raw = p.read_bytes()
    got = hashlib.sha256(raw).hexdigest()
    if got != SOURCE_SHA256:
        raise SystemExit(f"Expected pinned ECDICT {SOURCE_SHA256}, got {got}")
    groups = collections.defaultdict(list)
    for row in csv.DictReader(io.StringIO(raw.decode("utf-8-sig"))):
        tags = set(row["tag"].split()) & {"cet4","cet6"}
        if tags:
            key = norm(row["word"])
            assert re.fullmatch(r"[a-z]+(?:[ .-][a-z]+)*\.?",key), key
            row["levels"] = {t[-1] for t in tags}
            groups[ALIASES.get(key,key)].append(row)
    return groups

def alternative_glosses(raw, meaning):
    return sorted(x for x in raw if x != meaning and 1 <= len(x) <= 10 and
                  not re.search(r"[\t\n\r\x60$|]",x) and chr(92) not in x)

def phonetic(rows, spelling):
    for item in sorted(rows, key=lambda r: norm(r["word"]) != norm(spelling)):
        value = (item.get("phonetic") or "").strip().strip("/")
        if value and len(value) <= 72 and not re.search(r"[\t\n\r\x60$|]", value) and chr(92) not in value:
            return value
    return ""

def digits(row,key):
    val = int(row[key] or 0)
    return val if val > 0 else UNRANKED

def rank(rows):
    f = min(digits(r,"frq") for r in rows)
    return f if f < UNRANKED else min(digits(r,"bnc") for r in rows)

def group_aliases(key,word,rows):
    return sorted({r["word"] for r in rows if r["word"]!=word and norm(r["word"])!=key})

# Crosswalks used only if the named comparison bank is explicitly included.
# Do not blindly inherit "other spellings" from external data.
EXAM_ALIASES = {
    "center":"centre", "defense":"defence", "dialogue":"dialog",
    "honor":"honour", "judgment":"judgement", "jewelry":"jewellery",
    "labor":"labour", "neighbor":"neighbour", "sulfur":"sulphur",
    "theater":"theatre", "plow":"plough",
}
EXAM_SHA256 = "2ef4e605968c133b2d8b1e37d6b52acdbf53945b86dfdbb0d8055531618981e7"

# High-frequency grammatical senses, corrected independently of the source
# comparison list's translated definitions and its copyrighted example sentences.
for _item in """
the|art.|定冠词|open the door
a|art.|不定冠词|a small dog
to|prep.|到|go to class
and|conj.|和|red and white
in|prep.|在…里|in the bag
have|v.|拥有|have a ticket
that|pron.|那个|that is mine
for|prep.|给|a gift for you
on|prep.|在…上|on the desk
they|pron.|他们|
you|pron.|你|
with|prep.|和…一起|walk with me
as|prep.|作为|work as a guide
their|det.|他们的|
by|prep.|乘|go by train
not|adv.|不|
he|pron.|他|
from|prep.|来自|come from China
at|prep.|在|at the station
will|aux.|将会|it will rain
more|adj.|更多的|more seats
do|v.|做|do your homework
we|pron.|我们|
it|pron.|它|
this|pron.|这个|this is easy
one|num.|一|
no|det.|没有|no seats
if|conj.|如果|
I|pron.|我|
be|v.|是|be a good friend
can|aux.|能够|you can swim
new|adj.|新的|
work|v.|工作|work at a school
use|v.|使用|use a tool
which|pron.|哪一个|which is yours
but|conj.|但是|
also|adv.|也|
make|v.|制作|make a card
about|prep.|关于|a book about trains
there|adv.|那里|
or|conj.|或者|
some|det.|一些|
so|adv.|如此|so fast
all|det.|所有|
would|aux.|会|would be fine
out|adv.|在外面|
into|prep.|进入|go into the room
could|aux.|能够|could read at five
what|pron.|什么|
time|n.|时间|
when|conj.|当…时|
up|adv.|向上|
get|v.|得到|get a reply
who|pron.|谁|
other|det.|其他的|
only|adv.|仅仅|
two|num.|二|
any|det.|任何的|
most|det.|大部分|most students
such|det.|这样的|
many|det.|许多|
these|det.|这些|
her|det.|她的|
its|det.|它的|
our|det.|我们的|
my|det.|我的|
an|art.|不定冠词|an orange
am|v.|是|I am a pilot
after|prep.|在…之后|
again|adv.|再一次|
app|n.|应用程序|
AIDS|n.|艾滋病|
March|n.|三月|
May|n.|五月|
may|aux.|可能|it may rain
march|v.|齐步走|march in step
o'clock|adv.|点钟|five o'clock
résumé|n.|简历|write a résumé
smartphone|n.|智能手机|
podcast|n.|播客|
swipe|v.|滑动|swipe the screen
excerpt|n.|摘录|
activate|v.|启动|activate an account
acupuncture|n.|针灸|
celestial|adj.|天体的|
broadband|n.|宽带|
coffee|n.|咖啡|
ago|adv.|以前|
nine|num.|九|
september|n.|九月|
november|n.|十一月|
october|n.|十月|
december|n.|十二月|
air-conditioning|n.|空调|
cyberspace|n.|网络空间|
deregulate|v.|解除管制|
download|v.|下载|download a file
laptop|n.|笔记本电脑|
online|adj.|在线的|an online lesson
upload|v.|上传|upload a picture
april|n.|四月|
february|n.|二月|
january|n.|一月|
june|n.|六月|
july|n.|七月|
passage|n.|短文|read the passage
well|adv.|好|do well in class
than|conj.|比|taller than me
his|det.|他的|
word|n.|单词|learn a new word
take|v.|拿走|take this book
give|v.|给|give me a pen
like|v.|喜欢|like the film
just|adv.|刚刚|just arrived
way|n.|方法|a better way
sheet|n.|答题纸|an answer sheet
through|prep.|穿过|walk through the tunnel
much|det.|很多|much water
need|v.|需要|
high|adj.|高的|a high price
good|adj.|好的|good advice
over|prep.|在…上方|fly over the city
minute|n.|分钟|wait a minute
live|v.|居住|live near the station
even|adv.|甚至|even a child knows
mean|v.|意思是|what does it mean
want|v.|想要|
must|aux.|必须|
accord|v.|符合|accord with the facts
show|v.|展示|show me the map
both|det.|两者都|both sides
very|adv.|很|very cold
look|v.|看|look at the map
too|adv.|过于|too heavy
single|adj.|单一的|a single unit
own|v.|拥有|own a company
old|adj.|旧的|an old bike
while|conj.|当…时|listen while walking
pay|v.|支付|pay the fare
still|adv.|仍然|it is still cold
keep|v.|保留|keep the receipt
second|num.|第二|the second chapter
try|v.|尝试|
seem|v.|似乎|
right|adj.|正确的|the right answer
far|adv.|很远|not far away
call|v.|打电话|call a friend
start|v.|开始|start the test
another|det.|另一个|
during|prep.|在…期间|during the lesson
every|det.|每个|
leave|v.|离开|leave the station
down|adv.|向下|look down
grow|v.|生长|trees grow slowly
off|adv.|关闭|turn off the light
little|det.|很少的|little time left
hard|adj.|困难的|a hard question
cost|n.|成本|the total cost
august|n.|八月|
""".strip().splitlines():
    _w,_p,_m,_q = _item.split("|")
    _k = f"{_w.casefold()}.month" if _w in {"May","March"} else norm(_w)
    EDITED[_k] = (_p,_m,_q)

def read_exam(path):
    raw = path.read_bytes()
    got = hashlib.sha256(raw).hexdigest()
    if got != EXAM_SHA256:
        raise SystemExit(f"Expected pinned exam-data/CETVocabulary {EXAM_SHA256}, got {got}")
    data = json.loads(raw)["四六级词汇词频排序表"]
    # Raw occurrence count (descending), stable source row order when tied.
    # No use of supplied definitions, IPA, generated aliases, prose, or examples.
    clean=[(order,row["单词"].strip(),row.get("六级")=="★",int(row.get("词频") or 0))
           for order,row in enumerate(data)]
    assert len(clean)==5278 and sum(r[2] for r in clean)==1253
    return sorted(clean,key=lambda r:(-r[3],r[0]))

def exam_identity(word,groups):
    if word in {"May","March"}:
        return word.casefold()+".month"
    n=norm(word)
    return ALIASES.get(n,n) if ALIASES.get(n,n) in groups else EXAM_ALIASES.get(n,n)

def supplement(ecd,exam,groups):
    addons, named, assigned, sources = [], {}, {}, collections.defaultdict(list)
    # A lexical identity must be resolvable, including absolute lexical form
    # coverage for the homographs March/march, May/may, and résumé/resume.
    for order,(index,form,is6,freq) in enumerate(exam):
        n=exam_identity(form,groups)
        if n in groups:
            word=DISPLAY.get(n,next((r['word'] for r in groups[n] if norm(r['word'])==n),n))
            key=n
        else:
            word=form
            key='ex.'+n
            named[n]=form
            # ECDICT stores two senses together in some cases; obtain those
            # records but keep separate calendar and verb records in the game.
            lookup={'résumé':'resume','may.month':'may','march.month':'march'}.get(n,n)
            assigned[n]=lookup
        meta=sources[key]
        meta.append((form,2 if is6 else 3,order+1 if freq else 0,freq))
    lookups=set(assigned.values())
    raw_by_word=collections.defaultdict(list)
    with ecd.open(encoding="utf-8-sig",newline="") as f:
        for row in csv.DictReader(f):
            k=norm(row['word'])
            if k in lookups and row['translation'].strip():
                raw_by_word[k].append(row)
    missing=[]
    for ident,form in sorted(named.items()):
        key='ex.'+ident
        source=raw_by_word[assigned[ident]]
        if not source:
            missing.append(form)
            continue
        source.sort(key=lambda r:(r["word"]!=form,digits(r,"frq"),digits(r,"bnc"),r["word"]))
        try:
            p,m,q,known=get_sense(source,ident)
            a,b=distractors(ident,p,m,known)
        except ValueError as e:
            missing.append(str(e))
            continue
        assert not q or norm(form) in norm(q),(form,q)
        r=rank(source)
        mask=0
        for _,i,_,_ in sources[key]:
            mask |= i
        line=[form,str(mask),"" if r==UNRANKED else str(r),p,m,a,b,q,"",key,phonetic(source,form),"|".join(alternative_glosses(known,m))]
        assert not any(re.search(r"[\t\n\r\\\x60$]",x) for x in line),line
        addons.append("\t".join(line))
    if missing:
        raise SystemExit("Missing independent glosses: "+", ".join(missing))
    rows=[]
    for key,s in sorted(sources.items()):
        whole=0
        for _,m,_,_ in s:
            whole|=m
        first_rank=min((r for _,_,r,_ in s if r),default=0)
        freq=next((f for _,_,r,f in s if first_rank==r),0)
        spellings="|".join(sorted({form for form,_,_,_ in s if norm(form)!=key and not key.startswith('ex.')}))
        rows.append("\t".join([key,str(whole),str(first_rank),str(freq),spellings]).rstrip("\t"))
    return rows, addons

TYPES = """/**
 * WR-LEX-2.0 — All tagged CET-4/CET-6 forms from the pinned ECDICT CSV.
 * Distribution and data attribution: VOCABULARY.md and public/licenses/.
 * Regenerate with tools/make-vocabulary.py; curated sense ids are persistent.
 */
export type Word = {
  id: string; word: string; pos: string; meaning: string;
  levels: ('4'|'6')[]; cue: string; options: [string,string]; question?: string;
  rank: number; generated?: true; aliases?: string[]; phonetic?: string; otherGlosses?: string[];
  examRank?: number; examCount?: number; supplement?: true;
};
export const UNRANKED = 1_000_000_000;
"""
RUNTIME = """function levelsFor(mask: number): Word['levels'] {
  return mask===3 ? ['4','6'] : mask===1 ? ['4'] : ['6'];
}
function decodeRow(row: string): Word {
  const [word,mask,n,pos,meaning,a,b,question,historical,explicitId,phonetic,otherGlosses] = row.split('\\t');
  return {id:explicitId || 'ec.'+word.toLowerCase(),word,pos,meaning,levels:levelsFor(Number(mask)),
    options:[a,b],rank:Number(n)||UNRANKED,generated:true,cue:question || word+' · '+pos,
    ...(question?{question}:{}),...(phonetic?{phonetic}:{}),...(otherGlosses?{otherGlosses:otherGlosses.split('|')}:{}),...(historical?{aliases:historical.split('|')}:{}),
    ...(explicitId?{supplement:true}:{})};
}
// This isolated overlay is empty when the independently licensed source is omitted.
const examData = new Map(EXAM_DATA.split('\\n').filter(Boolean).map(line=>{
  const [key,mask,r,n,extra] = line.split('\\t');
  return [key,{mask:Number(mask),r:Number(r),n:Number(n),extra:extra?.split('|')} ] as const;
}));
function addExamInfo(w: Word): Word {
  const i=examData.get(w.supplement?w.id:w.word.toLowerCase());
  if(!i)return w;
  const previous=Number(w.levels.includes('4'))+2*Number(w.levels.includes('6'));
  const aliases=Array.from(new Set([...(w.aliases??[]),...(i.extra??[])]));
  return {...w,levels:levelsFor(previous|i.mask),examCount:i.n,
    ...(i.r?{examRank:i.r}:{}),...(aliases.length?{aliases}:{})};
}
export const WORDS: Word[] = [...CURATED,...TABLE.split('\\n').map(decodeRow),
  ...EXAM_ADDITIONS.split('\\n').filter(Boolean).map(decodeRow)].map(addExamInfo)
  .sort((a,b)=>a.rank-b.rank || Number(!!a.generated)-Number(!!b.generated)
  || (a.id===b.id?0:a.id<b.id?-1:1));
"""

def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("source",type=Path,help="Pinned ecdict.csv, see VOCABULARY.md")
    ap.add_argument("--cet-data",type=Path,help="Opt-in personal noncommercial exam-data JSON, see VOCABULARY.md")
    ap.add_argument("--check",action="store_true",help="Verify generated file without editing")
    args = ap.parse_args()
    groups = read_rows(args.source)
    output = ROOT / "src" / "words.ts"
    existing = output.read_text(encoding="utf-8")
    curated = [json.loads(l.strip().rstrip(",")) for l in existing.splitlines()
               if l.lstrip().startswith('{"id":')]
    assert len(curated)==361, "Expected the original 361 curated cards in src/words.ts"
    curated_keys = set()
    rows = []
    counts = collections.Counter()
    coverage = collections.Counter()
    senses_count = collections.Counter()
    missing = []
    for key,source in groups.items():
        counts.update(sorted(set.union(*(r["levels"] for r in source))))
        for r in source:
            coverage.update(r["levels"])
    for word in curated:
        # Preserve original sense id/order/cue/meaning/options. Extend the route
        # membership to all tagged levels of the exact source spelling.
        key=norm(word["word"])
        assert ALIASES.get(key,key)==key, key
        source=groups[key]
        word["levels"]=sorted(set.union(*(r["levels"] for r in source)))
        word["rank"]=rank(source)
        ipa=phonetic(source,word["word"])
        if ipa:
            word["phonetic"]=ipa
        other=alternative_glosses(set().union(*(senses(x["translation"])[1] for x in source)),word["meaning"])
        if other:
            word["otherGlosses"]=other
        senses_count.update(word["levels"])
        hist=group_aliases(key,word["word"],source)
        if hist:
            word["aliases"]=hist
        curated_keys.add(key)
    for key,source in sorted(groups.items()):
        if key in curated_keys:
            continue
        source.sort(key=lambda r:(norm(r["word"])!=key,digits(r,"frq"),digits(r,"bnc"),r["word"]))
        levels=set.union(*(r["levels"] for r in source))
        senses_count.update(levels)
        mask=int("4" in levels)+2*int("6" in levels)
        name=DISPLAY.get(key,source[0]["word"] if norm(source[0]["word"])==key else key)
        try:
            p,m,q,excluded=get_sense(source,key)
            a,b=distractors(key,p,m,excluded)
        except ValueError as e:
            missing.append(str(e))
            continue
        # Keep actual headword casing in the question, if a source display alias changes it.
        assert not q or norm(name) in norm(q),(name,q)
        r=rank(source)
        row=[name,str(mask),"" if r==UNRANKED else str(r),p,m,a,b,q,"|".join(group_aliases(key,name,source)),"",phonetic(source,name),"|".join(alternative_glosses(excluded,m))]
        assert not any(re.search(r"[\t\n\r\\\x60$]",c) for c in row),row
        rows.append("\t".join(row).rstrip("\t"))
    if missing:
        raise SystemExit("\n".join(missing))
    begin=chr(96)
    content=TYPES+"const CURATED: Word[] = [\n"+",\n".join("  "+json.dumps(c,ensure_ascii=False,separators=(",",":")) for c in curated)+"\n];\n"
    exmeta, exadd = supplement(args.source,read_exam(args.cet_data),groups) if args.cet_data else ([],[])
    content += "const TABLE = "+begin+"\n".join(rows)+begin+";\n"
    content += "// Noncommercial data blocks from the optional exam-data supplement (CC BY-NC-SA 4.0).\n"
    content += "const EXAM_DATA = "+begin+"\n".join(exmeta)+begin+";\n"
    content += "const EXAM_ADDITIONS = "+begin+"\n".join(exadd)+begin+";\n"+RUNTIME
    if args.check:
        if existing!=content:
            raise SystemExit("Vocabulary is not the deterministic output of this generator")
    else:
        output.write_text(content,encoding="utf-8")
    print(f"Source forms {sum(map(len,groups.values()))}: CET-4 {coverage['4']} / CET-6 {coverage['6']}; "
          f"normalized cards {len(groups)} distinct forms / {len(curated)+len(rows)} senses: "
          f"CET-4 {senses_count['4']} / CET-6 {senses_count['6']}; "
          f"{len(rows)} auto, {len(curated)} authored, {sum(rank(s)==UNRANKED for s in groups.values())} unranked")
    if exmeta: print(f"Personal study overlay: {len(exmeta)} source headword/sense IDs scored, {len(exadd)} new playable cards")
if __name__=="__main__":
    main()
