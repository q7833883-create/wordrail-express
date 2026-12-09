/**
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
const CURATED: Word[] = [
  {"id":"maintain.upkeep","word":"maintain","pos":"v.","meaning":"维护","levels":["4","6"],"cue":"maintain the equipment","options":["运送","拆除"],"question":"maintain the equipment","rank":922,"phonetic":"mein'tein","otherGlosses":["主张","供养","保持","坚持","维修","维持"]},
  {"id":"address.tackle","word":"address","pos":"v.","meaning":"处理","levels":["4","6"],"cue":"address a problem","options":["描述","掩饰"],"question":"address a problem","rank":1028,"phonetic":"ә'dres","otherGlosses":["举止","住址","写地址","发表","地址","对付","寻址","求爱","演说","灵巧"]},
  {"id":"charge.bill","word":"charge","pos":"v.","meaning":"收费","levels":["4","6"],"cue":"charge a service fee","options":["退款","转账"],"question":"charge a service fee","rank":923,"phonetic":"tʃɑ:dʒ","otherGlosses":["主管","使充满","使充电","使承担","冲锋","加罪于","命令","指控","控诉","炸药","电荷","被托管人","要价","费用"]},
  {"id":"charge.battery","word":"charge","pos":"v.","meaning":"充电","levels":["4","6"],"cue":"charge a battery","options":["放电","拆卸"],"question":"charge a battery","rank":923,"phonetic":"tʃɑ:dʒ","otherGlosses":["主管","使充满","使充电","使承担","冲锋","加罪于","命令","指控","控诉","收费","炸药","电荷","被托管人","要价","费用"]},
  {"id":"approach.method","word":"approach","pos":"n.","meaning":"方法","levels":["4","6"],"cue":"a practical approach","options":["结果","样本"],"question":"a practical approach","rank":750,"phonetic":"ә'prәutʃ","otherGlosses":["入门","找…商量","接近","近似","靠近"]},
  {"id":"conduct.carryout","word":"conduct","pos":"v.","meaning":"开展","levels":["4","6"],"cue":"conduct a survey","options":["取消","回避"],"question":"conduct a survey","rank":1162,"phonetic":"'kɔndʌkt, -dәkt","otherGlosses":["为人","举动","传导","实施","指导","指挥","管理","行为","领导"]},
  {"id":"issue.publish","word":"issue","pos":"v.","meaning":"发布","levels":["4","6"],"cue":"issue a warning","options":["撤回","淡化"],"question":"issue a warning","rank":248,"phonetic":"'isju","otherGlosses":["争端","传下","使流出","出口","发给","发行","后果","放出","流出","造成…结果","问题"]},
  {"id":"measure.step","word":"measure","pos":"n.","meaning":"措施","levels":["4","6"],"cue":"a safety measure","options":["事故","场所"],"question":"a safety measure","rank":941,"phonetic":"'meʒә","otherGlosses":["估量","分寸","尺寸","度量","拿作较量","方法","权衡","测度","测量","程度","范围","调节","量具","量度器","量度标准","限度"]},
  {"id":"benefit.advantage","word":"benefit","pos":"n.","meaning":"益处","levels":["4","6"],"cue":"a lasting benefit","options":["负担","门槛"],"rank":812,"phonetic":"'benifit","otherGlosses":["利益","受益","有益于"]},
  {"id":"evidence.support","word":"evidence","pos":"n.","meaning":"证据","levels":["4","6"],"cue":"evidence of wear","options":["疑问","指令"],"rank":606,"phonetic":"'evidәns","otherGlosses":["凭证","根据","迹象"]},
  {"id":"resource.asset","word":"resource","pos":"n.","meaning":"资源","levels":["4","6"],"cue":"a scarce resource","options":["故障","账单"],"rank":769,"phonetic":"ri'sɒ:s","otherGlosses":["办法","急智","消遣","策略","财力"]},
  {"id":"contrast.difference","word":"contrast","pos":"n.","meaning":"反差","levels":["4","6"],"cue":"a sharp contrast","options":["比例","标准"],"question":"a sharp contrast","rank":1762,"phonetic":"kәn'træst","otherGlosses":["使对比","对比","对比度","对照物","差别","成对照"]},
  {"id":"reduce.decrease","word":"reduce","pos":"v.","meaning":"减少","levels":["4","6"],"cue":"reduce waste","options":["估算","储存"],"rank":701,"phonetic":"ri'dju:s","otherGlosses":["使衰退","减肥","分解","把…分解","把…归纳","缩小","降低"]},
  {"id":"factor.influence","word":"factor","pos":"n.","meaning":"因素","levels":["4"],"cue":"a risk factor","options":["顺序","人数"],"rank":729,"phonetic":"'fæktә","otherGlosses":["代理人","因式","因数","基因","系数"]},
  {"id":"estimate.approximate","word":"estimate","pos":"v.","meaning":"估算","levels":["4","6"],"cue":"estimate the cost","options":["支付","分摊"],"question":"estimate the cost","rank":1798,"phonetic":"'estimeit","otherGlosses":["估计","判断","评价"]},
  {"id":"assess.evaluate","word":"assess","pos":"v.","meaning":"评估","levels":["4","6"],"cue":"assess the damage","options":["修复","隐藏"],"rank":2042,"phonetic":"ә'ses","otherGlosses":["估价","估定","估计","对…征税","确定的金额","评定"]},
  {"id":"reflect.mirror","word":"reflect","pos":"v.","meaning":"反射","levels":["4","6"],"cue":"reflect light","options":["吸收","阻挡"],"question":"reflect light","rank":1004,"phonetic":"ri'flekt","otherGlosses":["反映","招致","指责","映出","深思","考虑","被反射"]},
  {"id":"reserve.setaside","word":"reserve","pos":"v.","meaning":"预留","levels":["4","6"],"cue":"reserve a seat","options":["挪动","清扫"],"question":"reserve a seat","rank":3740,"phonetic":"ri'zә:v","otherGlosses":["保存","保留","储备品","储备金","后备军","延期","拘谨","推迟","自然保护区","节制","贮量","预订"]},
  {"id":"decline.refuse","word":"decline","pos":"v.","meaning":"婉拒","levels":["4","6"],"cue":"decline an offer","options":["接受","转达"],"question":"decline an offer","rank":2000,"phonetic":"di'klain","otherGlosses":["下降","使降低","偏斜","婉谢","衰落","衰退","跌落"]},
  {"id":"shift.change","word":"shift","pos":"n.","meaning":"转变","levels":["4","6"],"cue":"a shift in demand","options":["上限","缺口"],"question":"a shift in demand","rank":1680,"phonetic":"ʃift","otherGlosses":["DOS内部命令","变化","变速","应急办法","手段","推卸","推托","改变","替换","移位","移动","转换","转移","轮班"]},
  {"id":"achieve.reach","word":"achieve","pos":"v.","meaning":"实现","levels":["4","6"],"cue":"achieve a goal","options":["放弃","推迟"],"rank":1152,"phonetic":"ә'tʃi:v","otherGlosses":["如愿以偿","完成","达到"]},
  {"id":"admit.acknowledge","word":"admit","pos":"v.","meaning":"承认","levels":["4"],"cue":"admit a mistake","options":["掩盖","避免"],"question":"admit a mistake","rank":1089,"phonetic":"әd'mit","otherGlosses":["允许进入","容许","开向","接受"]},
  {"id":"adopt.use","word":"adopt","pos":"v.","meaning":"采用","levels":["4","6"],"cue":"adopt a new method","options":["质疑","比较"],"question":"adopt a new method","rank":1632,"phonetic":"ә'dɒpt","otherGlosses":["接受","收养","正式通过","采取"]},
  {"id":"afford.payfor","word":"afford","pos":"v.","meaning":"付得起","levels":["4","6"],"cue":"afford the rent","options":["拖欠","退还"],"question":"afford the rent","rank":1846,"phonetic":"ә'fɒ:d","otherGlosses":["买得起","给予","足以"]},
  {"id":"arrange.organize","word":"arrange","pos":"v.","meaning":"安排","levels":["4"],"cue":"arrange a meeting","options":["推迟","取消"],"rank":2216,"phonetic":"ә'reindʒ","otherGlosses":["排列","达成协议","重排"]},
  {"id":"attach.fasten","word":"attach","pos":"v.","meaning":"附上","levels":["4","6"],"cue":"attach a receipt","options":["销毁","核对"],"question":"attach a receipt","rank":2320,"phonetic":"ә'tætʃ","otherGlosses":["使依附","使喜爱","使附属","关联","归属","挂接","挂接服务器命令","系","缚","联系在一起","附加","附属"]},
  {"id":"balance.remainder","word":"balance","pos":"n.","meaning":"余额","levels":["4"],"cue":"an account balance","options":["利率","税率"],"question":"an account balance","rank":1631,"phonetic":"'bælәns","otherGlosses":["使平衡","差额","平衡","抵消","权衡","比较","相等","称","结算"]},
  {"id":"budget.spendingplan","word":"budget","pos":"n.","meaning":"预算","levels":["4","6"],"cue":"a monthly budget","options":["欠款","利润"],"rank":1054,"phonetic":"'bʌdʒit","otherGlosses":["安排","廉价的","编入预算","编预算"]},
  {"id":"cancel.calloff","word":"cancel","pos":"v.","meaning":"取消","levels":["4","6"],"cue":"cancel a booking","options":["更改","确认"],"rank":3915,"phonetic":"'kænsәl","otherGlosses":["作废","删去","抵销","撤消","盖销","相互抵销"]},
  {"id":"cause.reason","word":"cause","pos":"n.","meaning":"原因","levels":["4","6"],"cue":"the main cause","options":["后果","顺序"],"question":"the main cause","rank":601,"phonetic":"kɒ:z","otherGlosses":["使产生","使遭受","引起","目标"]},
  {"id":"claim.assert","word":"claim","pos":"v.","meaning":"声称","levels":["4","6"],"cue":"claim that it works","options":["怀疑","否认"],"question":"claim that it works","rank":874,"phonetic":"kleim","otherGlosses":["主张","提出要求","断言","权利","要求","要求权","认领"]},
  {"id":"collect.gather","word":"collect","pos":"v.","meaning":"收集","levels":["4","6"],"cue":"collect samples","options":["丢弃","筛查"],"rank":1318,"phonetic":"kә'lekt","otherGlosses":["搜集","由收到者付款地","由收到者付款的","聚集","集中"]},
  {"id":"comment.remark","word":"comment","pos":"n.","meaning":"评论","levels":["4","6"],"cue":"a brief comment","options":["承诺","签名"],"rank":1363,"phonetic":"'kɒment","otherGlosses":["备注","批评","注解"]},
  {"id":"compare.examine","word":"compare","pos":"v.","meaning":"比较","levels":["4","6"],"cue":"compare two routes","options":["合并","封闭"],"rank":831,"phonetic":"kәm'pєә","otherGlosses":["对照","比喻","相比"]},
  {"id":"compete.contend","word":"compete","pos":"v.","meaning":"竞争","levels":["4","6"],"cue":"compete for a place","options":["退让","合作"],"rank":2065,"phonetic":"kәm'pi:t","otherGlosses":["对抗"]},
  {"id":"confirm.verify","word":"confirm","pos":"v.","meaning":"确认","levels":["4","6"],"cue":"confirm the date","options":["推迟","预估"],"rank":1851,"phonetic":"kәn'fә:m","otherGlosses":["使巩固","批准","确定","证实"]},
  {"id":"connect.join","word":"connect","pos":"v.","meaning":"连接","levels":["4","6"],"cue":"connect two cables","options":["切断","缩短"],"rank":1636,"phonetic":"kә'nekt","otherGlosses":["联合","联系"]},
  {"id":"consume.useup","word":"consume","pos":"v.","meaning":"消耗","levels":["4","6"],"cue":"consume energy","options":["储存","回收"],"question":"consume energy","rank":3006,"phonetic":"kәn'sju:m","otherGlosses":["毁灭","消灭","消费","耗尽"]},
  {"id":"contain.hold","word":"contain","pos":"v.","meaning":"含有","levels":["4","6"],"cue":"contain salt","options":["缺乏","排出"],"question":"contain salt","rank":931,"phonetic":"kәn'tein","otherGlosses":["包含","容纳","控制","自制"]},
  {"id":"contribute.donate","word":"contribute","pos":"v.","meaning":"捐助","levels":["4","6"],"cue":"contribute money to charity","options":["冻结","借用"],"question":"contribute money to charity","rank":1312,"phonetic":"kәn'tribju:t","otherGlosses":["出力","投稿","捐献","有助于"]},
  {"id":"convenient.suitable","word":"convenient","pos":"adj.","meaning":"方便的","levels":["4","6"],"cue":"a convenient location","options":["拥挤的","偏僻的"],"rank":5368,"phonetic":"kәn'vi:njәnt","otherGlosses":["合宜的","合理而可行的","适当的"]},
  {"id":"create.make","word":"create","pos":"v.","meaning":"创建","levels":["4","6"],"cue":"create a timetable","options":["核对","删除"],"rank":332,"phonetic":"kri:'eit","otherGlosses":["任命","创造","建造","引起"]},
  {"id":"damage.harm","word":"damage","pos":"n.","meaning":"损伤","levels":["4","6"],"cue":"damage to the roof","options":["厚度","重量"],"question":"damage to the roof","rank":1522,"phonetic":"'dæmidʒ","otherGlosses":["伤害","损害"]},
  {"id":"deliver.transport","word":"deliver","pos":"v.","meaning":"递送","levels":["4"],"cue":"deliver a parcel","options":["包装","称重"],"question":"deliver a parcel","rank":1288,"phonetic":"di'livә","otherGlosses":["交付","交运","发表","引渡","投递","释放","陈述"]},
  {"id":"demand.need","word":"demand","pos":"n.","meaning":"需求","levels":["4","6"],"cue":"demand for housing","options":["租金","地段"],"question":"demand for housing","rank":1287,"phonetic":"di'mɑ:nd","otherGlosses":["查询","要求","需要"]},
  {"id":"depend.rely","word":"depend","pos":"v.","meaning":"依靠","levels":["4","6"],"cue":"depend on buses","options":["避开","修理"],"rank":1475,"phonetic":"di'pend","otherGlosses":["信赖","视…而定","靠"]},
  {"id":"describe.portray","word":"describe","pos":"v.","meaning":"描述","levels":["4","6"],"cue":"describe the station","options":["设计","拆除"],"rank":568,"phonetic":"di'skraib","otherGlosses":["描绘","画"]},
  {"id":"destination.endpoint","word":"destination","pos":"n.","meaning":"目的地","levels":["4","6"],"cue":"reach a destination","options":["出发点","检票口"],"rank":3883,"phonetic":".desti'neiʃәn","otherGlosses":["目标","目的","目的单元","目的文件"]},
  {"id":"detect.discover","word":"detect","pos":"v.","meaning":"探测到","levels":["4","6"],"cue":"detect a signal","options":["发送","屏蔽"],"rank":2763,"phonetic":"di'tekt","otherGlosses":["发现","察觉","探测","查明"]},
  {"id":"device.instrument","word":"device","pos":"n.","meaning":"装置","levels":["4","6"],"cue":"a tracking device","options":["路线","记录"],"rank":1507,"phonetic":"di'vais","otherGlosses":["DOS内部命令","发明物","策略","设备","设计"]},
  {"id":"discount.reduction","word":"discount","pos":"n.","meaning":"折扣","levels":["4","6"],"cue":"a student discount","options":["押金","罚款"],"rank":4504,"phonetic":"'diskaunt","otherGlosses":["打折扣","贴现","贴现率"]},
  {"id":"display.show","word":"display","pos":"v.","meaning":"展示","levels":["4","6"],"cue":"display a map","options":["折叠","测绘"],"question":"display a map","rank":2092,"phonetic":"dis'plei","otherGlosses":["夸示","显示","显示器","炫耀","表现","陈列"]},
  {"id":"distance.separation","word":"distance","pos":"n.","meaning":"距离","levels":["4","6"],"cue":"a short distance","options":["坡度","速度"],"rank":1235,"phonetic":"'distәns","otherGlosses":["位距","远方","遥远"]},
  {"id":"donate.give","word":"donate","pos":"v.","meaning":"捐赠","levels":["6"],"cue":"donate spare clothes","options":["借用","清洗"],"rank":4095,"phonetic":"'dәuneit"},
  {"id":"effective.successful","word":"effective","pos":"adj.","meaning":"有效的","levels":["4","6"],"cue":"an effective plan","options":["昂贵的","临时的"],"rank":1133,"phonetic":"i'fektiv","otherGlosses":["实际的","有力的","有生力量"]},
  {"id":"effort.exertion","word":"effort","pos":"n.","meaning":"努力","levels":["4","6"],"cue":"a joint effort","options":["意见","回报"],"rank":454,"phonetic":"'efәt","otherGlosses":["成就"]},
  {"id":"employ.hire","word":"employ","pos":"v.","meaning":"雇用","levels":["4","6"],"cue":"employ a guide","options":["接替","培训"],"question":"employ a guide","rank":1962,"phonetic":"im'plɒi","otherGlosses":["使从事于","使用"]},
  {"id":"enable.allow","word":"enable","pos":"v.","meaning":"使能够","levels":["4","6"],"cue":"enable her to travel","options":["迫使","劝阻"],"question":"enable her to travel","rank":2192,"phonetic":"i'neibl","otherGlosses":["使能","允许","打开"]},
  {"id":"encourage.support","word":"encourage","pos":"v.","meaning":"鼓励","levels":["4","6"],"cue":"encourage a beginner","options":["批评","忽视"],"rank":1184,"phonetic":"in'kʌridʒ","otherGlosses":["助长","怂恿","支持","激励","煽动"]},
  {"id":"energy.power","word":"energy","pos":"n.","meaning":"能量","levels":["4","6"],"cue":"store energy","options":["温度","体积"],"rank":615,"phonetic":"'enәdʒi","otherGlosses":["活力","精力","精神","能"]},
  {"id":"equipment.gear","word":"equipment","pos":"n.","meaning":"设备","levels":["4","6"],"cue":"test the equipment","options":["信号","样品"],"rank":1352,"phonetic":"i'kwipmәnt","otherGlosses":["才能","装备","装置"]},
  {"id":"exchange.swap","word":"exchange","pos":"v.","meaning":"交换","levels":["4","6"],"cue":"exchange seats","options":["打扫","预订"],"question":"exchange seats","rank":1513,"phonetic":"iks'tʃeindʒ","otherGlosses":["交换局","交换机","交易","交易所","兑换","汇兑","电话局"]},
  {"id":"expand.grow","word":"expand","pos":"v.","meaning":"扩大","levels":["4","6"],"cue":"expand the park","options":["迁移","关闭"],"rank":1572,"phonetic":"ik'spænd","otherGlosses":["DOS外部命令","使膨胀","发展","展开","张开","扩张","详述"]},
  {"id":"expense.cost","word":"expense","pos":"n.","meaning":"开支","levels":["4"],"cue":"a travel expense","options":["存款","奖金"],"rank":2137,"phonetic":"ik'spens","otherGlosses":["代价","将支出转为费用","损失","费用"]},
  {"id":"explain.clarify","word":"explain","pos":"v.","meaning":"解释","levels":["4","6"],"cue":"explain a delay","options":["记录","缩短"],"rank":480,"phonetic":"ik'splein","otherGlosses":["说明"]},
  {"id":"familiar.known","word":"familiar","pos":"adj.","meaning":"熟悉的","levels":["4","6"],"cue":"a familiar voice","options":["刺耳的","微弱的"],"rank":1492,"phonetic":"fә'miljә","otherGlosses":["亲密的","常客","常见的","熟友"]},
  {"id":"frequent.common","word":"frequent","pos":"adj.","meaning":"频繁的","levels":["4","6"],"cue":"frequent delays","options":["短暂的","罕见的"],"rank":3272,"phonetic":"'fri:kwәnt","otherGlosses":["常与…交往","常常聚集","快速的","时常发生的","时常来访"]},
  {"id":"fuel.energysource","word":"fuel","pos":"n.","meaning":"燃料","levels":["4"],"cue":"save fuel","options":["车费","零件"],"rank":1558,"phonetic":"'fjuәl","otherGlosses":["供燃料","加燃料","得到燃料","木炭"]},
  {"id":"handle.deal","word":"handle","pos":"v.","meaning":"处理","levels":["4","6"],"cue":"handle a complaint","options":["编造","转述"],"question":"handle a complaint","rank":1238,"phonetic":"hændl","otherGlosses":["买卖","句柄","手感","把手","把柄","搬运","操作","易于操纵","柄","柄状物","触摸","运用"]},
  {"id":"improve.better","word":"improve","pos":"v.","meaning":"改善","levels":["4","6"],"cue":"improve air quality","options":["测量","维持"],"rank":995,"phonetic":"im'pru:v","otherGlosses":["利用","变得更好","增加","提高…的价值","改良"]},
  {"id":"include.contain","word":"include","pos":"v.","meaning":"包括","levels":["4","6"],"cue":"include breakfast","options":["推迟","取消"],"rank":292,"phonetic":"in'klu:d","otherGlosses":["DOS内部命令","包住","把…算入"]},
  {"id":"income.earnings","word":"income","pos":"n.","meaning":"收入","levels":["4","6"],"cue":"a steady income","options":["支出","债务"],"rank":1138,"phonetic":"'inkʌm","otherGlosses":["收益","流入"]},
  {"id":"inspect.examine","word":"inspect","pos":"v.","meaning":"检查","levels":["4","6"],"cue":"inspect a bridge","options":["搭建","粉刷"],"rank":5031,"phonetic":"in'spekt","otherGlosses":["检阅","检验"]},
  {"id":"install.setup","word":"install","pos":"v.","meaning":"安装","levels":["4","6"],"cue":"install a sensor","options":["拆除","订购"],"rank":2505,"phonetic":"in'stɒ:l","otherGlosses":["DOS内部命令","使就职","安置","安装常驻程序","安装程序"]},
  {"id":"journey.trip","word":"journey","pos":"n.","meaning":"旅程","levels":["4","6"],"cue":"a long journey","options":["假期","会议"],"rank":2409,"phonetic":"'dʒә:ni","otherGlosses":["旅行","游历","行程"]},
  {"id":"local.nearby","word":"local","pos":"adj.","meaning":"当地的","levels":["4","6"],"cue":"a local market","options":["临时的","巨大的"],"rank":423,"phonetic":"'lәukәl","otherGlosses":["乡土的","地方性的","局部","局部的","当地居民","本地新闻","本地的"]},
  {"id":"notice.observe","word":"notice","pos":"v.","meaning":"注意到","levels":["4","6"],"cue":"notice a change","options":["引起","阻止"],"question":"notice a change","rank":1044,"phonetic":"'nәutis","otherGlosses":["关注","布告","提及","注意","短评","评论","通知","预告"]},
  {"id":"obtain.get","word":"obtain","pos":"v.","meaning":"取得","levels":["4","6"],"cue":"obtain permission","options":["撤销","拒绝"],"rank":1595,"phonetic":"әb'tein","otherGlosses":["得到公认","流行","获得","达到"]},
  {"id":"offer.proposegive","word":"offer","pos":"v.","meaning":"提供","levels":["4","6"],"cue":"offer a ride","options":["拒绝","预约"],"question":"offer a ride","rank":373,"phonetic":"'ɒfә","otherGlosses":["使出现","出价","出现","奉献","意图","报价","提议","求婚","演出","献祭","给予","试图"]},
  {"id":"operate.run","word":"operate","pos":"v.","meaning":"操作","levels":["4","6"],"cue":"operate a crane","options":["擦拭","修理"],"question":"operate a crane","rank":1309,"phonetic":"'ɒpәreit","otherGlosses":["动手术","活动","运转"]},
  {"id":"ordinary.usual","word":"ordinary","pos":"adj.","meaning":"普通的","levels":["4","6"],"cue":"an ordinary ticket","options":["昂贵的","特殊的"],"rank":2268,"phonetic":"'ɒ:dinәri","otherGlosses":["平凡的","平常的","平常的人"]},
  {"id":"origin.source","word":"origin","pos":"n.","meaning":"起源","levels":["4","6"],"cue":"the origin of a custom","options":["成本","优点"],"rank":2547,"phonetic":"'ɒridʒin","otherGlosses":["信件来源的相关数据","出身","原点","开端","起因","起始地址"]},
  {"id":"patient.tolerant","word":"patient","pos":"adj.","meaning":"有耐心的","levels":["4","6"],"cue":"a patient teacher","options":["严厉的","羞怯的"],"question":"a patient teacher","rank":572,"phonetic":"'peiʃәnt","otherGlosses":["坚忍的","容忍的","忍耐的","承受者","有耐性的","病人"]},
  {"id":"perform.carryout","word":"perform","pos":"v.","meaning":"执行","levels":["4","6"],"cue":"perform a task","options":["分配","拒绝"],"question":"perform a task","rank":953,"phonetic":"pә'fɒ:m","otherGlosses":["完成","履行","工作","演出","行动","表演","进行"]},
  {"id":"permit.allow","word":"permit","pos":"v.","meaning":"允许","levels":["4","6"],"cue":"permit entry","options":["推迟","检查"],"question":"permit entry","rank":2109,"phonetic":"pә'mit","otherGlosses":["使放手做","可能","容许","执照","提供可能","给以机会","许可","许可证","通行证"]},
  {"id":"physical.material","word":"physical","pos":"adj.","meaning":"物理的","levels":["4","6"],"cue":"a physical change","options":["化学的","人为的"],"question":"a physical change","rank":802,"phonetic":"'fizikl","otherGlosses":["体格检查","好色的","物理学的","物质的","自然的","身体的"]},
  {"id":"prevent.stop","word":"prevent","pos":"v.","meaning":"预防","levels":["4","6"],"cue":"prevent injuries","options":["记录","治疗"],"rank":1083,"phonetic":"pri'vent","otherGlosses":["妨碍","防止","阻止"]},
  {"id":"priority.precedence","word":"priority","pos":"n.","meaning":"优先事项","levels":["4","6"],"cue":"a top priority","options":["应急预案","延误原因"],"rank":2112,"phonetic":"prai'ɒriti","otherGlosses":["优先","优先权","优先级"]},
  {"id":"process.sequence","word":"process","pos":"n.","meaning":"过程","levels":["4","6"],"cue":"the cooling process","options":["颜色","费用"],"question":"the cooling process","rank":391,"phonetic":"'prɒses","otherGlosses":["使…接受处理","加工","对…处置","对…起诉","有特殊光效的","程序","经加工的","进程","进行"]},
  {"id":"provide.supply","word":"provide","pos":"v.","meaning":"提供","levels":["4","6"],"cue":"provide shelter","options":["拆除","寻找"],"rank":262,"phonetic":"prә'vaid","otherGlosses":["作准备","供应","抚养","规定","预备"]},
  {"id":"purchase.buy","word":"purchase","pos":"v.","meaning":"购买","levels":["4","6"],"cue":"purchase a pass","options":["续签","出示"],"question":"purchase a pass","rank":2149,"phonetic":"'pә:tʃәs","otherGlosses":["努力取得","用滑轮起","紧握","绞辘","购买品","赢得"]},
  {"id":"record.log","word":"record","pos":"v.","meaning":"记录","levels":["4","6"],"cue":"record the results","options":["预测","更改"],"question":"record the results","rank":516,"phonetic":"ri'kɒ:d","otherGlosses":["创纪录的","可被录音","唱片","审判记录","将…录音","履历","录制","录音","最高纪录","标明","档案","记载"]},
  {"id":"regular.routine","word":"regular","pos":"adj.","meaning":"定期的","levels":["4","6"],"cue":"regular checks","options":["临时的","彻底的"],"question":"regular checks","rank":1370,"phonetic":"'regjulә","otherGlosses":["合格的","常例的","常备军的","整齐的","有秩序的","正常体","正式队员","正规军","等边的","经常地","经常的","规则的"]},
  {"id":"reliable.dependable","word":"reliable","pos":"adj.","meaning":"可靠的","levels":["4","6"],"cue":"a reliable source","options":["保密的","短暂的"],"rank":3504,"phonetic":"ri'laiәbl","otherGlosses":["可信赖的","确实的"]},
  {"id":"repair.fix","word":"repair","pos":"v.","meaning":"修理","levels":["4","6"],"cue":"repair a bicycle","options":["借用","存放"],"rank":3874,"phonetic":"ri'pєә","otherGlosses":["修复","修补","去","常去","恢复","补偿","补救","集合"]},
  {"id":"replace.substitute","word":"replace","pos":"v.","meaning":"更换","levels":["4","6"],"cue":"replace a worn belt","options":["检查","加固"],"rank":1182,"phonetic":"ri'pleis","otherGlosses":["DOS外部命令","代替","取代或更新文件","归还","放回","替换"]},
  {"id":"request.ask","word":"request","pos":"v.","meaning":"请求","levels":["4","6"],"cue":"request help","options":["拒绝","提供"],"question":"request help","rank":2116,"phonetic":"ri'kwest","otherGlosses":["申请书","要求","邀请","需要"]},
  {"id":"require.need","word":"require","pos":"v.","meaning":"需要","levels":["4","6"],"cue":"require a permit","options":["颁发","没收"],"rank":446,"phonetic":"ri'kwaiә","otherGlosses":["命令","要求"]},
  {"id":"responsible.accountable","word":"responsible","pos":"adj.","meaning":"负责的","levels":["4","6"],"cue":"the engineer responsible","options":["迟到的","退休的"],"question":"the engineer responsible","rank":1365,"phonetic":"ri'spɒnsәbl","otherGlosses":["应负责任的","有责任的","能履行责任的","责任重大的"]},
  {"id":"route.path","word":"route","pos":"n.","meaning":"路线","levels":["4","6"],"cue":"a coastal route","options":["时刻","票价"],"rank":1946,"phonetic":"ru:t","otherGlosses":["传递","按规定路线发送","确定路线","路径","路由设定程序","途径"]},
  {"id":"schedule.timetable","word":"schedule","pos":"n.","meaning":"时刻表","levels":["4","6"],"cue":"a train schedule","options":["路线图","车票"],"question":"a train schedule","rank":2144,"phonetic":"'skedʒuәl","otherGlosses":["一览表","制…表","安排","时间表","编制目录","计划表","议事日程","预定"]},
  {"id":"select.choose","word":"select","pos":"v.","meaning":"选择","levels":["4","6"],"cue":"select a route","options":["缩短","标记"],"rank":1733,"phonetic":"si'lekt","otherGlosses":["挑选","挑选出来的","极好的","精萃","被挑选者","选定"]},
  {"id":"separate.divide","word":"separate","pos":"v.","meaning":"分开","levels":["4","6"],"cue":"separate the wires","options":["固定","延长"],"question":"separate the wires","rank":1892,"phonetic":"'sepәreit","otherGlosses":["使分居","使分开","使分离","分居","分开的","分隔的","区分","单独的","各别的","抽印本","独立件","隔开"]},
  {"id":"solution.answer","word":"solution","pos":"n.","meaning":"解决办法","levels":["4","6"],"cue":"a solution to a problem","options":["问题起因","预期损失"],"question":"a solution to a problem","rank":1221,"phonetic":"sә'lu:ʃәn","otherGlosses":["溶液","解决","解答"]},
  {"id":"suitable.proper","word":"suitable","pos":"adj.","meaning":"合适的","levels":["4","6"],"cue":"a suitable site","options":["偏远的","狭小的"],"rank":4756,"phonetic":"'sju:tәbl","otherGlosses":["相配的","适宜的","适当的"]},
  {"id":"support.holdup","word":"support","pos":"v.","meaning":"支撑","levels":["4","6"],"cue":"support a roof","options":["粉刷","拆卸"],"question":"support a roof","rank":524,"phonetic":"sә'pɒ:t","otherGlosses":["供养","后援","帮助","忍受","援助","支持","支援","支撑物","证实"]},
  {"id":"supply.provide","word":"supply","pos":"v.","meaning":"供应","levels":["4","6"],"cue":"supply fresh water","options":["消耗","排放"],"question":"supply fresh water","rank":1494,"phonetic":"sә'plai","otherGlosses":["供应品","供给","提供","替代","补充","补给"]},
  {"id":"survey.poll","word":"survey","pos":"n.","meaning":"调查","levels":["4","6"],"cue":"a travel survey","options":["预算","票价"],"question":"a travel survey","rank":1241,"phonetic":"sә'vei","otherGlosses":["俯瞰","审视","测量","测量土地","纵览","视察","通盘考虑"]},
  {"id":"temporary.shortterm","word":"temporary","pos":"adj.","meaning":"临时的","levels":["4","6"],"cue":"a temporary platform","options":["封闭的","永久的"],"rank":3150,"phonetic":"'tempәrәri","otherGlosses":["临时","临时工","临时雇员","暂时的"]},
  {"id":"transfer.changevehicles","word":"transfer","pos":"v.","meaning":"换乘","levels":["4","6"],"cue":"transfer to a bus","options":["驾驶","包租"],"question":"transfer to a bus","rank":2315,"phonetic":"træns'fә:","otherGlosses":["传送","传递","使转移","换车","改变","汇兑","移动","调任","调转","转学","转移","转职","转让","迁移","过户"]},
  {"id":"transport.move","word":"transport","pos":"v.","meaning":"运送","levels":["4","6"],"cue":"transport fruit","options":["采摘","储存"],"question":"transport fruit","rank":4640,"phonetic":"træns'pɒ:t","otherGlosses":["传送","流放","流放犯","激动","狂喜","运输","运输工具"]},
  {"id":"warn.alert","word":"warn","pos":"v.","meaning":"警告","levels":["4","6"],"cue":"warn of ice","options":["证明","预测"],"question":"warn of ice","rank":1773,"phonetic":"wɒ:n","otherGlosses":["发出警告","提醒","通知"]},
  {"id":"waste.squander","word":"waste","pos":"v.","meaning":"浪费","levels":["4","6"],"cue":"waste electricity","options":["发电","储电"],"question":"waste electricity","rank":1986,"phonetic":"weist","otherGlosses":["使荒芜","变消瘦","地面风化物","垃圾","多余的","废弃的","废物","损耗","消耗","荒地","荒芜的"]},
  {"id":"alleviate.relieve","word":"alleviate","pos":"v.","meaning":"缓解","levels":["6"],"cue":"alleviate pressure","options":["衡量","施加"],"question":"alleviate pressure","rank":7531,"phonetic":"ә'li:vieit","otherGlosses":["使缓和","减轻"]},
  {"id":"allocate.assign","word":"allocate","pos":"v.","meaning":"分配","levels":["6"],"cue":"allocate resources","options":["消耗","储存"],"rank":6763,"phonetic":"'ælәukeit","otherGlosses":["分派"]},
  {"id":"abstract.summary","word":"abstract","pos":"n.","meaning":"摘要","levels":["4","6"],"cue":"a research abstract","options":["引文","附录"],"question":"a research abstract","rank":4007,"phonetic":"'æbstrækt","otherGlosses":["使抽象化","抽象","抽象概念","抽象的","提炼","摘录","深奥的"]},
  {"id":"abundant.plentiful","word":"abundant","pos":"adj.","meaning":"充足的","levels":["4"],"cue":"abundant evidence","options":["矛盾的","间接的"],"rank":6223,"phonetic":"ә'bʌndәnt","otherGlosses":["丰富的","充分的","大量的"]},
  {"id":"accelerate.speedup","word":"accelerate","pos":"v.","meaning":"加快","levels":["4","6"],"cue":"accelerate recovery","options":["阻碍","预测"],"rank":4925,"phonetic":"әk'selәreit","otherGlosses":["促进","加速"]},
  {"id":"accessible.reachable","word":"accessible","pos":"adj.","meaning":"可到达的","levels":["6"],"cue":"an accessible island","options":["无人的","险峻的"],"question":"an accessible island","rank":4377,"phonetic":"әk'sesәbl","otherGlosses":["可使用的","可理解的","可进入的","易受影响的","易接近的"]},
  {"id":"accommodate.house","word":"accommodate","pos":"v.","meaning":"容纳","levels":["4","6"],"cue":"accommodate six guests","options":["招募","遣散"],"question":"accommodate six guests","rank":3717,"phonetic":"ә'kɒmәdeit","otherGlosses":["使适应","向…提供","调和","适应","通融"]},
  {"id":"accumulate.build","word":"accumulate","pos":"v.","meaning":"积累","levels":["4","6"],"cue":"accumulate savings","options":["挪用","分配"],"rank":5083,"phonetic":"ә'kju:mjuleit","otherGlosses":["堆积","积聚"]},
  {"id":"acknowledge.recognize","word":"acknowledge","pos":"v.","meaning":"承认","levels":["4","6"],"cue":"acknowledge a limitation","options":["克服","掩饰"],"question":"acknowledge a limitation","rank":1654,"phonetic":"әk'nɒlidʒ","otherGlosses":["告知收悉","报偿","收到的通知","答谢"]},
  {"id":"adapt.adjust","word":"adapt","pos":"v.","meaning":"适应","levels":["4","6"],"cue":"adapt to a new climate","options":["测量","预测"],"question":"adapt to a new climate","rank":2933,"phonetic":"ә'dæpt","otherGlosses":["使适应","改编"]},
  {"id":"adequate.sufficient","word":"adequate","pos":"adj.","meaning":"足够的","levels":["4","6"],"cue":"adequate protection","options":["短暂的","意外的"],"rank":3297,"phonetic":"'ædikwәt","otherGlosses":["充分的","胜任的","适当的"]},
  {"id":"adjacent.neighboring","word":"adjacent","pos":"adj.","meaning":"相邻的","levels":["6"],"cue":"adjacent platforms","options":["平坦的","废弃的"],"rank":6649,"phonetic":"ә'dʒeisәnt","otherGlosses":["交界的","毗连的","连接的","邻位的","邻近的"]},
  {"id":"advocate.support","word":"advocate","pos":"v.","meaning":"提倡","levels":["4","6"],"cue":"advocate reform","options":["搁置","阻止"],"question":"advocate reform","rank":2623,"phonetic":"'ædvәkeit","otherGlosses":["主张","拥护者","提倡者"]},
  {"id":"alter.modify","word":"alter","pos":"v.","meaning":"改变","levels":["4","6"],"cue":"alter a design","options":["抄录","赞许"],"rank":2889,"phonetic":"'ɒ:ltә"},
  {"id":"alternative.substitute","word":"alternative","pos":"n.","meaning":"替代方案","levels":["4","6"],"cue":"an alternative to driving","options":["基本费用","原定计划"],"question":"an alternative to driving","rank":2073,"phonetic":"ɒ:l'tә:nәtiv","otherGlosses":["两者择一","两者择一的","供替代的选择","供选择的","选择对象"]},
  {"id":"ambiguous.unclear","word":"ambiguous","pos":"adj.","meaning":"含糊的","levels":["6"],"cue":"an ambiguous reply","options":["紧迫的","直白的"],"rank":7071,"phonetic":"æm'bigjuәs","otherGlosses":["不明确的","意思含糊的","暧昧的","模棱两可的"]},
  {"id":"anticipate.expect","word":"anticipate","pos":"v.","meaning":"预料","levels":["4","6"],"cue":"anticipate a delay","options":["缩短","隐瞒"],"rank":3187,"phonetic":"æn'tisipeit","otherGlosses":["先期发生","加速","占先","提前使用","提前出现","预期"]},
  {"id":"apparent.obvious","word":"apparent","pos":"adj.","meaning":"明显的","levels":["4","6"],"cue":"the error is apparent","options":["严重的","偶然的"],"question":"the error is apparent","rank":2502,"phonetic":"ә'pærәnt","otherGlosses":["外在的","显然的","清晰可见的","表面上的"]},
  {"id":"approximate.rough","word":"approximate","pos":"adj.","meaning":"近似的","levels":["4","6"],"cue":"an approximate value","options":["固定的","极端的"],"question":"an approximate value","rank":11835,"phonetic":"ә'prɒksimәt","otherGlosses":["使接近","大约的","接近","接近于","接近的","粗略估计"]},
  {"id":"arbitrary.willful","word":"arbitrary","pos":"adj.","meaning":"随意的","levels":["4","6"],"cue":"an arbitrary decision","options":["慎重的","一致的"],"rank":7545,"phonetic":"'ɑ:bitrәri","otherGlosses":["专治的","任意的","武断的","霸道的"]},
  {"id":"aspect.facet","word":"aspect","pos":"n.","meaning":"方面","levels":["4","6"],"cue":"one aspect of safety","options":["等级","门槛"],"rank":1357,"phonetic":"'æspekt","otherGlosses":["外观","局面","方向","面貌"]},
  {"id":"assume.presuppose","word":"assume","pos":"v.","meaning":"假定","levels":["4","6"],"cue":"assume a steady speed","options":["记录","保持"],"question":"assume a steady speed","rank":1091,"phonetic":"ә'sju:m","otherGlosses":["僭越","呈现","承担","装腔作势"]},
  {"id":"assumption.premise","word":"assumption","pos":"n.","meaning":"假设","levels":["4","6"],"cue":"test an assumption","options":["样品","误差"],"rank":2606,"phonetic":"ә'sʌmpʃәn","otherGlosses":["假定","假装","承担","担任","自负"]},
  {"id":"attain.reach","word":"attain","pos":"v.","meaning":"达到","levels":["4","6"],"cue":"attain a target","options":["设定","偏离"],"rank":5323,"phonetic":"ә'tein","otherGlosses":["获得"]},
  {"id":"attribute.ascribe","word":"attribute","pos":"v.","meaning":"归因于","levels":["4","6"],"cue":"attribute wear to friction","options":["分离于","反驳"],"question":"attribute wear to friction","rank":3346,"phonetic":"ә'tribju:t","otherGlosses":["定语","属性","把…归于","标志","认为…属于"]},
  {"id":"barrier.obstacle","word":"barrier","pos":"n.","meaning":"障碍","levels":["4","6"],"cue":"a barrier to trade","options":["动力","收益"],"rank":2609,"phonetic":"'bæriә","otherGlosses":["势垒","栅栏","阻挡层","阻片"]},
  {"id":"capacity.maximum","word":"capacity","pos":"n.","meaning":"容量","levels":["4","6"],"cue":"battery capacity","options":["功率","电压"],"question":"battery capacity","rank":1777,"phonetic":"kә'pæsiti","otherGlosses":["才能","能力","资格"]},
  {"id":"capture.recordimage","word":"capture","pos":"v.","meaning":"拍下","levels":["4","6"],"cue":"capture an image","options":["擦除","放大"],"question":"capture an image","rank":1715,"phonetic":"'kæptʃә","otherGlosses":["战利品","截获命令","抓取","捕获之物","获得","迷住"]},
  {"id":"cease.stop","word":"cease","pos":"v.","meaning":"停止","levels":["4","6"],"cue":"cease production","options":["恢复","扩大"],"rank":4470,"phonetic":"si:s","otherGlosses":["终了"]},
  {"id":"challenge.dispute","word":"challenge","pos":"v.","meaning":"质疑","levels":["4","6"],"cue":"challenge a claim","options":["接受","转述"],"question":"challenge a claim","rank":984,"phonetic":"'tʃælindʒ","otherGlosses":["向…挑战","对表示异议","怀疑","挑战","盘问","要求"]},
  {"id":"clarify.makeclear","word":"clarify","pos":"v.","meaning":"澄清","levels":["4","6"],"cue":"clarify a rule","options":["违反","删除"],"rank":5050,"phonetic":"'klærifai","otherGlosses":["使明晰","阐明"]},
  {"id":"coherent.logical","word":"coherent","pos":"adj.","meaning":"连贯的","levels":["6"],"cue":"a coherent argument","options":["含糊的","冗长的"],"rank":7004,"phonetic":"kәu'hiәrәnt","otherGlosses":["互相耦合的","凝聚性的","明了的","清晰的"]},
  {"id":"coincide.happentogether","word":"coincide","pos":"v.","meaning":"同时发生","levels":["6"],"cue":"the delays coincide","options":["彼此抵消","交替出现"],"question":"the delays coincide","rank":6656,"phonetic":".kәuin'said","otherGlosses":["一致","符合","重合"]},
  {"id":"collapse.cavein","word":"collapse","pos":"v.","meaning":"倒塌","levels":["4","6"],"cue":"old tunnels collapse","options":["扩建","通风"],"question":"old tunnels collapse","rank":3212,"phonetic":"kә'læps","otherGlosses":["使倒塌","崩溃","折叠","瓦解","虚脱"]},
  {"id":"commence.start","word":"commence","pos":"v.","meaning":"开始","levels":["6"],"cue":"commence testing","options":["暂停","重复"],"rank":9454,"phonetic":"kә'mens","otherGlosses":["得学位"]},
  {"id":"commitment.pledge","word":"commitment","pos":"n.","meaning":"承诺","levels":["4","6"],"cue":"honour a commitment","options":["支出","分歧"],"question":"honour a commitment","rank":1616,"phonetic":"kә'mitmәnt","otherGlosses":["交押","委托","承担义务","赞助","院禁"]},
  {"id":"compensate.offset","word":"compensate","pos":"v.","meaning":"弥补","levels":["6"],"cue":"compensate for a loss","options":["统计","隐瞒"],"question":"compensate for a loss","rank":5037,"phonetic":"'kɒmpenseit","otherGlosses":["付报酬","偿还","补偿"]},
  {"id":"compile.assemble","word":"compile","pos":"v.","meaning":"汇编","levels":["4","6"],"cue":"compile a word list","options":["删减","翻译"],"question":"compile a word list","rank":5289,"phonetic":"kәm'pail","otherGlosses":["收集","编纂","编译","编辑"]},
  {"id":"complement.enhance","word":"complement","pos":"v.","meaning":"补充","levels":["6"],"cue":"maps complement text","options":["取代","遮挡"],"question":"maps complement text","rank":6760,"phonetic":"'kɒmplimәnt","otherGlosses":["反相器","补数","补码","补语","补足","补足物"]},
  {"id":"component.part","word":"component","pos":"n.","meaning":"部件","levels":["4","6"],"cue":"replace a component","options":["间隔","指令"],"rank":1760,"phonetic":"kәm'pәunәnt","otherGlosses":["元件","成分","构成的","组件","组成的"]},
  {"id":"comprehensive.thorough","word":"comprehensive","pos":"adj.","meaning":"全面的","levels":["4","6"],"cue":"a comprehensive review","options":["临时的","局部的"],"rank":2896,"phonetic":".kɒmpri'hensiv","otherGlosses":["广泛的","有理解力的","综合的"]},
  {"id":"conceal.hide","word":"conceal","pos":"v.","meaning":"隐藏","levels":["4","6"],"cue":"conceal a crack","options":["修补","扩大"],"rank":5148,"phonetic":"kәn'si:l","otherGlosses":["保守秘密","掩盖","隐匿","隐瞒"]},
  {"id":"concentrate.focus","word":"concentrate","pos":"v.","meaning":"专注","levels":["4","6"],"cue":"concentrate on reading","options":["放弃","推迟"],"question":"concentrate on reading","rank":2358,"phonetic":"'kɒnsәntreit","otherGlosses":["专心","浓缩","精选","集中"]},
  {"id":"concept.idea","word":"concept","pos":"n.","meaning":"概念","levels":["4","6"],"cue":"explain a concept","options":["样品","事例"],"rank":1158,"phonetic":"'kɒnsept","otherGlosses":["观念"]},
  {"id":"concrete.specific","word":"concrete","pos":"adj.","meaning":"具体的","levels":["4","6"],"cue":"a concrete example","options":["复杂的","抽象的"],"question":"a concrete example","rank":3310,"phonetic":"'kɒnkri:t","otherGlosses":["凝结","凝结物","实在的","混凝土","混凝土的","用混凝土浇筑"]},
  {"id":"confine.restrict","word":"confine","pos":"v.","meaning":"限制","levels":["4","6"],"cue":"confine the leak to one tank","options":["扩大","探测"],"question":"confine the leak to one tank","rank":5337,"phonetic":"kәn'fain","otherGlosses":["交界","使不外出","区域","禁闭","范围","边缘","邻接"]},
  {"id":"conflict.disagree","word":"conflict","pos":"v.","meaning":"相冲突","levels":["4","6"],"cue":"the accounts conflict","options":["相吻合","已失传"],"question":"the accounts conflict","rank":1179,"phonetic":"'kɒnflikt","otherGlosses":["争执","冲突","战斗","抵触","矛盾"]},
  {"id":"consequence.outcome","word":"consequence","pos":"n.","meaning":"后果","levels":["4","6"],"cue":"an unintended consequence","options":["前提","动机"],"rank":1626,"phonetic":"'kɒnsikwәns","otherGlosses":["推断","结果","重要性"]},
  {"id":"conserve.preserve","word":"conserve","pos":"v.","meaning":"节约","levels":["4","6"],"cue":"conserve water","options":["排放","测量"],"question":"conserve water","rank":7938,"phonetic":"kәn'sә:v","otherGlosses":["使守恒","保存","果酱","蜜饯"]},
  {"id":"considerable.substantial","word":"considerable","pos":"adj.","meaning":"相当大的","levels":["4","6"],"cue":"considerable effort","options":["无意的","徒劳的"],"rank":2855,"phonetic":"kәn'sidәrәbl","otherGlosses":["可观的","相当的","重要的"]},
  {"id":"consistent.steady","word":"consistent","pos":"adj.","meaning":"一致的","levels":["4","6"],"cue":"consistent results","options":["初步的","异常的"],"question":"consistent results","rank":2225,"phonetic":"kәn'sistәnt","otherGlosses":["坚固的","坚持的","并立的"]},
  {"id":"constant.unchanging","word":"constant","pos":"adj.","meaning":"恒定的","levels":["4","6"],"cue":"a constant speed","options":["极快的","平均的"],"question":"a constant speed","rank":2386,"phonetic":"'kɒnstәnt","otherGlosses":["一定的","不变的","常数","常量","恒值","恒量","时常的"]},
  {"id":"constraint.limit","word":"constraint","pos":"n.","meaning":"限制条件","levels":["6"],"cue":"a time constraint","options":["奖励机制","实施步骤"],"rank":4643,"phonetic":"kәn'streint","otherGlosses":["强制","约束"]},
  {"id":"construct.build","word":"construct","pos":"v.","meaning":"建造","levels":["4","6"],"cue":"construct a footbridge","options":["封闭","测绘"],"rank":2477,"phonetic":"kәn'strʌkt","otherGlosses":["作图","对…进行构思","构成物","构造"]},
  {"id":"consume.eat","word":"consume","pos":"v.","meaning":"食用","levels":["4","6"],"cue":"consume fresh fruit","options":["采摘","保鲜"],"question":"consume fresh fruit","rank":3006,"phonetic":"kәn'sju:m","otherGlosses":["毁灭","消灭","消耗","消费","耗尽"]},
  {"id":"contemporary.modern","word":"contemporary","pos":"adj.","meaning":"当代的","levels":["4","6"],"cue":"contemporary design","options":["乡村的","抽象的"],"rank":1947,"phonetic":"kәn'tempәrәri","otherGlosses":["同时代的","同时代的人","属于同一时期的"]},
  {"id":"contract.shrink","word":"contract","pos":"v.","meaning":"收缩","levels":["4","6"],"cue":"metals contract when cool","options":["凝固","熔化"],"question":"metals contract when cool","rank":1269,"phonetic":"'kɒntrækt","otherGlosses":["使皱缩","使缩短","合约","契约","婚约","感染","皱缩","缔结","订约"]},
  {"id":"contradict.oppose","word":"contradict","pos":"v.","meaning":"与之矛盾","levels":["6"],"cue":"facts contradict the claim","options":["加以证实","加以引用"],"rank":6863,"phonetic":".kɒntrә'dikt","otherGlosses":["与…抵触","与…矛盾","反驳"]},
  {"id":"controversial.debated","word":"controversial","pos":"adj.","meaning":"有争议的","levels":["6"],"cue":"a controversial policy","options":["强制性的","试验性的"],"rank":3090,"phonetic":".kɒntrә'vә:ʃәl","otherGlosses":["争论的","被议论的","论争的"]},
  {"id":"convert.changeform","word":"convert","pos":"v.","meaning":"转换","levels":["4","6"],"cue":"convert heat to power","options":["储存","释放"],"question":"convert heat to power","rank":2895,"phonetic":"kәn'vә:t","otherGlosses":["使改变信仰","倒置","兑换","改变宗教信仰者","皈依","皈依者"]},
  {"id":"coordinate.organize","word":"coordinate","pos":"v.","meaning":"协调","levels":["4","6"],"cue":"coordinate repairs","options":["延期","验收"],"question":"coordinate repairs","rank":4847,"phonetic":"kәu'ɒ:dineit","otherGlosses":["同等的","同等的人","坐标","并列的"]},
  {"id":"correspond.match","word":"correspond","pos":"v.","meaning":"相符","levels":["4","6"],"cue":"the figures correspond","options":["递增","分散"],"question":"the figures correspond","rank":5415,"phonetic":".kɒri'spɒnd","otherGlosses":["一致","相当","符合","通信"]},
  {"id":"criterion.standard","word":"criterion","pos":"n.","meaning":"标准","levels":["6"],"cue":"a selection criterion","options":["名额","记录"],"rank":1799,"phonetic":"krai'tiәriәn","otherGlosses":["准则","判据","规范"]},
  {"id":"critical.crucial","word":"critical","pos":"adj.","meaning":"关键的","levels":["4","6"],"cue":"a critical step","options":["滞后的","反复的"],"question":"a critical step","rank":1126,"phonetic":"'kritikәl","otherGlosses":["临界的","决定性的","危象的","危险的","批评的","极期的"]},
  {"id":"cultivate.foster","word":"cultivate","pos":"v.","meaning":"培养","levels":["4","6"],"cue":"cultivate patience","options":["回报","衡量"],"question":"cultivate patience","rank":5574,"phonetic":"'kʌltiveit","otherGlosses":["耕作"]},
  {"id":"cumulative.accumulated","word":"cumulative","pos":"adj.","meaning":"累积的","levels":["6"],"cue":"a cumulative effect","options":["短暂的","偶然的"],"rank":8447,"phonetic":"'kju:mjulәtiv","otherGlosses":["蓄积的"]},
  {"id":"dedicate.devote","word":"dedicate","pos":"v.","meaning":"投入","levels":["6"],"cue":"dedicate time to reading","options":["核对","缩减"],"question":"dedicate time to reading","rank":3799,"phonetic":"'dedikeit","otherGlosses":["献出","贡献"]},
  {"id":"deduce.infer","word":"deduce","pos":"v.","meaning":"推断","levels":["4","6"],"cue":"deduce the cause","options":["预防","掩盖"],"rank":13290,"phonetic":"di'dju:s","otherGlosses":["推出","推论","演绎","演绎出"]},
  {"id":"demonstrate.show","word":"demonstrate","pos":"v.","meaning":"演示","levels":["4","6"],"cue":"demonstrate a technique","options":["发明","改进"],"question":"demonstrate a technique","rank":1379,"phonetic":"'demәnstreit","otherGlosses":["示威","示范","证明"]},
  {"id":"dense.compact","word":"dense","pos":"adj.","meaning":"稠密的","levels":["4","6"],"cue":"dense vegetation","options":["枯萎的","稀疏的"],"rank":4864,"phonetic":"dens","otherGlosses":["密集的","浓厚的"]},
  {"id":"density.concentration","word":"density","pos":"n.","meaning":"密度","levels":["4","6"],"cue":"air density","options":["温度","流速"],"rank":4513,"phonetic":"'densiti"},
  {"id":"depict.portray","word":"depict","pos":"v.","meaning":"描绘","levels":["6"],"cue":"depict a coastal town","options":["规划","迁移"],"rank":3205,"phonetic":"di'pikt","otherGlosses":["描写","描述"]},
  {"id":"derive.obtainfrom","word":"derive","pos":"v.","meaning":"获取","levels":["4","6"],"cue":"derive power from wind","options":["储存","消耗"],"question":"derive power from wind","rank":3051,"phonetic":"di'raiv","otherGlosses":["得自","起源"]},
  {"id":"detection.discovery","word":"detection","pos":"n.","meaning":"探测","levels":["4","6"],"cue":"leak detection","options":["排放","封堵"],"rank":6216,"phonetic":"di'tekʃәn","otherGlosses":["发现","察觉","检波","检测"]},
  {"id":"determine.establish","word":"determine","pos":"v.","meaning":"测定","levels":["4","6"],"cue":"determine the mass","options":["减少","承受"],"question":"determine the mass","rank":773,"phonetic":"di'tә:min","otherGlosses":["决定","决心"]},
  {"id":"deteriorate.worsen","word":"deteriorate","pos":"v.","meaning":"恶化","levels":["6"],"cue":"conditions deteriorate","options":["改善","稳定"],"rank":7587,"phonetic":"di'tiәriәreit"},
  {"id":"deviation.departure","word":"deviation","pos":"n.","meaning":"偏差","levels":["6"],"cue":"a deviation from the plan","options":["目标","收益"],"rank":6460,"phonetic":".di:vi'eiʃәn","otherGlosses":["偏斜","背离","误差"]},
  {"id":"diminish.decrease","word":"diminish","pos":"v.","meaning":"减弱","levels":["6"],"cue":"diminish the impact","options":["造成","转移"],"rank":3958,"phonetic":"di'miniʃ","otherGlosses":["减少","变小"]},
  {"id":"discourage.dissuade","word":"discourage","pos":"v.","meaning":"劝阻","levels":["4","6"],"cue":"discourage littering","options":["模仿","纵容"],"question":"discourage littering","rank":4211,"phonetic":"dis'kʌridʒ","otherGlosses":["使气馁","阻碍"]},
  {"id":"discrete.separate","word":"discrete","pos":"adj.","meaning":"独立的","levels":["6"],"cue":"discrete stages","options":["持久的","连续的"],"rank":9847,"phonetic":"dis'kri:t","otherGlosses":["不连续的","离散的"]},
  {"id":"displace.pushout","word":"displace","pos":"v.","meaning":"取代","levels":["6"],"cue":"machines displace old tools","options":["修复","模仿"],"question":"machines displace old tools","rank":6789,"phonetic":"dis'pleis","otherGlosses":["替换","移置","转移"]},
  {"id":"disrupt.interrupt","word":"disrupt","pos":"v.","meaning":"扰乱","levels":["6"],"cue":"disrupt rail traffic","options":["恢复","监测"],"rank":5307,"phonetic":"dis'rʌpt","otherGlosses":["中断的","使分裂","使瓦解","分裂的"]},
  {"id":"distinct.different","word":"distinct","pos":"adj.","meaning":"不同的","levels":["4","6"],"cue":"two distinct routes","options":["垂直的","笔直的"],"rank":3254,"phonetic":"dis'tiŋkt","otherGlosses":["显著的","清楚的"]},
  {"id":"distort.warp","word":"distort","pos":"v.","meaning":"扭曲","levels":["6"],"cue":"distort a signal","options":["采集","屏蔽"],"rank":6622,"phonetic":"dis'tɒ:t","otherGlosses":["曲解","歪区","歪曲","纂改"]},
  {"id":"distribute.handout","word":"distribute","pos":"v.","meaning":"分发","levels":["4","6"],"cue":"distribute spare tickets","options":["印制","查验"],"rank":2944,"phonetic":"di'stribju:t","otherGlosses":["分配","散布"]},
  {"id":"diverse.varied","word":"diverse","pos":"adj.","meaning":"多样的","levels":["4","6"],"cue":"diverse habitats","options":["狭窄的","潮湿的"],"rank":2813,"phonetic":"dai'vә:s","otherGlosses":["不同的","变化多的"]},
  {"id":"duration.span","word":"duration","pos":"n.","meaning":"持续时间","levels":["4","6"],"cue":"the duration of a test","options":["启动时刻","测试费用"],"rank":5426,"phonetic":"dju'reiʃәn","otherGlosses":["持续"]},
  {"id":"efficient.economical","word":"efficient","pos":"adj.","meaning":"高效的","levels":["4","6"],"cue":"an efficient motor","options":["耐用的","轻便的"],"rank":2998,"phonetic":"i'fiʃәnt","otherGlosses":["有效率的","能干的"]},
  {"id":"elaborate.detailed","word":"elaborate","pos":"adj.","meaning":"精巧的","levels":["4","6"],"cue":"an elaborate display","options":["临时的","粗陋的"],"question":"an elaborate display","rank":4630,"phonetic":"i'læbәreit","otherGlosses":["作详细说明","发挥","变复杂","用心地制作","精心计划的","精细的","详尽的","详细地说明"]},
  {"id":"eliminate.remove","word":"eliminate","pos":"v.","meaning":"消除","levels":["4","6"],"cue":"eliminate errors","options":["标记","追踪"],"rank":1838,"phonetic":"i'limineit","otherGlosses":["剔除","排除","除去"]},
  {"id":"emerge.comeforth","word":"emerge","pos":"v.","meaning":"出现","levels":["4","6"],"cue":"new patterns emerge","options":["重复","消失"],"rank":1300,"phonetic":"i'mә:dʒ","otherGlosses":["形成","显露","浮现"]},
  {"id":"emission.discharge","word":"emission","pos":"n.","meaning":"排放","levels":["6"],"cue":"emission of gases","options":["凝结","压缩"],"rank":2915,"phonetic":"i'miʃәn","otherGlosses":["发射","发行","射出","遗精"]},
  {"id":"emphasize.stress","word":"emphasize","pos":"v.","meaning":"强调","levels":["4","6"],"cue":"emphasize a point","options":["删除","变更"],"rank":1975,"phonetic":"'emfәsaiz","otherGlosses":["加强语气","着重"]},
  {"id":"empirical.observed","word":"empirical","pos":"adj.","meaning":"实证的","levels":["6"],"cue":"empirical evidence","options":["间接的","虚构的"],"rank":5285,"phonetic":"em'pirikәl","otherGlosses":["完全跟据经验的","经验主义的"]},
  {"id":"encounter.meet","word":"encounter","pos":"v.","meaning":"遇到","levels":["4","6"],"cue":"encounter a setback","options":["克服","预防"],"rank":2712,"phonetic":"in'kauntә","otherGlosses":["会战","偶然相遇","相会","相遇","遇见","遭遇","邂逅"]},
  {"id":"enhance.improve","word":"enhance","pos":"v.","meaning":"提升","levels":["4","6"],"cue":"enhance visibility","options":["测量","保持"],"rank":2331,"phonetic":"in'hæns","otherGlosses":["加强","增加","提高"]},
  {"id":"ensure.guarantee","word":"ensure","pos":"v.","meaning":"确保","levels":["4","6"],"cue":"ensure safety","options":["评估","忽视"],"rank":1754,"phonetic":"in'ʃuә","otherGlosses":["保护","保证","担保","确定"]},
  {"id":"equivalent.equal","word":"equivalent","pos":"adj.","meaning":"等值的","levels":["4","6"],"cue":"equivalent sums","options":["可变的","递增的"],"rank":4330,"phonetic":"i'kwivәlәnt","otherGlosses":["同意义的","同等物","相当的","相等物","相等的","等价物","等价的"]},
  {"id":"error.mistake","word":"error","pos":"n.","meaning":"误差","levels":["4","6"],"cue":"measurement error","options":["量程","刻度"],"question":"measurement error","rank":2198,"phonetic":"'erә","otherGlosses":["失误","过失","错误"]},
  {"id":"ethics.principles","word":"ethics","pos":"n.","meaning":"伦理准则","levels":["6"],"cue":"research ethics","options":["研究进度","经费来源"],"rank":3231,"phonetic":"'eθiks","otherGlosses":["伦理学","道德规范"]},
  {"id":"evaluate.judge","word":"evaluate","pos":"v.","meaning":"评价","levels":["4","6"],"cue":"evaluate a proposal","options":["提交","执行"],"rank":2339,"phonetic":"i'væljueit","otherGlosses":["评估","赋值"]},
  {"id":"evident.clear","word":"evident","pos":"adj.","meaning":"明显的","levels":["4","6"],"cue":"an evident difference","options":["细微的","偶然的"],"rank":3466,"phonetic":"'evidәnt","otherGlosses":["显然的"]},
  {"id":"exceed.surpass","word":"exceed","pos":"v.","meaning":"超过","levels":["4","6"],"cue":"exceed the limit","options":["设定","接近"],"rank":3281,"phonetic":"ik'si:d","otherGlosses":["胜过","超越","超过其他"]},
  {"id":"exclude.leaveout","word":"exclude","pos":"v.","meaning":"排除","levels":["4","6"],"cue":"exclude a possibility","options":["证明","探索"],"rank":3470,"phonetic":"iks'klu:d","otherGlosses":["排斥","除外"]},
  {"id":"exhibit.display","word":"exhibit","pos":"v.","meaning":"展出","levels":["4","6"],"cue":"exhibit a prototype","options":["改进","拆解"],"question":"exhibit a prototype","rank":3303,"phonetic":"ig'zibit","otherGlosses":["展现","展览","展览品","开展览会","显现","显示","陈列","陈列品"]},
  {"id":"explicit.clear","word":"explicit","pos":"adj.","meaning":"明确的","levels":["6"],"cue":"explicit instructions","options":["临时的","复杂的"],"rank":4826,"phonetic":"ik'splisit","otherGlosses":["清楚的","直言的","详述的"]},
  {"id":"exploit.use","word":"exploit","pos":"v.","meaning":"利用","levels":["4","6"],"cue":"exploit waste heat","options":["排出","产生"],"question":"exploit waste heat","rank":4374,"phonetic":"'eksplɒit","otherGlosses":["剥削","功绩","勋绩","开发","开拓"]},
  {"id":"external.outside","word":"external","pos":"adj.","meaning":"外部的","levels":["4","6"],"cue":"an external sensor","options":["无线的","备用的"],"rank":2864,"phonetic":"ik'stә:nl","otherGlosses":["外部","外面","客观的","表面的"]},
  {"id":"extract.remove","word":"extract","pos":"v.","meaning":"提取","levels":["6"],"cue":"extract a metal","options":["储存","加热"],"question":"extract a metal","rank":4971,"phonetic":"ik'strækt","otherGlosses":["取出","吸取","摘录","榨出物","榨取","精汁","选段","采掘"]},
  {"id":"feasible.possible","word":"feasible","pos":"adj.","meaning":"可行的","levels":["4","6"],"cue":"a feasible route","options":["繁忙的","笔直的"],"rank":7591,"phonetic":"'fi:zәbl","otherGlosses":["可完成的","可执行的","能实行的","适宜的"]},
  {"id":"fluctuate.vary","word":"fluctuate","pos":"v.","meaning":"波动","levels":["6"],"cue":"prices fluctuate","options":["趋同","冻结"],"rank":12670,"phonetic":"'flʌktʃueit","otherGlosses":["使动摇","使波动","动摇","变动","起伏"]},
  {"id":"forecast.predict","word":"forecast","pos":"v.","meaning":"预测","levels":["4","6"],"cue":"forecast demand","options":["抑制","满足"],"question":"forecast demand","rank":5890,"phonetic":"'fɒ:kɑ:st","otherGlosses":["趋势预测","预想","预报"]},
  {"id":"formulate.devise","word":"formulate","pos":"v.","meaning":"制定","levels":["6"],"cue":"formulate a policy","options":["执行","废除"],"rank":5843,"phonetic":"'fɒ:mjuleit","otherGlosses":["公式化","公式表示","制订","明确叙述","用公式表示"]},
  {"id":"foundation.basis","word":"foundation","pos":"n.","meaning":"基础","levels":["4","6"],"cue":"the foundation of a theory","options":["漏洞","分歧"],"question":"the foundation of a theory","rank":2256,"phonetic":"faun'deiʃәn","otherGlosses":["地基","建立","根据"]},
  {"id":"fraction.portion","word":"fraction","pos":"n.","meaning":"小部分","levels":["4","6"],"cue":"a fraction of the cost","options":["总金额","最低价"],"question":"a fraction of the cost","rank":4719,"phonetic":"'frækʃәn","otherGlosses":["分散","分数","成分","破片","部分"]},
  {"id":"friction.rubbing","word":"friction","pos":"n.","meaning":"摩擦力","levels":["4","6"],"cue":"reduce friction","options":["弹力","重力"],"question":"reduce friction","rank":7336,"phonetic":"'frikʃәn","otherGlosses":["不和","摩擦","摩擦治疗"]},
  {"id":"fundamental.basic","word":"fundamental","pos":"adj.","meaning":"根本的","levels":["4","6"],"cue":"a fundamental principle","options":["次要的","临时的"],"rank":2328,"phonetic":".fʌndә'mentәl","otherGlosses":["原则","原音的","基本原理","基本的","基波","重要的"]},
  {"id":"generate.produce","word":"generate","pos":"v.","meaning":"产生","levels":["4","6"],"cue":"generate electricity","options":["输送","储存"],"rank":1692,"phonetic":"'dʒenәreit","otherGlosses":["发生","导致"]},
  {"id":"gradual.stepwise","word":"gradual","pos":"adj.","meaning":"渐进的","levels":["4","6"],"cue":"a gradual recovery","options":["短暂的","意外的"],"rank":6796,"phonetic":"'grædʒuәl","otherGlosses":["弥撒升阶圣歌","渐增的","逐渐的"]},
  {"id":"grant.bestow","word":"grant","pos":"v.","meaning":"授予","levels":["4","6"],"cue":"grant permission","options":["核实","撤销"],"question":"grant permission","rank":1907,"phonetic":"grænt","otherGlosses":["允许","承认","授与","授予物","授权命令"]},
  {"id":"guarantee.ensure","word":"guarantee","pos":"v.","meaning":"保证","levels":["4","6"],"cue":"guarantee accuracy","options":["提高","核查"],"question":"guarantee accuracy","rank":2774,"phonetic":".gærәn'ti:","otherGlosses":["保证书","抵押品","担保"]},
  {"id":"highlight.spotlight","word":"highlight","pos":"v.","meaning":"突出","levels":["4","6"],"cue":"highlight a finding","options":["质疑","删去"],"question":"highlight a finding","rank":3369,"phonetic":"'hailait","otherGlosses":["以强光照射","使显著","加亮","加亮区","精彩场面"]},
  {"id":"hypothesis.explanation","word":"hypothesis","pos":"n.","meaning":"假说","levels":["6"],"cue":"test a hypothesis","options":["误差","仪器"],"rank":3377,"phonetic":"hai'pɒθәsis","otherGlosses":["假设"]},
  {"id":"identify.recognize","word":"identify","pos":"v.","meaning":"识别","levels":["4","6"],"cue":"identify a signal","options":["增强","传输"],"rank":770,"phonetic":"ai'dentifai","otherGlosses":["一致","使参与","确定","认为…等同于","认同"]},
  {"id":"illustrate.showexample","word":"illustrate","pos":"v.","meaning":"阐明","levels":["4","6"],"cue":"illustrate a principle","options":["设定","质疑"],"question":"illustrate a principle","rank":2348,"phonetic":"'ilәstreit","otherGlosses":["举例说明","作图解"]},
  {"id":"impact.effect","word":"impact","pos":"n.","meaning":"影响","levels":["4","6"],"cue":"environmental impact","options":["成本","法规"],"question":"environmental impact","rank":919,"phonetic":"'impækt","otherGlosses":["冲击","冲突","压紧","对…发生影响","挤入","撞击","效果"]},
  {"id":"implement.execute","word":"implement","pos":"v.","meaning":"实施","levels":["4","6"],"cue":"implement a plan","options":["否决","草拟"],"question":"implement a plan","rank":2285,"phonetic":"'implimәnt","otherGlosses":["使生效","器具","实现","工具","手段","执行"]},
  {"id":"imply.suggest","word":"imply","pos":"v.","meaning":"暗示","levels":["4","6"],"cue":"imply a link","options":["切断","测算"],"rank":2796,"phonetic":"im'plai","otherGlosses":["意味","隐含"]},
  {"id":"incentive.motivator","word":"incentive","pos":"n.","meaning":"激励因素","levels":["6"],"cue":"a financial incentive","options":["技术障碍","潜在损失"],"rank":2726,"phonetic":"in'sentiv","otherGlosses":["动机","激励的"]},
  {"id":"incidence.frequency","word":"incidence","pos":"n.","meaning":"发生率","levels":["6"],"cue":"the incidence of faults","options":["维修费","严重性"],"question":"the incidence of faults","rank":5847,"phonetic":"'insidәns","otherGlosses":["倾角","入射","发生","发生数","影响","负担者"]},
  {"id":"incorporate.include","word":"incorporate","pos":"v.","meaning":"纳入","levels":["6"],"cue":"incorporate feedback","options":["忽略","征集"],"rank":2600,"phonetic":"in'kɒ:pәreit","otherGlosses":["一体化的","体现","使组成公司","合并","合并的","吸收","混合","组成公司","组成公司的"]},
  {"id":"indicate.show","word":"indicate","pos":"v.","meaning":"表明","levels":["4","6"],"cue":"figures indicate growth","options":["阻碍","衡量"],"rank":785,"phonetic":"'indikeit","otherGlosses":["指出","指示","显示","象征"]},
  {"id":"inevitable.unavoidable","word":"inevitable","pos":"adj.","meaning":"难免的","levels":["4","6"],"cue":"an inevitable delay","options":["突然的","短暂的"],"rank":3561,"phonetic":"in'evitәbl","otherGlosses":["不可避免的","必然的","无法规避的"]},
  {"id":"infer.conclude","word":"infer","pos":"v.","meaning":"推断","levels":["4","6"],"cue":"infer a trend","options":["扭转","追随"],"rank":9219,"phonetic":"in'fә:","otherGlosses":["作推论","推论出"]},
  {"id":"infrastructure.systems","word":"infrastructure","pos":"n.","meaning":"基础设施","levels":["6"],"cue":"upgrade infrastructure","options":["运营成本","自然景观"],"rank":3613,"phonetic":"'infrәstrʌktʃә","otherGlosses":["基础结构"]},
  {"id":"initial.first","word":"initial","pos":"adj.","meaning":"最初的","levels":["4","6"],"cue":"an initial reading","options":["准确的","重复的"],"question":"an initial reading","rank":1943,"phonetic":"i'niʃәl","otherGlosses":["字首","字首的","开始的","用姓名的首字母签名","首字母"]},
  {"id":"insight.understanding","word":"insight","pos":"n.","meaning":"洞见","levels":["4","6"],"cue":"an unexpected insight","options":["偏见","巧合"],"rank":2840,"phonetic":"'insait","otherGlosses":["察看","洞察","洞察力","自知力","见识","顿悟"]},
  {"id":"integrate.combine","word":"integrate","pos":"v.","meaning":"整合","levels":["4","6"],"cue":"integrate data","options":["删除","掩饰"],"rank":3431,"phonetic":"'intigreit","otherGlosses":["使完整","使成整体","完全的","完整的","成一体","综合"]},
  {"id":"intense.strong","word":"intense","pos":"adj.","meaning":"强烈的","levels":["4","6"],"cue":"intense competition","options":["公平的","短暂的"],"rank":2295,"phonetic":"in'tens","otherGlosses":["强的","热情的","紧张的","非常的"]},
  {"id":"interpret.explain","word":"interpret","pos":"v.","meaning":"解读","levels":["4","6"],"cue":"interpret a graph","options":["绘制","复制"],"question":"interpret a graph","rank":2755,"phonetic":"in'tә:prit","otherGlosses":["演出","理解","翻译","解释"]},
  {"id":"intervene.stepin","word":"intervene","pos":"v.","meaning":"介入","levels":["6"],"cue":"intervene in a dispute","options":["挑起","旁观"],"rank":5091,"phonetic":".intә'vi:n","otherGlosses":["干涉","插入","调停","进场干预"]},
  {"id":"isolate.separate","word":"isolate","pos":"v.","meaning":"隔离","levels":["4","6"],"cue":"isolate a faulty cell","options":["更换","校准"],"rank":3963,"phonetic":"'aisәleit","otherGlosses":["使孤立","使绝缘","使隔离","隔离种群"]},
  {"id":"justify.givegrounds","word":"justify","pos":"v.","meaning":"说明理由","levels":["4","6"],"cue":"justify a delay","options":["否认延误","估计时长"],"question":"justify a delay","rank":2834,"phonetic":"'dʒʌstifai","otherGlosses":["两端对齐","替…辩护","段落重排","证明","证明合法"]},
  {"id":"magnitude.size","word":"magnitude","pos":"n.","meaning":"程度","levels":["6"],"cue":"the magnitude of a loss","options":["起因","概率"],"question":"the magnitude of a loss","rank":3971,"phonetic":"'mægnitju:d","otherGlosses":["值","大小","巨大","数量","星等","重大","重要"]},
  {"id":"minimize.reduce","word":"minimize","pos":"v.","meaning":"尽量减少","levels":["6"],"cue":"minimize losses","options":["核算","均摊"],"rank":3941,"phonetic":"'minimaiz","otherGlosses":["将…减到最少","最小化"]},
  {"id":"monitor.track","word":"monitor","pos":"v.","meaning":"监测","levels":["4","6"],"cue":"monitor the load","options":["增加","分配"],"question":"monitor the load","rank":2349,"phonetic":"'mɒnitә","otherGlosses":["告诫物","班长","监听","监听员","监督","监督器","监视","监视器","监视程序","级长"]},
  {"id":"negotiate.bargain","word":"negotiate","pos":"v.","meaning":"协商","levels":["6"],"cue":"negotiate a price","options":["支付","标注"],"rank":2541,"phonetic":"ni'gәuʃieit","otherGlosses":["交涉","商议","处理","谈判","谈妥","转让"]},
  {"id":"neutral.unbiased","word":"neutral","pos":"adj.","meaning":"中立的","levels":["4","6"],"cue":"a neutral observer","options":["职业的","沉默的"],"question":"a neutral observer","rank":4223,"phonetic":"'nju:trәl","otherGlosses":["中性的","中立国","中立者","无色的","空档","非彩色"]},
  {"id":"notion.idea","word":"notion","pos":"n.","meaning":"观念","levels":["4","6"],"cue":"challenge a notion","options":["信号","警报"],"rank":1714,"phonetic":"'nәuʃәn","otherGlosses":["别致的小东西","想法","打算","概念"]},
  {"id":"objective.impartial","word":"objective","pos":"adj.","meaning":"客观的","levels":["4","6"],"cue":"an objective review","options":["严格的","简短的"],"question":"an objective review","rank":2406,"phonetic":"әb'dʒektiv","otherGlosses":["如实的","宗旨","实物","宾格","宾格的","无偏见的","目标","目的"]},
  {"id":"obstacle.hindrance","word":"obstacle","pos":"n.","meaning":"障碍","levels":["4","6"],"cue":"overcome an obstacle","options":["指标","激励"],"rank":3569,"phonetic":"'ɒbstәkl","otherGlosses":["妨害物","阻碍"]},
  {"id":"occupy.takeup","word":"occupy","pos":"v.","meaning":"占据","levels":["4","6"],"cue":"occupy most of the space","options":["腾空","压缩"],"question":"occupy most of the space","rank":2710,"phonetic":"'ɒkjupai","otherGlosses":["住进","使从事","使全神贯注","占","占有","占领","担任"]},
  {"id":"omit.leaveout","word":"omit","pos":"v.","meaning":"省略","levels":["4","6"],"cue":"omit unnecessary steps","options":["标注","核对"],"rank":5550,"phonetic":"әu'mit","otherGlosses":["删除","疏忽","遗漏"]},
  {"id":"option.choice","word":"option","pos":"n.","meaning":"选项","levels":["4","6"],"cue":"compare each option","options":["标准","规则"],"rank":1102,"phonetic":"'ɒpʃәn","otherGlosses":["挑选","选择权"]},
  {"id":"overall.general","word":"overall","pos":"adj.","meaning":"总体的","levels":["4","6"],"cue":"the overall cost","options":["额外的","最低的"],"question":"the overall cost","rank":1941,"phonetic":"'әuvәrɒ:l","otherGlosses":["一切在内的","从头到尾","从头至尾的","全体的","全部的","工作服","总的说来","罩衫"]},
  {"id":"participate.join","word":"participate","pos":"v.","meaning":"参与","levels":["4","6"],"cue":"participate in a trial","options":["推迟","监督"],"rank":1482,"phonetic":"pɑ:'tisipeit","otherGlosses":["分享","分担","参加","带有"]},
  {"id":"perceive.notice","word":"perceive","pos":"v.","meaning":"察觉","levels":["4","6"],"cue":"perceive a change","options":["促成","解释"],"rank":2165,"phonetic":"pә'si:v","otherGlosses":["意识到","感觉","理解","认知"]},
  {"id":"persist.continue","word":"persist","pos":"v.","meaning":"持续","levels":["4","6"],"cue":"symptoms persist","options":["转移","恶化"],"question":"symptoms persist","rank":4351,"phonetic":"pә'sist","otherGlosses":["固执","坚持","坚称"]},
  {"id":"perspective.viewpoint","word":"perspective","pos":"n.","meaning":"视角","levels":["4","6"],"cue":"a fresh perspective","options":["记录","证据"],"rank":1412,"phonetic":"pә'spektiv","otherGlosses":["看法","远景","透视","透视图","透视感","透视法","透视法的","透视的"]},
  {"id":"phenomenon.occurrence","word":"phenomenon","pos":"n.","meaning":"现象","levels":["4","6"],"cue":"explain a phenomenon","options":["定律","器材"],"rank":2466,"phonetic":"fi'nɒminәn","otherGlosses":["奇才","奇迹","表现","迹象"]},
  {"id":"precise.exact","word":"precise","pos":"adj.","meaning":"精确的","levels":["4","6"],"cue":"a precise reading","options":["初步的","异常的"],"rank":3826,"phonetic":"pri'sais","otherGlosses":["严谨的","明确的","正确的","精密的"]},
  {"id":"predict.predict","word":"predict","pos":"v.","meaning":"预测","levels":["4","6"],"cue":"predict a shortage","options":["缓解","统计"],"rank":1613,"phonetic":"pri'dikt","otherGlosses":["预报","预知","预言"]},
  {"id":"preliminary.initial","word":"preliminary","pos":"adj.","meaning":"初步的","levels":["4","6"],"cue":"preliminary results","options":["最终的","意外的"],"rank":4404,"phonetic":"pri'liminәri","otherGlosses":["初步做法","初步措施","开始的","预备的","预试","预选赛"]},
  {"id":"preserve.protect","word":"preserve","pos":"v.","meaning":"保护","levels":["4","6"],"cue":"preserve a wetland","options":["开发","测量"],"question":"preserve a wetland","rank":2209,"phonetic":"pri'zә:v","otherGlosses":["保存","保护区","保持","加工成的食品","加工食品","禁猎","禁猎地","维持","腌","防护物"]},
  {"id":"presume.suppose","word":"presume","pos":"v.","meaning":"假定","levels":["6"],"cue":"presume equal loads","options":["证实","要求"],"rank":5740,"phonetic":"pri'zu:m","otherGlosses":["意味着","推测","擅自","擅自行动","相信"]},
  {"id":"previous.earlier","word":"previous","pos":"adj.","meaning":"先前的","levels":["4","6"],"cue":"a previous estimate","options":["独立的","粗略的"],"rank":1276,"phonetic":"'pri:viәs","otherGlosses":["以前的","前述的","前面的","早先的","生前的","过急的"]},
  {"id":"principal.main","word":"principal","pos":"adj.","meaning":"主要的","levels":["4","6"],"cue":"the principal reason","options":["间接的","意外的"],"question":"the principal reason","rank":3124,"phonetic":"'prinsipәl","otherGlosses":["主犯","委托人","最重要的","本金","校长","资本","首要的","首长"]},
  {"id":"prior.earlier","word":"prior","pos":"adj.","meaning":"先前的","levels":["4","6"],"cue":"prior experience","options":["专业的","独特的"],"rank":2856,"phonetic":"'praiә","otherGlosses":["在先的","大隐修院副院长","小隐修院院长","更重要的","较早的"]},
  {"id":"probability.chance","word":"probability","pos":"n.","meaning":"概率","levels":["4","6"],"cue":"estimate the probability","options":["误差","时长"],"rank":5104,"phonetic":".prɒbә'biliti","otherGlosses":["几率","可能性","或然率"]},
  {"id":"procedure.sequence","word":"procedure","pos":"n.","meaning":"操作步骤","levels":["4","6"],"cue":"a safety procedure","options":["预计收益","故障原因"],"rank":1369,"phonetic":"prә'si:dʒә","otherGlosses":["手续","程序","规程","过程"]},
  {"id":"promote.advance","word":"promote","pos":"v.","meaning":"促进","levels":["4","6"],"cue":"promote recovery","options":["衡量","阻碍"],"question":"promote recovery","rank":1328,"phonetic":"prәu'mәut","otherGlosses":["创办","推广","推销","晋升"]},
  {"id":"proportion.share","word":"proportion","pos":"n.","meaning":"比例","levels":["4","6"],"cue":"the proportion of seats sold","options":["单价","总量"],"question":"the proportion of seats sold","rank":3063,"phonetic":"prә'pɒ:ʃәn","otherGlosses":["使均衡","使成比例","均衡","比率","部分","面积"]},
  {"id":"prospect.outlook","word":"prospect","pos":"n.","meaning":"前景","levels":["4","6"],"cue":"a promising prospect","options":["门槛","报酬"],"question":"a promising prospect","rank":2323,"phonetic":"'prɒspekt","otherGlosses":["勘察","勘探","展望","景色","有前途"]},
  {"id":"range.variety","word":"range","pos":"n.","meaning":"范围","levels":["4","6"],"cue":"a wide temperature range","options":["变化率","平均值"],"question":"a wide temperature range","rank":972,"phonetic":"'reindʒ","otherGlosses":["使并列","域","射程","山脉","平行","延伸","归类于","排","排列","放牧","漫游","行","行列","距离","量程"]},
  {"id":"rational.reasonable","word":"rational","pos":"adj.","meaning":"理性的","levels":["4","6"],"cue":"a rational choice","options":["意外的","被动的"],"rank":4481,"phonetic":"'ræʃәnl","otherGlosses":["合理的","有理数"]},
  {"id":"recover.regain","word":"recover","pos":"v.","meaning":"收回","levels":["4","6"],"cue":"recover the cost","options":["分摊","削减"],"question":"recover the cost","rank":2131,"phonetic":"ri'kʌvә","otherGlosses":["复原","恢复","拯救","痊愈","胜诉","重新获得"]},
  {"id":"refine.improve","word":"refine","pos":"v.","meaning":"改进","levels":["4","6"],"cue":"refine a design","options":["否决","抄录"],"question":"refine a design","rank":6600,"phonetic":"ri'fain","otherGlosses":["使优雅","使精炼","净化","精炼","被净化","被精炼"]},
  {"id":"regulate.control","word":"regulate","pos":"v.","meaning":"调节","levels":["4","6"],"cue":"regulate temperature","options":["记录","预测"],"question":"regulate temperature","rank":3384,"phonetic":"'regjuleit","otherGlosses":["控制","校准","管理","调整"]},
  {"id":"reinforce.strengthen","word":"reinforce","pos":"v.","meaning":"加固","levels":["4","6"],"cue":"reinforce a bridge","options":["拆除","封闭"],"question":"reinforce a bridge","rank":3329,"phonetic":".ri:in'fɒ:s","otherGlosses":["加固材料","加强","增援","得到增援","求援","补充"]},
  {"id":"reject.refuse","word":"reject","pos":"v.","meaning":"否决","levels":["4","6"],"cue":"reject a proposal","options":["提交","起草"],"rank":2029,"phonetic":"ri'dʒekt","otherGlosses":["不合格品","丢弃","呕出","抵制","拒绝","次品","被弃之物","被拒之人","驳回"]},
  {"id":"relevant.applicable","word":"relevant","pos":"adj.","meaning":"相关的","levels":["4","6"],"cue":"relevant details","options":["额外的","模糊的"],"rank":2814,"phonetic":"'relivәnt","otherGlosses":["有关的","有关系的","有关联的","相应的","适当的"]},
  {"id":"reluctant.unwilling","word":"reluctant","pos":"adj.","meaning":"不情愿的","levels":["4","6"],"cue":"a reluctant volunteer","options":["疲惫的","好奇的"],"rank":3900,"phonetic":"ri'lʌktәnt","otherGlosses":["不愿的","勉强的","难以处理的"]},
  {"id":"remedy.fix","word":"remedy","pos":"v.","meaning":"补救","levels":["4","6"],"cue":"remedy a defect","options":["发现","掩饰"],"question":"remedy a defect","rank":5111,"phonetic":"'remidi","otherGlosses":["修缮","修补","改善","治疗","治疗法","矫正","药物","赔偿"]},
  {"id":"represent.standfor","word":"represent","pos":"v.","meaning":"代表","levels":["4","6"],"cue":"represent a team","options":["训练","招募"],"question":"represent a team","rank":687,"phonetic":".repri'zent","otherGlosses":["再上演","再赠送","回忆","描绘","提出异议","表现","表示","讲述","象征"]},
  {"id":"resist.withstand","word":"resist","pos":"v.","meaning":"抵抗","levels":["4","6"],"cue":"resist corrosion","options":["引发","检测"],"rank":2470,"phonetic":"ri'zist","otherGlosses":["反抗","抵制","耐得住","防染材料"]},
  {"id":"resolve.settle","word":"resolve","pos":"v.","meaning":"解决","levels":["4","6"],"cue":"resolve a conflict","options":["引发","记录"],"question":"resolve a conflict","rank":2242,"phonetic":"ri'zɒlv","otherGlosses":["使分解","决定","决定之事","决心","分解","坚决","消除","解析"]},
  {"id":"restore.bringback","word":"restore","pos":"v.","meaning":"恢复","levels":["4","6"],"cue":"restore power","options":["输送","消耗"],"rank":2543,"phonetic":"ri'stɒ:","otherGlosses":["DOS外部命令","从备份盘中取回文件","修复","修补","回复","归还","还原"]},
  {"id":"restrict.limit","word":"restrict","pos":"v.","meaning":"限制","levels":["4","6"],"cue":"restrict vehicle access","options":["允许","监测"],"rank":3539,"phonetic":"ri'strikt","otherGlosses":["约束","限定"]},
  {"id":"retain.keep","word":"retain","pos":"v.","meaning":"保留","levels":["4","6"],"cue":"retain a copy","options":["抄录","销毁"],"rank":2724,"phonetic":"ri'tein","otherGlosses":["付定金聘请","保持","保有","留住","留存","记得"]},
  {"id":"reveal.disclose","word":"reveal","pos":"v.","meaning":"揭示","levels":["4","6"],"cue":"reveal a pattern","options":["形成","掩饰"],"rank":927,"phonetic":"ri'vi:l","otherGlosses":["启示","揭露","显示","泄露","窗侧","透露","门侧","露出"]},
  {"id":"revise.modify","word":"revise","pos":"v.","meaning":"修订","levels":["4","6"],"cue":"revise a timetable","options":["执行","浏览"],"question":"revise a timetable","rank":5829,"phonetic":"ri'vaiz","otherGlosses":["修正","改样","校正","校订"]},
  {"id":"reverse.turnaround","word":"reverse","pos":"v.","meaning":"逆转","levels":["4","6"],"cue":"reverse a trend","options":["预测","追随"],"question":"reverse a trend","rank":3497,"phonetic":"ri'vә:s","otherGlosses":["使倒退","使反向","使逆转","使颠倒","倒转","倒退","反向","反向的","反转","反面的","失败","挫折","相反","相反的","背面","颠倒的"]},
  {"id":"rigid.inflexible","word":"rigid","pos":"adj.","meaning":"刚性的","levels":["4","6"],"cue":"a rigid frame","options":["紧凑的","松散的"],"question":"a rigid frame","rank":5469,"phonetic":"'ridʒid","otherGlosses":["严格的","刻板的","坚硬的","精密的"]},
  {"id":"scarce.limited","word":"scarce","pos":"adj.","meaning":"稀缺的","levels":["4","6"],"cue":"scarce materials","options":["耐用的","廉价的"],"rank":6771,"phonetic":"skɑ:s","otherGlosses":["稀罕的","缺乏的","难得的"]},
  {"id":"secure.obtain","word":"secure","pos":"v.","meaning":"获得","levels":["4","6"],"cue":"secure funding","options":["返还","挪用"],"question":"secure funding","rank":2489,"phonetic":"si'kjuә","otherGlosses":["使安全","保证","保险的","停止操作","可靠的","固定","安全的","安心的","招致","掩护","无虑的","船抛锚"]},
  {"id":"seek.search","word":"seek","pos":"v.","meaning":"寻求","levels":["4","6"],"cue":"seek advice","options":["拒绝","提供"],"rank":668,"phonetic":"si:k","otherGlosses":["寻找","探索","搜索","查找","请求","追求"]},
  {"id":"sequence.order","word":"sequence","pos":"n.","meaning":"顺序","levels":["4","6"],"cue":"the sequence of steps","options":["次数","间距"],"rank":3143,"phonetic":"'si:kwәns","otherGlosses":["序列","按顺序排好","续发事件","连续"]},
  {"id":"significant.notable","word":"significant","pos":"adj.","meaning":"显著的","levels":["4","6"],"cue":"a significant increase","options":["缓慢的","暂时的"],"rank":719,"phonetic":"sig'nifikәnt","otherGlosses":["值得注意的","暗示的","有含义的","有效的","重要的"]},
  {"id":"simulate.model","word":"simulate","pos":"v.","meaning":"模拟","levels":["6"],"cue":"simulate traffic","options":["疏导","记录"],"rank":7892,"phonetic":"'simjuleit","otherGlosses":["伪装的","假装","假装的","冒充","模仿","模拟的"]},
  {"id":"simultaneous.sameinstant","word":"simultaneous","pos":"adj.","meaning":"同时的","levels":["6"],"cue":"simultaneous arrivals","options":["意外的","频繁的"],"rank":8695,"phonetic":".simәl'teinjәs","otherGlosses":["同时发生的"]},
  {"id":"sole.only","word":"sole","pos":"adj.","meaning":"唯一的","levels":["4","6"],"cue":"the sole exit","options":["临时的","宽敞的"],"question":"the sole exit","rank":4535,"phonetic":"sәul","otherGlosses":["上鞋底","仅有的","单独的","底部","独身的","脚掌","触底","鞋底"]},
  {"id":"source.origin","word":"source","pos":"n.","meaning":"来源","levels":["4","6"],"cue":"the source of funding","options":["总额","用途"],"question":"the source of funding","rank":597,"phonetic":"sɒ:s","otherGlosses":["原始资料","根源","水源","源","源程序"]},
  {"id":"specific.particular","word":"specific","pos":"adj.","meaning":"特定的","levels":["4","6"],"cue":"a specific site","options":["偏远的","开阔的"],"rank":979,"phonetic":"spi'sifik","otherGlosses":["具体地","具有特效的","明确的","特定地","特性","特效药","特殊的"]},
  {"id":"stable.steady","word":"stable","pos":"adj.","meaning":"稳定的","levels":["4","6"],"cue":"a stable voltage","options":["极高的","瞬时的"],"rank":2903,"phonetic":"'steibl","otherGlosses":["坚固的","坚定的","安定的","牛棚","被关在马厩","赶入马房","马房"]},
  {"id":"strategy.plan","word":"strategy","pos":"n.","meaning":"策略","levels":["4","6"],"cue":"a pricing strategy","options":["误差","惯例"],"rank":844,"phonetic":"'strætidʒi","otherGlosses":["战略"]},
  {"id":"stress.emphasize","word":"stress","pos":"v.","meaning":"强调","levels":["4","6"],"cue":"stress the main point","options":["忽略","推翻"],"question":"stress the main point","rank":1731,"phonetic":"stres","otherGlosses":["加压力于","压力","应力","着重","紧迫","重点","重读","重音"]},
  {"id":"submit.handin","word":"submit","pos":"v.","meaning":"提交","levels":["4","6"],"cue":"submit a report","options":["驳回","引用"],"question":"submit a report","rank":3184,"phonetic":"sәb'mit","otherGlosses":["使受到","使服从","委托","屈服","服从","认为"]},
  {"id":"subsequent.later","word":"subsequent","pos":"adj.","meaning":"随后的","levels":["4","6"],"cue":"subsequent events","options":["先前的","相同的"],"rank":3267,"phonetic":"'sʌbsikwәnt","otherGlosses":["后来的","接下去的"]},
  {"id":"subsidy.aid","word":"subsidy","pos":"n.","meaning":"补贴","levels":["4","6"],"cue":"a travel subsidy","options":["罚款","利息"],"rank":4252,"phonetic":"'sʌbsidi","otherGlosses":["津贴","补助金"]},
  {"id":"substantial.large","word":"substantial","pos":"adj.","meaning":"大量的","levels":["4","6"],"cue":"substantial savings","options":["稳定的","意外的"],"rank":2544,"phonetic":"sәb'stænʃәl","otherGlosses":["实质上的","有内容的","有实际价值的东西","物质的","结实的","重要材料"]},
  {"id":"substitute.replace","word":"substitute","pos":"v.","meaning":"替代","levels":["4","6"],"cue":"substitute oil for butter","options":["过滤","补充"],"question":"substitute oil for butter","rank":5613,"phonetic":"'sʌbstitju:t","otherGlosses":["代替","代替物","代替的","代替者","代理","代理人","代用","代用品","代用品的","代用的","取代","置换"]},
  {"id":"sufficient.enough","word":"sufficient","pos":"adj.","meaning":"充足的","levels":["4","6"],"cue":"sufficient evidence","options":["间接的","具体的"],"rank":3099,"phonetic":"sә'fiʃәnt","otherGlosses":["充分的","足够的"]},
  {"id":"summarize.condense","word":"summarize","pos":"v.","meaning":"概述","levels":["4","6"],"cue":"summarize the results","options":["核验","公布"],"rank":5532,"phonetic":"'sʌmәraiz","otherGlosses":["总结"]},
  {"id":"sustain.support","word":"sustain","pos":"v.","meaning":"维持","levels":["4","6"],"cue":"sustain growth","options":["预测","削弱"],"question":"sustain growth","rank":2986,"phonetic":"sә'stein","otherGlosses":["供养","准许","忍受","承受","持续","支持","继续","蒙受","证实"]},
  {"id":"symbol.sign","word":"symbol","pos":"n.","meaning":"符号","levels":["4","6"],"cue":"a circuit symbol","options":["零件","工具"],"rank":2340,"phonetic":"'simbl","otherGlosses":["代号","信条","码元","象征"]},
  {"id":"technical.specialist","word":"technical","pos":"adj.","meaning":"技术性的","levels":["4","6"],"cue":"a technical question","options":["临时的","主观的"],"rank":2064,"phonetic":"'teknikl","otherGlosses":["专门的","严格根据法律的","工业的","技巧","技术上的"]},
  {"id":"tendency.inclination","word":"tendency","pos":"n.","meaning":"趋势","levels":["4","6"],"cue":"a tendency to rise","options":["上限","成因"],"rank":3040,"phonetic":"'tendәnsi","otherGlosses":["倾向","趋向"]},
  {"id":"terminal.endpoint","word":"terminal","pos":"n.","meaning":"终点站","levels":["4","6"],"cue":"the bus terminal","options":["停车费","售票窗"],"question":"the bus terminal","rank":5777,"phonetic":"'tә:minәl","otherGlosses":["定期的","晚期的","末端","末端的","极限","终点","终点的","终端","终端机","终端设备","结尾的","致死的"]},
  {"id":"theory.explanation","word":"theory","pos":"n.","meaning":"理论","levels":["4","6"],"cue":"test a theory","options":["量表","原料"],"rank":918,"phonetic":"'θiәri","otherGlosses":["原理","学说","意见","推测"]},
  {"id":"threshold.cutoff","word":"threshold","pos":"n.","meaning":"阈值","levels":["6"],"cue":"a detection threshold","options":["均值","总量"],"question":"a detection threshold","rank":4724,"phonetic":"'θreʃәuld","otherGlosses":["入口","开端","门槛","阈"]},
  {"id":"trace.track","word":"trace","pos":"v.","meaning":"追查","levels":["4","6"],"cue":"trace the source","options":["掩盖","修复"],"question":"trace the source","rank":3020,"phonetic":"treis","otherGlosses":["回溯","微量","描绘","沿路走","痕迹","缰绳","踪迹","迹线","追溯","追踪"]},
  {"id":"tradition.custom","word":"tradition","pos":"n.","meaning":"传统","levels":["4","6"],"cue":"a local tradition","options":["规章","趋势"],"rank":1243,"phonetic":"trә'diʃәn","otherGlosses":["交付","传说","惯例","移交"]},
  {"id":"transform.change","word":"transform","pos":"v.","meaning":"转变","levels":["4","6"],"cue":"transform an old depot","options":["关闭","修缮"],"rank":2185,"phonetic":"træns'fɒ:m","otherGlosses":["使…变形","使转换","变换","改变","改造","转化"]},
  {"id":"transition.changeover","word":"transition","pos":"n.","meaning":"过渡","levels":["6"],"cue":"a smooth transition","options":["终点","冲突"],"rank":2212,"phonetic":"træn'ziʃәn","otherGlosses":["临时转调","变迁","跃迁","转变","转换","过渡时期"]},
  {"id":"transmit.send","word":"transmit","pos":"v.","meaning":"传输","levels":["4","6"],"cue":"transmit a signal","options":["削弱","截断"],"rank":4836,"phonetic":"træns'mit","otherGlosses":["传播","传染","传达","传送","发射","发射信号","留传下来","遗传"]},
  {"id":"trend.direction","word":"trend","pos":"n.","meaning":"趋势","levels":["4","6"],"cue":"a downward trend","options":["上限","平均值"],"rank":1697,"phonetic":"trend","otherGlosses":["倾向","走向","转向"]},
  {"id":"trigger.initiate","word":"trigger","pos":"v.","meaning":"引发","levels":["6"],"cue":"trigger an alarm","options":["关闭","检查"],"question":"trigger an alarm","rank":3666,"phonetic":"'trigә","otherGlosses":["切换开关","发射","引起","扳机","松开扳柄","触发","触发器"]},
  {"id":"ultimate.final","word":"ultimate","pos":"adj.","meaning":"最终的","levels":["4","6"],"cue":"the ultimate goal","options":["眼前的","次要的"],"rank":2601,"phonetic":"'ʌltimit","otherGlosses":["基本原则","最后的","最大的","最远的","极限的","根本","根本的","终极","终极的","顶点"]},
  {"id":"undergo.experience","word":"undergo","pos":"v.","meaning":"经受","levels":["4","6"],"cue":"undergo repairs","options":["提出","推迟"],"rank":3141,"phonetic":".ʌndә'gәu","otherGlosses":["忍受","经历","遭受"]},
  {"id":"underlying.basic","word":"underlying","pos":"adj.","meaning":"深层的","levels":["6"],"cue":"an underlying cause","options":["表面的","偶然的"],"rank":4265,"phonetic":".ʌndә'laiiŋ","otherGlosses":["优先的","在下面的","基础的","放在下面的"]},
  {"id":"unique.oneofakind","word":"unique","pos":"adj.","meaning":"独特的","levels":["4","6"],"cue":"a unique design","options":["不变的","普通的"],"rank":1726,"phonetic":"ju:'ni:k","otherGlosses":["独一无二的","稀罕的"]},
  {"id":"update.revise","word":"update","pos":"v.","meaning":"更新","levels":["6"],"cue":"update the map","options":["折叠","抄录"],"question":"update the map","rank":4803,"phonetic":"ʌp'deit","otherGlosses":["使现代化"]},
  {"id":"urban.city","word":"urban","pos":"adj.","meaning":"城市的","levels":["4","6"],"cue":"urban transport","options":["乡村的","沿海的"],"rank":1583,"phonetic":"'ә:bәn","otherGlosses":["习惯于都市的","住在都市的","市区的","都市的"]},
  {"id":"urgent.pressing","word":"urgent","pos":"adj.","meaning":"紧迫的","levels":["4","6"],"cue":"an urgent repair","options":["昂贵的","常规的"],"rank":5330,"phonetic":"'ә:dʒәnt","otherGlosses":["催逼的","急迫的","紧急的"]},
  {"id":"valid.sound","word":"valid","pos":"adj.","meaning":"有效的","levels":["4","6"],"cue":"a valid ticket","options":["昂贵的","纸质的"],"question":"a valid ticket","rank":4703,"phonetic":"'vælid","otherGlosses":["有法律效力的","有确实根据的","正当的","正确的"]},
  {"id":"variable.changeable","word":"variable","pos":"adj.","meaning":"可变的","levels":["4","6"],"cue":"a variable load","options":["最大的","额外的"],"question":"a variable load","rank":1862,"phonetic":"'vєәriәbl","otherGlosses":["不定的","变数","变量","变量的","可变物","易变的","易变的事物"]},
  {"id":"variation.difference","word":"variation","pos":"n.","meaning":"差异","levels":["4","6"],"cue":"regional variation","options":["平均值","临界点"],"rank":2927,"phonetic":".vєәri'eiʃәn","otherGlosses":["变化","变奏","变度","变异","变易","变更","变种"]},
  {"id":"vary.differ","word":"vary","pos":"v.","meaning":"不同","levels":["4","6"],"cue":"results vary by site","options":["消失","趋同"],"rank":2371,"phonetic":"'vєәri","otherGlosses":["使多样化","变化","改变","有不同","违反"]},
  {"id":"vehicle.transport","word":"vehicle","pos":"n.","meaning":"车辆","levels":["4","6"],"cue":"an electric vehicle","options":["轨道","桥梁"],"rank":1293,"phonetic":"'vi:ikl","otherGlosses":["交通工具","传播媒介","漆料","载体","运载体"]},
  {"id":"verify.check","word":"verify","pos":"v.","meaning":"核实","levels":["4","6"],"cue":"verify the reading","options":["估计","改动"],"rank":5634,"phonetic":"'verifai","otherGlosses":["DOS内部命令","查证","校验","检验","证实","证明"]},
  {"id":"versatile.adaptable","word":"versatile","pos":"adj.","meaning":"多用途的","levels":["6"],"cue":"a versatile tool","options":["牢固的","轻便的"],"rank":8734,"phonetic":"'vә:sәtail","otherGlosses":["万向的","万用的","多才多艺的"]},
  {"id":"visible.seen","word":"visible","pos":"adj.","meaning":"可见的","levels":["4","6"],"cue":"a visible crack","options":["细小的","危险的"],"rank":2304,"phonetic":"'vizәbl","otherGlosses":["可见物","明显的","显然的","看得见的"]},
  {"id":"vital.essential","word":"vital","pos":"adj.","meaning":"关键的","levels":["4","6"],"cue":"a vital signal","options":["微弱的","重复的"],"rank":2916,"phonetic":"'vaitl","otherGlosses":["充满活力的","生命的","生死攸关的","生活上必需的","生活的","紧要的","致命的","重要的"]},
  {"id":"volume.space","word":"volume","pos":"n.","meaning":"体积","levels":["4","6"],"cue":"the volume of the tank","options":["质量","厚度"],"question":"the volume of the tank","rank":1917,"phonetic":"'vɒljum","otherGlosses":["份量","册","卷","大量","大量的","容量","成团卷起","把…收集成卷","许多","音量"]},
  {"id":"voluntary.bychoice","word":"voluntary","pos":"adj.","meaning":"自愿的","levels":["4","6"],"cue":"voluntary work","options":["有薪的","灵活的"],"rank":4701,"phonetic":"'vɒlәntәri","otherGlosses":["志愿的","志愿者","故意的","自动的","自发的","自愿行动","自由调"]},
  {"id":"vulnerable.atrisk","word":"vulnerable","pos":"adj.","meaning":"易受损的","levels":["6"],"cue":"vulnerable equipment","options":["便携式的","高精度的"],"question":"vulnerable equipment","rank":2955,"phonetic":"'vʌlnәrәbl","otherGlosses":["成局的","易受伤害的","易受影响的","易损的","有弱点的","脆弱的"]},
  {"id":"widespread.extensive","word":"widespread","pos":"adj.","meaning":"广泛的","levels":["4","6"],"cue":"widespread support","options":["持续的","自发的"],"rank":3282,"phonetic":"'waidspred","otherGlosses":["充分伸展的","广布的","普及的","流传广的"]},
  {"id":"withdraw.takeout","word":"withdraw","pos":"v.","meaning":"提取","levels":["4","6"],"cue":"withdraw cash","options":["存入","兑换"],"question":"withdraw cash","rank":2786,"phonetic":"wið'drɒ:","otherGlosses":["使撤退","取回","拉开","撤回","撤消","撤退","离开","移开"]}
];
const TABLE = `abandon	3	2182	v.	放弃	订阅	弯腰				ә'bændәn	使屈从|抛弃|放任|放纵|无拘束|沉溺|狂热|遗弃
abbreviation	2	20008	n.	缩写词	小提琴	截面图				ә.bri:vi'eiʃәn	缩写|缩短|节略
abide	2	8457	v.	停留	褪色	遮挡				ә'baid	居留|屈从于|忍受|经受|继续下去|遵守
ability	1	783	n.	能力	座垫	课表				ә'biliti	才干|才能
abnormal	3	8241	adj.	反常的	生锈的	遮光的				æb'nɒ:mәl	不规则的|变态的|畸形的|畸形的人
aboard	1	4984	adv.	在船上	横向地	分别地				ә'bɒ:d	在…之上|在火车上|在飞机上
abolish	2	7490	v.	废止	凝结	卸货				ә'bɒliʃ	取消|废除|消灭|裁撤|革除
abrupt	2	8703	adj.	突然的	结实的	斜向的				ә'brʌpt	不连贯的|唐突的|陡峭的
absence	3	2524	n.	缺席	贝壳	灯泡				'æbsәns	失神|没有|缺乏
absent	3	5516	adj.	缺席的	含盐的	微凉的				'æbsәnt	不在的|使缺席|漫不经心的|缺乏的
absolute	3	3165	adj.	绝对的	寒冷的	褶皱的				'æbsәlu:t	专制的|完全的|独立的|绝对事物
absolutely	1	1149	adv.	完全地	偶然地	分别地				'æbsәlu:tli	确确实实地|绝对地
absorb	3	3120	v.	吸收	翻译	旋转				әb'sɒ:b	买进|使全神贯注|同化|忍受|承受|承担|理解
absorption	2	8596	n.	吸收	书签	草稿				әb'sɒ:pʃәn	专心|全神贯注|吸收作用
absurd	2	5901	adj.	荒谬的	加厚的	微凉的				әb'sә:d	不合理的|可笑的|荒诞
abundance	2	5425	n.	丰富	河床	窗框				ә'bʌndәns	充裕|充足|大量
abuse	3	1540	n.	滥用	毛毯	河床				ә'bju:s.ә'bju:z	恶习|虐待|辱骂
academic	3	1465	adj.	学术的	沉重的	褶皱的				.ækә'demik	不切实际的|大学教师|大学生|学会会员|学者|学院的
academy	3	4895	n.	学院	岩浆	玻璃				ә'kædәmi	学会|院校
acceleration	1	8018	n.	加速	鞋跟	帆布				әk.selә'reiʃәn	促进|加速度
accent	1	4140	n.	重音	卷轴	年鉴				'æksәnt	加重音号于|口音|强调|注重点|特点|重读
accept	1	766	v.	接受	溶解	退还				әk'sept	同意|容忍|承兑|承担|承认|接纳|相信|赞成|采纳
acceptable	1	3415	adj.	可接受的	折叠式的	可溶解的				әk'septәbl	可忍受的|合意的
acceptance	3	3443	n.	接受	小船	石灰				әk'septәns	同意|容忍|承兑|承认|接纳|相信|认付|赞同|验收
access	3	1113	n.	使用权	截面图	洗衣机	access to the lab			'ækses	使用|入口|发作|存取|接近|访问|进入|通路
accessary	2		adj.	附属的	透明的	昂贵的				әk'sesәri	从犯|从犯的|同谋|附件|附带的
accessory	3	6429	n.	附件	讲义	电源				әk'sesәri	从犯|副的|同谋|同谋的|帮凶的|补充的|附加物|附属的|零件|非主要的
accident	1	1707	n.	事故	索道	鞋带				'æksidәnt	意外事件|意外事故|机遇|次要方面
accidental	3	7485	adj.	意外的	平滑的	寒冷的				.æksi'dentl	临时记号|偶然的|次要方面|附属的|非主要的
accommodation	3	5369	n.	膳宿	车灯	夕阳				ә.kɒmә'deiʃәn	调和|调节|贷款|适应|适应性调节|预订铺位
accompany	3	2438	v.	陪伴	绕行	削弱				ә'kʌmpәni	为…伴奏|伴唱|伴奏|伴随|补充
accomplish	1	2345	v.	完成	填满	订阅				ә'kʌmpliʃ	使完美|实现|达到
accomplishment	2	4308	n.	成就	工资	课表				ә'kʌmpliʃmәnt	完成
accord	3	6075	v.	符合	染红	拆开	accord with the facts			ә'kɒ:d	一致|使一致|协定|相符合|给与|调和
accordance	3	8086	n.	一致	硬币	车票				ә'kɒ:dәns	和谐
accordingly	3	5589	adv.	相应地	快速地	横向地				ә'kɒ:diŋli	于是|因此
account	1	1071	n.	账户	玫瑰	插座	a bank account			ә'kaunt	估价|利润|占|导致|帐号|帐户|帐目|报偿|报告|报帐|杀死|理由|算账|解释|认为
accuracy	3	4076	n.	精确	硬币	铅笔				'ækjurәsi	准确度|正确
accurate	3	2728	adj.	正确的	灰白的	斜向的				'ækjurәt	准确的|精确的
accuse	3	2024	v.	指责	伸展	计数				ә'kju:z	归咎于|控告
accustom	3	7584	v.	使习惯于	涂抹颜料	剪断绳索				ә'kʌstәm
accustomed	3	8524	adj.	惯常的	干燥的	脆弱的				ә'kʌstәmd	习惯了的
ache	1	7717	n.	疼痛	课表	食堂				eik	哀怜|渴望|痛
achievement	3	2021	n.	完成	年鉴	灯泡				ә'tʃi:vmәnt	功业|成就
acid	3	3238	n.	酸	小船	帆布				'æsid	尖刻|尖刻的|敏锐的|迷幻药|酸性的|酸的|酸类物质
acquaint	2	9630	v.	使认识	做记录	打瞌睡				ә'kweint	介绍
acquaintance	3	6274	n.	认识	车灯	岩浆				ә'kweintәns	相识者
acquire	3	2063	v.	获得	翻译	旋转				ә'kwaiә	学到|目标锁定
acquisition	3	3856	n.	获得	车灯	绿茶				.ækwi'ziʃәn	取得|招揽|收购|获得物
acquisitive	2	28517	adj.	渴望获得的	折叠式的	可溶解的				ә'kwizitiv	取得的|获得的|贪婪的|贪得无厌的
acre	1	3286	n.	英亩	书签	沙漏				'eikә
act	1	837	v.	行动	盘起	点燃	act quickly			ækt	假装|先进计算机工艺|先进通信技术|幕|扮演|担当|法案|自动代码翻译技术|行为|表演|表现|装作|见效
action	3	502	n.	行动	鞋跟	浓雾				'ækʃәn	作用|动作|对…起诉|战斗|方式|活动|行为|诉讼
active	1	1444	adj.	活跃的	发霉的	平滑的				'æktiv	主动的|主动语态|有效的|活性的|现役的|现行的|积极分子|积极的|起作用的
activity	1	537	n.	活动	书架	课表				æk'tiviti	活力|活跃|行动
actor	1	1497	n.	男演员	指南针	截面图				'æktә	作用物|反应物|行动者
actress	1	3236	n.	女演员	指南针	收音机				'æktris
actual	1	1739	adj.	真实的	昂贵的	斜向的				'æktʃuәl	实际死亡率|实际的|现行的
actually	3	396	adv.	实际上	仓促地	意外地				'æktʃuәli	事实上|如今|现在|竟然
acute	3	5255	adj.	尖锐的	密封的	结实的				ә'kju:t	严重的|急性的|敏锐的|激烈的
ad	1	1748	n.	广告	月票	温度				æd	地址|模拟数字
add	1	340	v.	添加	抛掷	凝结	add some salt			æd	做加法|加法|增加|增添|积累而成|计算…总和|附带说明
addict	2	6091	v.	使沉溺	做记录	打瞌睡				ә'dikt	上瘾者|使上瘾|入迷的人
addition	3	2048	n.	加法	青苔	课表				ә'diʃәn	增加的人
additional	3	1319	adj.	附加的	昂贵的	浑浊的				ә'diʃәnәl	加添的|另外的|额外的
adhere	3	6516	v.	依附	扭动	眨眼				әd'hiә	使粘附|坚持|拥护|粘着|追随
adjective	1	10317	n.	形容词	截面图	马蹄铁				'ædʒiktiv	从属的|形容词的
adjoin	2	17562	v.	邻接	旋转	缩短				ә'dʒɒin	毗连
adjust	3	2300	v.	调整	擦干	着陆				ә'dʒʌst	使适应于|校准|相互熟悉而适应|被调节|适应于
adjustable	2	10047	adj.	可调节的	不均匀的	可溶解的				ә'dʒʌstәbl	可调整的
administration	3	635	n.	行政管理	移动硬盘	跨海大桥				әd.mini'streiʃәn	政府机关|管理|给药|行政
admiration	2	6964	n.	赞赏	硬币	食堂				.ædmә'reiʃәn	引人赞赏的对象|钦佩
admire	1	3277	v.	赞美	盘起	扭动				әd'maiә	惊奇|爱慕|称赞|钦佩
admission	3	3031	n.	准许进入	移动硬盘	跨海大桥				әd'miʃәn	入场费|入股|加入|录用|承认
adolescent	2	3386	adj.	青春期的	半透明的	带磁性的				.ædәu'lesәnt	青少年|青少年的
adoption	2	3674	n.	采用	河床	树叶				ә'dɒpʃәn	收养|采纳
adore	2	7705	v.	崇拜	撕破	卸货				ә'dɒ:	喜爱|爱慕
adult	1	969	n.	成人	问号	车灯				'ædʌlt	成年的|成熟的|成虫
advance	3	2296	n.	前进	螺帽	沙漏				әd'vɑ:ns	上涨|使前进|使提前|促进|前面的|提出|提高|行过的路程|进展|预付|预先的
advanced	1	2797	adj.	在前的	灰白的	结实的				әd'vɑ:nst	先进的|垫付的|年老的|预付的|预支的|高级的
advantage	1	1301	n.	优点	鞋跟	灯笼				әd'vɑ:ntidʒ	优势|便利|好处|有助于
advantageous	2	14081	adj.	有利的	昂贵的	透明的				.ædvәn'teidʒәs	有益的
adventure	1	2862	n.	冒险	玫瑰	书架				әd'ventʃә	冒险经历
adverb	1	26238	n.	副词	硬币	闪电				'ædvә:b
adverse	2	6307	adj.	不利的	油腻的	寒冷的				'ædvә:s	敌对的|相反的|逆的
advertise	3	5124	v.	做广告	打瞌睡	做记录				'ædvәtaiz	公布|通知
advertisement	1	5957	n.	广告	皮革	车灯				.ædvә'taizmәnt	公告|启事|告示|广告宣传
advice	3	1641	n.	忠告	岩浆	灯笼				әd'vais	劝告|建议|意见|报道|通知|通知书
advisable	3	18573	adj.	适当的	昂贵的	斜向的				әd'vaizәbl	明智的
advise	3	2552	v.	劝告	遮挡	缝补				әd'vaiz	商量|建议|提意见|给…出主意|通知
aerial	2	7339	adj.	空中的	脆弱的	遮光的				'єәriәl	天线|空想的|空气的|航空的
aerospace	2	8798	n.	航天空间	移动硬盘	售票窗口				'єәrәuspeis	航天技术
aesthetic	2	4296	adj.	美学的	灰白的	陡峭的				i:s'θetik	审美的|有美感的
affair	3	1364	n.	事件	年鉴	浓雾				ә'fєә	事务|恋爱事件
affect	3	963	v.	影响	填满	减速				ә'fekt	倾向于|假装|感动|模仿|爱好|自觉感情
affection	3	5137	n.	影响	卷轴	铅笔				ә'fekʃәn	倾向|喜爱|情感|感情|疾患|病|病变
affective	2	8614	adj.	情感的	矮小的	热闹的				ә'fektiv	感情的|表达感情的
affiliate	2	6929	v.	使紧密联系	剪断绳索	涂抹颜料				ә'filieit	使附属|参加|发生联系|接纳|收养
affirm	2	5714	v.	断言	染红	着陆				ә'fә:m	确认
afflict	2	9633	v.	使苦恼	做记录	打瞌睡				ә'flikt	折磨
affluence	2	14739	n.	富裕	肩膀	水闸				'æfluәns	丰富|流入|流注
affluent	1	7167	adj.	丰富的	狭窄的	弯曲的				'æfluәnt	富人|富裕的|支流
Africa	1	1250	n.	非洲	贝壳	树叶				'æfrikә
African	1	1203	n.	非洲人	截面图	调色板				'æfrikәn	非洲人的|非洲的
afterward	3	4195	adv.	然后	格外	向前				'ɑ:ftәwәd	后来
against	1	180	prep.	反对	经过	源自	vote against the plan			ә'geinst	倚靠|对着
agency	1	694	n.	机构	书架	玻璃	a news agency			'eidʒәnsi	中介|代理机构|办事处|经销商
agent	1	1020	n.	代理人	温度计	收音机				'eidʒәnt	代理商|代理程序|动原|媒介|政府代表
aggravate	2	9820	v.	使恶化	做记录	打瞌睡				'ægrәveit	使更严重|加重
aggression	2	4521	n.	侵犯	食堂	讲义				ә'greʃәn	侵略|攻击
aggressive	3	2514	adj.	侵略的	生锈的	昂贵的				ә'gresiv	挑畔的|爱挑衅的|行为过火的|进取的
agitation	2	12905	n.	激动	列车	贝壳				.ædʒi'teiʃәn	搅动|搅拌|搅拌作用|摇动|焦虑|煽动
agony	3	7577	n.	极大的痛苦	跨海大桥	冷却装置				'ægәni	剧痛|挣扎|濒死苦闷
agreeable	2	13667	adj.	令人愉快的	半透明的	不均匀的				ә'griәbl	佳适的|同意的
agriculture	3	4165	n.	农业	草原	船票				'ægrikʌltʃә	农学
aid	3	1640	n.	援助	玻璃	螺帽				eid	助手|外援|帮助|有助于|自动内部诊断
aim	3	1931	n.	目标	渔网	温度				eim	先进接口模块|击中目标的能力|医学人工智能|医学文摘索引|存取隔离机构|对准目标|应用接口模块|异步接口模块|打算|相联索引法|瞄准|自动化信息管理|自动化库存管理|自动化综合制造|致力|高级信息管理程序
aircraft	1	2803	n.	航空器	收音机	垃圾桶				'єәkræft	飞机
airline	1	2128	n.	航线	浓雾	讲义				'єәlain	航空公司|航线的设备
airplane	3	3519	n.	飞机	电源	铅笔		aeroplane		'єәplein
alarm	1	3693	n.	惊恐	皮革	工资				ә'lɑ:m	使惊恐|报警信号|警告|警报|警钟
alas	2	8520	interj.	唉	哦	呀				ә'læs
album	2	2215	n.	粘贴簿	调色板	截面图				'ælbәm	唱片套|白色物
alcohol	1	2191	n.	酒精	车灯	沙漏				'ælkәhɒl	乙醇|酒|醇
alert	3	5318	adj.	警觉的	生锈的	潮湿的				ә'lә:t	使意识到|使警觉|灵敏的|留心的|警报|通知
algebra	3	12790	n.	代数学	小提琴	垃圾桶				'ældʒibrә
alien	2	3977	n.	外国人	马蹄铁	指南针				'eiljәn	外侨|外国的|相异的
alignment	2	7898	n.	队列	样本	木椅				ә'lainmәnt	对准|对齐|校准|校正|结盟
alike	3	4389	adj.	相似的	酸甜的	矮小的				ә'laik	一样|以同样的方式|同样的
alive	3	1532	adj.	活着的	直线的	发霉的				ә'laiv	敏感的|活泼的|热闹的
allegation	2	3516	n.	断言	肩膀	车票				.æli'geiʃәn	主张|事实陈述|声明|申辩
allege	2	5319	v.	宣称	猜测	加热				ә'ledʒ	主张|指称|指证|提出|断言
allegiance	2	7232	n.	忠贞	插座	餐桌				ә'li:dʒәns	效忠
alliance	2	3376	n.	联盟	贝壳	索道				ә'laiәns	同盟|联合|联姻
allied	2	5905	adj.	联盟的	生锈的	发霉的				ә'laid	联姻的|联系起来的
allow	1	339	v.	允许	分装	凝结				ә'lau	允许命令|同意给予|容许|承认|猜想
allowance	2	7677	n.	津贴	鼓槌	列车				ә'lauәns	允许|定量供应|折扣|限额|零用钱
alloy	3	11808	n.	合金	灯泡	小船				'ælɒi. ә'lɒi	减低成色|合铸|将…铸成合金
ally	2	2408	n.	同盟者	截面图	洗衣机				'ælai. ә'lai	使有关系|使联合|使联盟|助手|同盟国|结盟
alone	1	1097	adv.	独自	悄声	迟早	travel alone			ә'lәun	单独的|孤独的|独自地|独自的
alongside	2	4203	adv.	在旁边	悄悄地	分别地				ә'lɒŋ'said	与…在一起|在…旁边|靠拢着
aloud	1	5694	adv.	出声地	悄悄地	分别地				ә'laud	大声地
alphabet	3	9190	n.	字母	小船	肩膀				'ælfәbit	字母表
alteration	2	9007	n.	变更	河床	电源				.ɒ:ltә'reiʃәn	改动
alternate	2	7396	adj.	交替的	遮光的	生锈的				'ɒ:ltәnәt	交替|轮流|轮流的|间隔的
although	1	378	conj.	虽然	一旦	只要				ɒ:l'ðou	尽管
altitude	3	6370	n.	高度	索道	窗框				'æltitju:d	海拔|高处
altogether	1	3801	adv.	完全地	分别地	意外地				.ɒ:ltә'geðә	总而言之
aluminum	3	4241	n.	铝	书签	样本		aluminium		ә'lu:minәm	铝A|铝的
amateur	2	5795	n.	业余爱好者	冷却装置	跨海大桥				'æmәtә	业余家|外行|爱好者
amaze	3	8607	v.	使吃惊	做记录	打瞌睡				ә'meiz
ambassador	2	4520	n.	大使	树叶	沙漏				æm'bæsәdә	代理|使节
ambient	2	12340	adj.	周围的	无效的	遮光的				'æmbiәnt	周围环境
ambiguity	2	7034	n.	不明确	马蹄铁	洗衣机				.æmbi'gju:iti	二义性|含糊|多义性
ambition	3	4283	n.	野心	车厢	鞋跟				æm'biʃәn	志向
ambitious	2	4287	adj.	有野心的	不均匀的	折叠式的				æm'biʃәs	抱负不凡的|雄心勃勃的
ambulance	1	5500	n.	救护车	调色板	截面图				'æmbjulәns
amends	2	16606	n.	赔偿	样本	索道				ә'mendz
amid	2	3825	prep.	在其间	比着	紧靠				ә'mid	在…中|在其中
amongst	1	7821	prep.	在…当中	夹在中间	与…同在				ә'mʌŋst	在…之中|在…之间
amount	1	782	n.	数量	卷轴	书架				ә'maunt	总数|总计|总额|等同
ampere	3	37826	n.	安培	车厢	螺帽				'æmpєә
ample	2	6289	adj.	大量的	浑浊的	蓬松的				'æmpl	丰富的|充足的
amplify	3	9595	v.	增强	染红	翻译				'æmplifai	引伸|扩大|放大|详述
amplitude	2	14205	n.	广阔	帆布	卷轴				'æmplitju:d	充足|幅度|振幅
amuse	3	9683	v.	消遣	卸货	校准				ә'mju:z	使发笑|娱乐
amusement	2	6732	n.	兴味	草稿	列车				ә'mju:zmәnt	娱乐|娱乐活动|消遣
analogous	2	10202	adj.	类似的	加厚的	直线的				ә'nælәgәs	相似的|类同的
analogue	2	19447	n.	类似物	垃圾桶	调色板				'ænәlɒg	同功异质体|同型物|相似器官|相似情况
analogy	2	5913	n.	相似	闪电	河床				ә'nælәdʒi	模拟|类似
analysis	3	811	n.	分析	小船	渔网				ә'nælәsis	分析员|分析机|分析程序
analyst	2	1672	n.	分析者	收音机	温度计				'ænәlist	分析员|化验员|精神分析学家
analytic	2	12062	adj.	分析的	寒冷的	生锈的				.ænә'litik	善于分析的|解析的
analytical	2	7338	adj.	分析的	发亮的	密封的				.ænә'litikl	善于分析的|解析的
analyze	3	2316	v.	分析	催促	加热		analyse		'ænәlaiz	分解|细察
ancestor	3	4137	n.	祖先	车厢	皮革				'ænsestә	祖宗
anchor	3	4961	n.	锚	灯笼	草稿				'æŋkә	使固定|抛锚停泊
ancient	3	1817	adj.	古代的	沉重的	褶皱的				'einʃәnt	古老的|年老的|旧的
angel	1	3980	n.	天使	灯泡	船票				'eindʒәl	善人|守护神
anger	1	2362	n.	忿怒	索道	座垫				'æŋgә	使发怒|发怒|激怒
angle	1	2989	n.	角	工资	样本				'æŋgl	使转动角度|博取|在…钓鱼|斜向移动|获取|角度|角落|谋取|转变角度|钓鱼
ankle	3	3814	n.	踝	草原	树叶				'æŋkl	踝关节
anniversary	2	3374	n.	周年纪念	移动硬盘	售票窗口				æni'vә:sәri
announce	3	1163	v.	宣布	敲门	遮挡				ә'nauns	声称|宣布参加竞选|当报幕员|显示|预告
announcer	1	7512	n.	节目报告员	售票窗口	移动硬盘				ә'naunsә	宣告者
annual	1	1361	adj.	年度的	无效的	灰白的				'ænjuәl	一年一次的|一年生的|全年的|年刊|年报|每年的
annually	2	4025	adv.	一年一次	直截了当	偶然地				'ænjuәli	年度的|每年|每年的
anode	2	32962	n.	阳极	草原	问号				'ænәud	正极
anonymous	2	4318	adj.	姓氏不详的	折叠式的	不均匀的				ә'nɒnimәs	无名的|无特色的|无记录
ant	1	5811	n.	蚂蚁	车灯	船票				ænt
antarctic	2	12325	adj.	南极的	矮小的	酸甜的				ænt'ɑ:ktik	南极地区|南极地带的
antenna	2	7121	n.	天线	车票	年鉴				æn'tenә	触角|触须
antique	2	5748	n.	古董	沙漏	肩膀				æn'ti:k	古物|古老的|古风的|旧式的|过时的
antisocial	2	11089	adj.	不合群的	带磁性的	可溶解的				.ænti'sәuʃәl	不喜社交的|不爱社交的|反社会的|有害于公众利益的
anxiety	3	2467	n.	焦虑	灯笼	木椅				æŋ'zaiәti	令人焦虑的事|忧虑
anxious	3	3827	adj.	忧虑的	轻柔的	无效的				'æŋʃәs	发愁的|渴望的
anyhow	1	9909	adv.	无论如何	直截了当	仓促地				'enihau	至少
anyone	1	659	pron.	任何人	每一样	有些人				'eniwʌn
anyway	1	1393	adv.	无论如何	直截了当	悄悄地				'eniwei	至少
anywhere	1	1879	adv.	无论何处	直截了当	快速地				'enihwєә
apart	1	1971	adv.	相隔	暂时	悄然	five metres apart			ә'pɑ:t	分别地|分离的|分离着|成距离|成零碎
apartment	1	1273	n.	公寓	电源	草原				ә'pɑ:tmәnt	房间
apologize	1	3739	v.	道歉	擦干	凝结				ә'pɒlәdʒaiz	辩解
apology	1	4944	n.	道歉	渔网	玫瑰				ә'pɒlәdʒi	谢罪|辩护|辩解者
apparatus	3	6978	n.	装置	帆布	索道				.æpә'reitәs	仪器|器具|器官|器械
appeal	3	1852	v.	呼吁	扭动	盘起	appeal for help			ә'pi:l	上诉|吸引力|将…上诉|恳求|有吸引力|要求|诉请
appealing	2	7033	adj.	有感染力的	带磁性的	半透明的				ә'pi:liŋ	动人的|恳求的
appear	1	395	v.	出现	削弱	跳跃	a face may appear			ә'piә	出庭|到案|显得|来到
appearance	1	1684	n.	外貌	木椅	讲义	change your appearance			ә'piәrәns	出版|出现|外表|外观|版面|露面
appendix	2	12249	n.	附录	月票	灯泡				ә'pendiks	增补|阑尾|附加物
appetite	3	5205	n.	食欲	闪电	硬币				'æpitait	欲望|爱好
applaud	2	5722	v.	拍手喝彩	追踪来源	涂抹颜料				ә'plɒ:d	称赞|赞同
applause	3	5599	n.	鼓掌	石灰	电源				ә'plɒ:z	喝彩|赞许
appliance	3	6043	n.	器械	玻璃	贝壳				ә'plaiәns	器|应用|用具|矫正器
applicable	3	7582	adj.	合适的	光滑的	沉重的				'æplikәbl	可应用的|适应的|适用的
applicant	1	5512	n.	申请者	洗衣机	指南针				'æplikәnt	申请人|请求人|谋事人
application	3	1519	n.	申请	食堂	台阶	an application form			.æpli'keiʃәn	应用|应用程序|志愿书
apply	3	938	v.	涂	收割	奔跑				ә'plai	应用|申请|适用
appoint	3	3172	v.	任命	校准	折返				ә'pɒint	下令|指定|派|派任
appointment	3	3021	n.	约会	车票	沙漏				ә'pɒintmәnt	任命|委任的职位|委派|指定|派
appraisal	2	7757	n.	评价	木椅	年鉴				ә'preizәl	估价|评估
appraise	2	13123	v.	评价	折返	加热				ә'preiz	估价|鉴定
appreciable	2	20337	adj.	可感知的	带磁性的	半透明的				ә'pri:ʃiәbl	可评估的
appreciate	3	1738	v.	赏识	分装	校准				ә'pri:ʃieit	为…而感激|增值|欣赏|涨价|鉴别|领会
appreciation	2	4322	n.	感激	肩膀	青苔				ә.pri:ʃi'eiʃәn	增值|涨价|赏识|鉴别
appropriate	3	1493	adj.	适当的	油腻的	轻柔的				ә'prәupriәt	占用|拨出
approval	3	2549	n.	赞成	列车	水闸				ә'pru:vl	批准|核准
approve	3	2053	v.	赞同	订阅	卸货				ә'pru:v	为…提供证据|核准|赞许
approximately	3	2365	adv.	大约	向前	暂时				ә'prɒksimәtli	大致|近于|近似
apt	2	6999	adj.	有…倾向的	不均匀的	带磁性的				æpt	恰当的|易于的|聪明的|自动图象传输|自动数控语言|自动程序控制|自动程序设计工具
Arabian	3	11172	adj.	阿拉伯的	不均匀的	半透明的				ә'reibiәn	阿拉伯人的
arc	2	5923	n.	弧	书架	温度				ɑ:k	弓形|弧光|弧形
arch	2	6326	n.	拱门	年鉴	月票				ɑ:tʃ	主要的|使成弓形|傲慢无礼的|成弓形|拱形|拱起|狡猾的|调皮的|足弓
architect	3	3365	n.	建筑师	截面图	马蹄铁				'ɑ:kitekt	缔造者|设计者
architecture	3	3509	n.	建筑学	收音机	马蹄铁				'ɑ:kitektʃә	体系结构|建筑式样
arctic	2	6116	adj.	北极的	脆弱的	直线的				'ɑ:ktik	北极|北极圈|极寒的
area	1	230	n.	地区	鞋带	河床	a rural area			'єәriә	区域|空地|范围|面积
argue	3	778	v.	争论	削弱	传染	argue over the bill			'ɑ:gju	主张|提出理由|证明|说服|辩论
argument	1	1185	n.	论点	餐桌	沙漏	the main argument			'ɑ:gjumәnt	争论|参数|自变量|论据|论证
arise	3	2581	v.	站立	颤动	跳跃				ә'raiz	出现|起来
arithmetic	3	11378	n.	算术	年鉴	船票				ә'riθmәtik	算术的|算术知识
army	1	1539	n.	军队	电源	渔网				'ɑ:mi	陆军
arouse	3	7151	v.	唤醒	加热	折返				ә'rauz	引起|醒来|鼓励
arrangement	1	2357	n.	排列	灯笼	电源				ә'reindʒmәnt	安排|整齐
array	2	3554	n.	排列	青苔	树叶				ә'rei	军队|大批|布署|打扮|数组|衣服|阵列
arrest	3	2140	n.	逮捕	灯笼	台阶				ә'rest	吸引|抑制|拘捕|监禁|阻止
arrival	1	3194	n.	到达	铅笔	温度				ә'raivl	到达物|到达者|抵达
arrogant	2	7597	adj.	自大的	生锈的	酸甜的				'ærәɡәnt	傲慢的
arrow	1	4832	n.	箭	玫瑰	硬币				'ærәu	箭头记号|箭状物
art	1	346	n.	艺术	闪电	青苔				ɑ:t	人文科学|实际保持时间|巧妙|平均检索时间|平均运行时间|技术|特许权和资源表|美术|诡计
article	1	731	n.	文章	螺帽	闪电				'ɑ:tikl	信件|冠词|契约|条款|物件|物品
articulate	2	4865	adj.	发音清晰的	不均匀的	折叠式的				ɑ:'tikjulit	以关节连接|使成为系统的整体|口才好的|明白地说
artificial	3	4003	adj.	人造的	脆弱的	发亮的				.ɑ:ti'fiʃәl	人工的|伟牟|假的|非原地产的
artist	1	736	n.	艺术家	小提琴	收音机				'ɑ:tist	画家
artistic	3	3249	adj.	艺术的	破旧的	干燥的				ɑ:'tistik	富有艺术性的|艺术家的
ascend	2	9518	v.	上升	分装	传染				ә'send	攀登|登高|追溯
ascertain	2	9571	v.	确定	计数	绕行				.æsә'tein	弄清|查明
ascribe	3	10907	v.	归因于	打瞌睡	做记录				ә'skraib	归咎于
ash	1	4577	n.	灰	渔网	书签				æʃ	灰分|灰烬
ashamed	1	5651	adj.	惭愧的	热闹的	光滑的				ә'ʃeimd	羞耻的
ashore	2	9526	adv.	向岸	早先	悄然				ә'ʃɒ:	在岸上
aside	1	1878	adv.	到一边	分别地	横向地	step aside			ә'said	另外|在一边|小声说的话|旁白|离开
asleep	1	3081	adj.	睡着的	透明的	酸甜的				ә'sli:p	熟睡地|长眠的|麻木的
aspiration	2	5607	n.	热望	青苔	毛毯				.æspә'reiʃәn	吸|吸入|吸引术|志向|渴望
ass	2	4201	n.	驴	卷轴	沙漏				æs	傻瓜|屁股|模拟仿真系统|笨蛋
assassinate	2	8844	v.	暗杀	染红	退还				ә'sæsineit	中伤|行刺
assault	2	2860	n.	攻击	草稿	问号				ә'sɒ:t	发动攻击|袭击
assemble	3	3557	v.	集合	排队	翻译				ә'sembl	收集|汇编|装配
assembly	1	3965	n.	与会者	垃圾桶	截面图				ә'sembli	组件|装配|集会
assert	2	3147	v.	主张	传染	卸货				ә'sә:t	坚称|宣称|断言|维护
assertive	2	11368	adj.	武断的	发亮的	酸甜的				ә'sә:tiv	断言的|过分自信的
assessment	2	1552	n.	评估	木椅	书签				ә'sesmәnt	估定|评定的款额
asset	2	2094	n.	资产	窗帘	毛毯				'æset	有益的东西
assign	3	2611	v.	分配	伸展	褪色				ә'sain	指派|赋值
assignment	3	3128	n.	分配	夕阳	灯泡				ә'sainmәnt	任务|功课|归因|赋值|转让|陈述
assimilate	2	9426	v.	使同化	打瞌睡	做记录				ә'simileit	使相拟|吸收|把…比作|被同化|被吸收
assimilation	2	9369	n.	同化	船票	台灯				ә.simi'leiʃәn	同化作用|吸收
assist	3	2475	n.	帮助	硬币	夕阳				ә'sist	促进|协助|参加
assistant	3	2706	n.	助手	闪电	温度				ә'sistәnt	助教|助理|助理的|有帮助的|辅助的
associate	3	1354	v.	联想到	打瞌睡	做记录	associate it with rain			ә'sәuʃieit	交往|伙伴|使发生联系|使联合|关联|关联的事物|同伴
association	3	1859	n.	协会	餐桌	皮革				ә.sәuʃә'eiʃәn	关联
assurance	2	5702	n.	保证	硬币	贝壳				ә'ʃuәrәns	保险|信心|把握|担保
assure	3	2571	v.	保证	旋转	催促				ә'ʃuә	使确信|保障|弄清楚|担保|确信
astonish	1	12542	v.	使惊讶	做记录	打瞌睡				ә'stɒniʃ
astonishment	2	11297	n.	惊异	讲义	车票				ә'stɒniʃmәnt	使人惊异的事物|惊愕
astronaut	3	5656	n.	太空旅行者	售票窗口	移动硬盘				'æstrәnɒ:t	宇航员|美国太空人
astronomy	2	6469	n.	天文学	洗衣机	温度计				ә'strɒnәmi
athlete	3	1600	n.	运动员	垃圾桶	收音机				'æθli:t	运动选手
athletic	2	2981	adj.	运动的	微凉的	破旧的				æθ'letik
Atlantic	1	3289	n.	大西洋	小提琴	温度计				әt'læntik	大西洋的
atmosphere	3	2217	n.	大气	肩膀	年鉴				'ætmәsfiә	大气压|气氛|空气
atmospheric	3	6847	adj.	大气的	防水的	结实的				ætmәs'ferik	大气压的
atom	3	5184	n.	原子	螺帽	书签				'ætәm	微粒|微量|核能
atomic	1	5438	adj.	原子的	油腻的	灰白的				ә'tɒmik	原子能的
attachment	2	5689	n.	连接	工资	插座				ә'tʃætʃmәnt	爱慕|连接物|附件|附加|附属物
attack	3	791	n.	攻击	书架	帆布				ә'tæk	动手干|抨击
attempt	3	1227	v.	尝试	分装	抛掷				ә'tempt	企图
attend	1	1168	v.	参加	削弱	折返				ә'tend	专心于|伴随|出席|服侍|照料|照顾
attendance	2	4433	n.	出席	夕阳	螺帽				ә'tendәns	出席的人数|照料|管理|资助
attendant	2	5430	n.	随从	书签	树叶				ә'tendәnt	伴随的|侍候的|侍者|出席的|出席者|在场的
attent	2		adj.	留心的	斜向的	沉重的				ә'tent	注意的|留意的
attention	1	591	n.	注意	帆布	树叶				ә'tenʃәn	引起注意信号|注意力
attentive	3	9473	adj.	注意的	平滑的	寒冷的				ә'tentiv	留心的
attitude	1	1155	n.	态度	窗帘	玻璃				'ætitju:d	体态|姿势|看法
attorney	2	1069	n.	律师	温度	贝壳				ә'tә:ni	代理人
attract	1	1867	v.	吸引	绕行	退还				ә'trækt	有吸引力|诱惑
attraction	1	3800	n.	吸引	石灰	硬币				ә'trækʃәn	吸引人的事物|吸引力
attractive	1	2811	adj.	吸引人的	半透明的	带磁性的				ә'træktiv	有吸引力的|有迷惑力的|有魅力的
audience	3	1074	n.	听众	年鉴	青苔				'ɒ:diәns	听讼|观众|读者
audio	1	5975	adj.	音频的	刺耳的	微凉的				'ɒ:diou	声音的|声频
augment	2	9113	v.	增加	着陆	抛掷				ɒ:g'ment	增量|增长|添加
aural	3	15916	adj.	耳的	干燥	耐磨				'ɒ:rәl	先兆的|光环的|听觉的|气味的|气氛的
authentic	2	5000	adj.	可靠的	褶皱的	脆弱的				ɒ:'θentik	可信的|真正的|确认的|被认证的
author	3	685	n.	作家	索道	鼓槌				'ɒ:θә	作家的著作|作者|创始人|本人|著作人
authority	3	832	n.	权力	餐桌	皮革	have the authority			ɒ:'θɒriti	专家|代理权|当局|当权者|授权|权威
auto	1	3134	n.	汽车	年鉴	肩膀				'ɒ:tәu	本身|表示自动的|表示自己|表示自己的
autobiography	1	7011	n.	自传	石灰	座垫				.ɒ:tәubai'ɒgrәfi
automate	2	17156	v.	自动化	做记录	打瞌睡				'ɔ:tәmeit
automatic	3	4045	n.	自动手枪	冷却装置	移动硬盘				.ɒ:tә'mætik	必然的|无意识的|机械的|自动机械|自动的
automatically	1	3946	adv.	自动地	偶然地	仓促地				.ɒ:tә'mætikli	机械地
automation	3	13580	n.	自动化	指南针	垃圾桶				.ɒ:tә'meiʃәn	自动学|自动操作
automobile	3	4005	n.	汽车	玫瑰	书架				'ɒ:tәmәbi:l
auxiliary	3	13990	n.	辅助者	截面图	温度计				ɒ:g'ziljәri	助动词|备用的|辅助物|辅助的|附属机构
avail	2	14262	v.	有用	点燃	伸展				ә'veil	利益|效用|有利|有利于
availability	2	4777	n.	有效性	洗衣机	指南针				ә.veilә'biliti	可利用性|可利用的人|可用性
available	3	622	adj.	可用的	灰白的	生锈的	available seats			ә'veilәbl	可利用的|可得的|可获得的|有效的
avenue	1	5320	n.	大街	渔网	小船				'ævәnju:	林荫路|途径
average	1	1299	n.	平均值	洗衣机	调色板				'ævәridʒ	一般水平|中等的|使平衡|呈中间色|均分|平均|平均为|平均做|平均数|平均的|平常的|海损|算出…平均数
avert	2	7555	v.	转开	扎紧	染红				ә'vә:t	避免|防止
aviation	3	7923	n.	航空	食堂	座垫				.eivi'eiʃәn	航空学|飞行|飞行术
avoid	1	908	v.	避免	奔跑	遮挡				ә'vɒid	回避|撤消|躲开|防止
await	1	3669	v.	等候	绕行	着陆				ә'weit	等待着
awake	3	4647	adj.	醒着的	遮光的	矮小的				ә'weik	使意识到|唤起|唤醒|意识到|被唤起|醒来
award	3	2573	n.	奖品	书签	鞋跟				ә'wɒ:d	判决|授予|给予|裁定
aware	1	1439	adj.	意识到的	带磁性的	可溶解的				ә'wєә	有觉悟的|知道的
awful	3	3276	adj.	可怕的	生锈的	平滑的				'ɒ:ful	庄严的|虔敬的
awfully	1	8336	adv.	恶劣地	意外地	仓促地				'ɒ:fuli	极端地|非常地
awkward	3	4992	adj.	笨拙的	遮光的	密封的				'ɒ:kwәd	棘手的
ax	1	11322	n.	斧头	列车	青苔				æks	削减|用斧削或砍
axial	2	17034	adj.	轴的	耐热	透明				'æksiәl	中轴的|成轴的|轴向的
axis	3	5598	n.	轴	索道	样本				'æksis	坐标轴
axle	2	13179	n.	轴	河床	索道				'æksl	车轴
B.C.	1		abbr.	公元前	上午	调频
bachelor	3	6130	n.	单身汉	截面图	马蹄铁				'bætʃәlә	学士
backbone	2	9733	n.	脊椎	餐桌	小船				'bækbәun	主干网|主干网点|志气|支柱|骨干
background	1	1402	n.	背景	夕阳	车票				'bækgraund	后台|背景资料
backward	1	5204	adv.	向后地	快速地	分别地				'bækwәd	倒推|向后的|相反地|相反的
bacon	2	6412	n.	熏猪肉	指南针	洗衣机				'beikәn	腌肉
bacteria	3	3611	n.	细菌	硬币	样本				bæk'tiәriә	杆菌
bacterium	2	4650	n.	细菌	工资	毛毯				bæk'tiәriәm	杆菌属
badge	2	6814	n.	徽章	贝壳	毛毯				bædʒ	标记
badly	1	3111	adv.	严重地	仓促地	偶然地				'bædli	恶劣地|极度地
badminton	3	20115	n.	羽毛球运动	售票窗口	移动硬盘				'bædmintәn
baffle	2	11775	v.	困惑	加热	擦干				'bæfl	为难|使挫折|徒作挣扎|挡板|迷惑
baggage	1	7286	n.	行李	插座	车灯				'bægidʒ
bait	2	6346	n.	饵	列车	帆布				beit	中途休息|以饵引诱|欺负
bake	1	2810	v.	烘焙	校准	猜测				beik	烤|烤面包
balcony	3	5799	n.	阳台	年鉴	餐桌				'bælkәni	戏院楼厅
bald	2	6185	adj.	秃头的	陡峭的	浑浊的				bɒ:ld	光秃的|单调的|变秃|赤裸的
ballet	2	6552	n.	芭蕾舞	马蹄铁	截面图				'bælei
balloon	1	4774	n.	气球	台阶	车灯				bә'lu:n	使成气球状|激增|膨胀如气球
ballot	2	3706	n.	投票	浓雾	岩浆				'bælәt	投票用纸|投票选出|抽签|拉选票
bamboo	2	8248	n.	竹子	闪电	玫瑰				bæm'bu:	竹类
ban	3	3273	n.	禁令	帆布	铅笔				bæn	取缔|禁止
band	1	1277	n.	乐队	肩膀	沙漏	a rock band			bænd	区|带子|波段|结合|联合|队|频带
bandage	2	9428	n.	绷带	灯泡	草原				'bændidʒ	实心轮胎|帘布筒|紧带
bandit	2	11776	n.	强盗	皮革	索道				'bændit
bang	3	5069	n.	重击	列车	鼓槌				bæŋ	刘海|发巨响|撞击符|直接地|砰然地|突然巨响|突然巨响地
banker	2	4421	n.	银行家	马蹄铁	洗衣机				'bæŋkә	庄家|银行业者
bankrupt	2	8878	n.	破产者	收音机	马蹄铁				'bæŋkrʌpt	使破产|破产的
bankruptcy	2	4171	n.	破产者	收音机	温度计				'bæŋkrәptsi	倒闭|破产
banner	1	5333	n.	旗帜	灯泡	硬币				'bænә	显著的|特别好的
banquet	2	9056	n.	宴会	沙漏	列车				'bæŋkwit
bar	1	991	n.	酒吧	鞋带	月票	a hotel bar			bɑ:	妨碍|条|栅|棒|棒形图|禁止|阻挡|障碍物
barber	1	9131	n.	理发师	收音机	调色板				'bɑ:bә
bare	1	3430	adj.	赤裸的	遮光的	弯曲的				bєә	使赤裸|坦率的|无遮蔽的|缺少的|露出
barely	3	1973	adv.	几乎不	悄悄地	横向地				'bєәli
bargain	3	4962	n.	交易	毛毯	台阶				'bɑ:gin	买卖协定|特价商品|讲价
barge	2	9954	n.	驳船	皮革	插座				bɑ:dʒ	用船运输|蹒跚|闯入
bark	3	5831	n.	树皮	插座	水闸				bɑ:k	剥树皮|叫骂|吠|吠声|喊出
barley	2	11471	n.	大麦	卷轴	皮革				'bɑ:li
barn	3	4108	n.	谷仓	夕阳	台灯				bɑ:n	靶
barometer	2	16352	n.	气压计	洗衣机	截面图				bә'rɒmitә
baron	2	11092	n.	男爵	夕阳	书签				'bærәn	大王|贵族
barrel	3	3084	n.	桶	工资	毛毯				'bærәl	装入桶内
barren	2	8809	adj.	不育的	褶皱的	平滑的				'bærәn	荒地|贫瘠的
base	1	536	n.	底部	样本	木椅	the base of a lamp			beis	以…作基础|低劣的|卑鄙的|垒|基准|基地|基础
baseball	3	1373	n.	棒球	绿茶	闪电				'beisbɒ:l	棒球系统
basement	2	3598	n.	地下室	收音机	调色板				'beismәnt	墙脚
basic	1	1144	adj.	基本的	发亮的	狭窄的				'beisik	BASIC语言|基本原理|基本规律|碱性的|要素
basically	1	1691	adv.	基本上	分别地	快速地				'beisikli	主要地
basin	3	6174	n.	盆	皮革	索道				'beisn	盆地|第三脑室|骨盆
basis	1	1307	n.	基础	树叶	帆布				'beisis	主要成分|基底
bat	1	3692	n.	蝙蝠	水闸	食堂				bæt	成批|球棒|用球棒打|眨眼
batch	2	6640	n.	一批	树叶	硬币				bætʃ	一次所制之量|一次所烘的面包|一组|分批|分批处理|成批|批
bath	1	3890	n.	沐浴	车厢	讲义				bæθ.bɑ:θ	浴|浴室
bathe	1	7550	v.	沐浴	点燃	填满				beið	洗澡|用水洗
bathroom	1	2404	n.	浴室	木椅	沙漏				'bɑ:θru:m	厕所
battery	3	3193	n.	电池	温度	硬币				'bætәri	殴打|蓄电池
battle	3	1199	n.	战役	餐桌	窗帘				'bætl	战斗
bay	3	23460	n.	海湾	沙漏	窗框				bei	使走投无路|吠|月桂|狗吠声
bazaar	2	15634	n.	集市	月票	闪电				bә'zɑ:	义卖市场|市场
beach	1	1937	n.	海滩	岩浆	皮革				bi:tʃ
bead	2	5351	n.	珠子	帆布	插座				bi:d	形成珠|滴|珠|用珠装饰
beam	3	3741	n.	横梁	月票	温度				bi:m	光线|容光焕发|射出光线|微笑|感到欣喜|杆|束|照耀|用梁支承
bean	3	2352	n.	豆子	肩膀	车灯				bi:n	油嘴|豆
beard	1	4690	n.	胡须	温度	浓雾				biәd	公开反对|抓住胡须
bearing	2	6720	n.	举止	灯泡	年鉴				'bєәriŋ	关系|忍受|意义|方向|生育|轴承
beast	1	4428	n.	畜生	河床	书签				bi:st	兽性|动物|野兽
beauty	1	1724	n.	美	电源	小船				'bju:ti	美人
bee	1	4247	n.	蜜蜂	玻璃	书签				bi:	聚会
beetle	2	7196	n.	甲虫	铅笔	夕阳				'bi:tl	大槌|快速移动|捶
beforehand	3	10479	adv.	预先	暂时	近来				bi'fɒ:hænd
beg	1	3452	v.	乞求	拆开	计数				beg	乞讨|请求
beggar	3	11674	n.	乞丐	车厢	浓雾				'begә	使成乞丐|使贫穷
beginner	1	8837	n.	初学者	垃圾桶	调色板				bi'ginә
beginning	3	1200	n.	开始	座垫	浓雾				bi'giniŋ
behalf	3	4434	n.	利益	窗框	样本				bi'hɑ:f	方面
behave	3	3660	v.	举止端正	剪断绳索	倒车入库				bi'heiv	使表现好|检点行为|行为规矩
behavior	3	658	n.	行为	餐桌	螺帽				bi'heivjә	举止
being	1	1676	n.	生物	餐桌	石灰	a living being			'bi:iŋ	人|存在|性质|生命|的现在分词
belief	1	1378	n.	信念	讲义	岩浆				bi'li:f	信仰|相信
belong	1	1639	v.	属于	旋转	翻译				bi'lɒŋ	合适
beloved	1	4947	adj.	心爱的	昂贵的	脆弱的				bi'lʌvd	心爱的人
belt	1	2430	n.	带子	渔网	年鉴				belt	区|地带|带|束带|腰带
bench	3	2782	n.	长椅子	截面图	垃圾桶				bentʃ	台
bend	3	2194	v.	变弯曲	打瞌睡	做记录				bend	使屈服|使弯曲|屈服|弯曲
beneath	1	1977	prep.	在…下方	夹在中间	位于上方				bi'ni:θ
beneficial	1	4991	adj.	有益的	褶皱的	弯曲的				.beni'fiʃәl	受益的|可享利益的|有使用权的
beneficiary	2	6549	n.	受惠者	洗衣机	小提琴				.beni'fiʃәri	受封的|受益人
benign	2	6988	adj.	善良的	陡峭的	光滑的				bi'nain	良性的
berry	1	6096	n.	浆果	鞋带	课表				'beri	采集浆果
besides	1	3012	prep.	除…之外	夹在中间	与…同在				bi'saidz	此外|而且
bestow	2	9425	v.	授予	奔跑	延误				bi'stәu	使用|留宿|贮藏
bet	1	2699	n.	打赌	肩膀	座垫				bet	赌注
betray	3	4974	v.	出卖	褪色	填满				bi'trei	暴露|泄漏|背叛|辜负
beware	2	9885	v.	小心	延误	翻译				bi'wєә	谨防
bewilder	2	30215	v.	使迷惑	打瞌睡	做记录				bi'wildә	使不知所措
beyond	1	746	prep.	在…之外	除…以外	位于上方	beyond the gate			bi'jɒnd	在远处|在那一边|更远处|超过|迟于
bias	2	3925	n.	偏见	闪电	灯泡				'baiәs	使有偏见|偏压|偏斜|偏斜的|偏流|偏磁|偏离|斜纹
biased	2	10727	adj.	有偏见的	半透明的	折叠式的				'baiәst	边缘的
bible	1	2742	n.	圣经	餐桌	座垫				'baibl
bicycle	1	4366	n.	自行车	洗衣机	马蹄铁				'baisikl
bid	2	4069	n.	出价	岩浆	鼓槌				bid	吩咐|命令|宣布|投标|表示|请求
bill	1	8026	n.	帐单	闪电	螺帽				bil	宣布|广告|开帐单|法案|清单|票据|钞票|鸟嘴
billion	3	612	num.	十亿	第八	六万				'biljәn	十亿个
bind	1	2496	v.	绑	计数	排队				baind	使结合|凝固|包扎|有约束力|约束|绑定|装订|赋值
biology	1	4226	n.	生物学	马蹄铁	调色板				bai'ɒlәdʒi	生物
biotech	2	11124	n.	生物技术	跨海大桥	冷却装置				'baɪəʊtek
birth	1	1499	n.	出生	年鉴	书签				bә:θ	分娩|生产|起源
biscuit	1	8068	n.	饼干	硬币	皮革				'biskit	素坯
bishop	2	3437	n.	主教	毛毯	鞋跟				'biʃәp	热果子酒|象
bite	1	3153	n.	咬	夕阳	电源				bait	一口|刺痛|穿透
bitter	1	3580	adj.	苦的	干燥	耐热				'bitә	刺骨|变苦|怀恨的|痛苦的
bitterly	1	8508	adv.	怨恨地	横向地	意外地				'bitәli	悲痛地|残酷地
bitterness	2	8320	n.	苦味	小船	卷轴				'bitәnis	怨恨|悲痛
bizarre	2	4957	adj.	奇异的	蓬松的	结实的				bi'zɑ:
blacksmith	2	14740	n.	铁匠	铅笔	帆布				'blæksmiθ
blade	3	3148	n.	叶片	肩膀	电源				bleid	刀刃|刀口|刀片|刀锋|剑|页
blame	3	1797	n.	过失	石灰	肩膀				bleim	归咎于|责备
blank	1	4578	n.	空格	夕阳	灯泡				blæŋk	使无效|取消|完全的|封锁|成为空白|无色的|消失|空白|空白的|空虚的
blanket	1	3306	n.	毛毯	电源	贝壳				'blæŋkit	总共的|掩盖|毯子|覆盖
blast	3	4739	n.	一阵风	指南针	调色板				blæst	使枯萎|枯萎|枯萎病|炸|爆炸|猛攻|猛烈抨击
blaze	3	8056	n.	火焰	窗帘	河床				bleiz	使燃烧|光辉|发光|在树皮上刻痕|宣布|烈火|燃烧
bleach	2	14729	v.	漂白	奔跑	分装				bli:tʃ	变白|漂白剂
bleak	2	7297	adj.	萧瑟的	轻柔的	沉重的				bli:k	荒凉的|阴冷的
bleed	3	5218	v.	流血	削弱	奔跑				bli:d	使出血|悲痛|榨取|渗出
blend	3	3914	v.	混合	翻译	抛掷				blend
bless	3	4161	v.	祝福	削弱	扭动				bles	使神圣化|祈佑
blind	3	2716	n.	蒙蔽物	温度计	收音机				blaind	不加思考的|使失明|盲目地|盲目的|瞎的|窗帘|蒙蔽|遮暗
blink	2	4607	v.	眨眼	褪色	订阅				bliŋk	使闪亮|瞬间|闪亮|闪光|闪烁
blond	2	4817	adj.	金发的	密封的	微凉的				blɒnd	白肤碧眼金发的人
blood	1	692	n.	血	窗框	问号				blʌd	使出血|气质|流血|生命|用血涂|血统
bloom	3	6582	n.	花	座垫	夕阳				blu:m	使茂盛|开花|把…轧成钢坯|焕发青春|茂盛|钢块|青春
blossom	3	6437	n.	花	肩膀	石灰				'blɒsәm	兴旺|兴旺期|发展|开花|花开的状态
blouse	2	6586	n.	宽松的上衣	冷却装置	售票窗口				blauz
blunder	2	13190	n.	大错	玻璃	夕阳				'blʌndә	做错|大失策|失策|犯错|跌跌撞撞地走
blunt	2	7053	adj.	钝的	透明	耐热				blʌnt	坦率的|麻痹的
bluntly	2	12138	adv.	坦率地	快速地	悄悄地				'blʌntli	率直地
blur	2	6364	v.	使模糊	做记录	打瞌睡				blә:	弄脏|模糊
blush	2	9003	v.	脸红	点燃	翻译				blʌʃ	弄成红色|羞愧
board	3	667	n.	木板	年鉴	铅笔	a wooden board			bɒ:d	乘船|会议桌|供膳食|搭伙|板|用板覆盖|甲板|膳食
boast	3	4534	n.	吹牛	小船	河床				bәust	夸口说|自夸|自恃有
boil	1	4258	n.	煮沸	硬币	书签				bɒil	沸腾|激动|疖
boiler	2	10861	n.	煮器	书签	皮革				'bɒilә	汽锅|锅炉
bold	3	3897	adj.	大胆的	狭窄的	沉重的				bәuld	粗体
bolt	3	4899	n.	门闩	食堂	小船				bәult	发射|囫囵吞下|囫囵吞枣|射箭|意外事件|突然|筛|筛子|脱口而出|脱缰|螺钉|退出党派|闩住|闪电
bomb	3	1992	n.	炸弹	台灯	温度				bɒm	失败|投弹于|轰炸
bond	3	1880	n.	纽带	灯泡	电源	a bond between friends			bɒnd	使黏合|保证人|债券|关栈保留|契约|存入关栈|捆绑物|粘合剂|结合|键
bone	1	1443	n.	骨头	灯笼	螺帽				bәun	专心致志|剔骨|骨|骨制品
bonus	2	4172	n.	奖金	绿茶	窗帘				'bәunәs	红利|额外补贴
boost	3	3691	n.	推进	列车	皮革				bu:st	促进|吹捧|宣扬|提高
boot	1	2347	n.	长靴	年鉴	座垫				bu:t	使穿靴|引导|效用|有用|自举|解雇|踢
booth	3	4300	n.	亭	索道	河床				bu:θ	摊棚|电话间|货摊
border	1	1344	n.	边界	玫瑰	灯泡				'bɒ:dә	在…上镶边|接界|接近|花坛|边境|边框|边缘|近似
bore	3	4946	v.	使厌烦	做记录	打瞌睡	bore the audience			bɒ:	令人讨厌的人|使烦扰|内径|孔|孔径|枪膛|激浪|的过去式|钻孔
born	1	1088	adj.	出生的	轻柔的	矮小的	born in May			bɒ:n	天生的|的过去分词
bosom	3	12630	n.	胸部	年鉴	硬币				'buzәm	中间|内部|怀抱|胸|胸怀
boss	1	2324	n.	老板	年鉴	青苔				bɒs	上司|岩瘤|指挥|控制|母牛|浮雕
bottom	1	1511	n.	底部	灯笼	车票				'bɒtәm	到达底部|底部的|建立基础|查明真相|给…装底
bough	3	15790	n.	大树枝	收音机	洗衣机				bau
bounce	3	3792	n.	跳	渔网	座垫				bauns	使跳回|反跳|弹力|弹跳|打回|撞击|跳跃
bound	3	8004	n.	跃	电源	岩浆				baund	使跳|便秘的|关联的|准备去…的|受约束的|回跳|弹起|形成…的疆界|有义务的|范围|被束缚的|装有封面的|装订的|跳跃|边界|过去式和过去分词|限制
boundary	3	2776	n.	边界	草稿	样本				'baundri	分界线
bourgeois	2	9071	adj.	中产阶级的	折叠式的	不均匀的				buә'ʒwɑ:	中产阶级分子|九点活字|商人|平庸的|资产阶级
bow	3	4098	n.	弓	车厢	河床				bәu.bau	屈服|弯成弓形|用弓拉琴|眼睛框|鞠躬
bowl	1	1829	n.	碗	绿茶	船票				bәul	大酒杯|快而稳地行驶|木球|滚木球
boycott	2	8514	n.	联合抵制	冷却装置	移动硬盘				'bɒikɒt
brace	2	6591	n.	支柱	铅笔	台阶				breis	一对|打起精神|支撑|曲柄|激励|紧缚|花括号
brain	1	1189	n.	脑	浓雾	青苔				brein	打碎脑部
brake	1	4693	n.	刹车	鼓槌	食堂				breik	丛林|阻碍
branch	1	1807	n.	树枝	草原	座垫				bræntʃ	出枝|分割|分支|分部|支店|支流|目录分支
brand	3	2570	n.	商标	渔网	肩膀				brænd	打烙印于|烙印|牌子
brandy	3	10392	n.	白兰地酒	移动硬盘	冷却装置				'brændi	白兰地
brass	1	4968	n.	黄铜	书签	草原				bræs.brɑ:s	支付|铜管乐器的|镀以黄铜|黄铜制品|黄铜的
brave	1	4854	adj.	勇敢的	陡峭的	发霉的				breiv	勇敢地面对|勇敢者|华丽的|美好的
breadth	3	9348	n.	宽度	食堂	岩浆				bredθ	未遵守|违犯|违背
breakdown	2	5147	n.	崩溃	岩浆	玻璃				'breikdaun	事故|击穿|故障
breast	3	1652	n.	胸部	插座	鞋带				brest	乳房|以胸对着|胸怀|面对
breath	1	1628	n.	呼吸	小船	鼓槌				breθ	口气|呵气|呼气|气息|瞬间
breathe	1	2264	v.	呼吸	订阅	撕破				bri:ð	低声说|低语|使喘息|发散|生存
breed	3	5698	n.	种类	皮革	玫瑰				bri:d	养育|品种|引起|繁殖|饲养
breeze	3	4284	n.	微风	灯泡	河床				bri:z	吹微风|煤屑|轻而易举的事|逃走
bribe	2	10665	n.	贿赂	小船	卷轴				braib	收买|行贿
brick	1	3315	n.	砖块	电源	书架				brik	用砖做的|用砖砌|用砖造|积木
bridegroom	2	24066	n.	新郎	列车	座垫				'braidgrum
bridle	2	19059	n.	马勒	石灰	餐桌				'braidl	系带|约束
brief	1	2146	n.	摘要	餐桌	岩浆				bri:f	对…作简报|短暂的|简报|简短的|节录
brighten	1	7814	v.	变亮	撕破	催促				'braitn	使快活|使生辉|活跃
brightness	2	7963	n.	光亮	帆布	玫瑰				'braitnis	亮度|明亮|聪明
brilliant	1	3159	adj.	光辉的	陡峭的	狭窄的				'briljәnt	亮的|有才气的|灿烂的
brim	3	12307	n.	边	小船	青苔				brim	使满溢|注满|满溢|边缘
brisk	3	9149	adj.	强烈的	狭窄的	热闹的				brisk	使活泼|寒冷而干燥的|活泼的|活跃起来
bristle	3	11066	n.	刚毛	灯泡	皮革				'brisl	使直立|充满|发怒|猪鬃|直立
brittle	3	10220	adj.	易碎的	加厚的	含盐的				'britl	易坏的|脆弱的|脆性的|脆的
broad	1	1404	adj.	宽广的	斜向的	轻柔的				brɒ:d	宽阔地|宽阔部分|广大的|显著的|辽阔的
broadcast	1	3617	n.	广播	鞋跟	肩膀				'brɒ:dkæst	传播|四散地|广播命令|广播的|经广播
broaden	2	6614	v.	变宽	削弱	延误				'brɒ:dn	使扩大|扩大|放宽
broken	1	2694	adj.	坏掉的	偷懒的	刺耳的				'brәukәn	打破的|断掉的|的过去分词
bronze	3	4926	n.	青铜	样本	座垫				brɒnz	铜像|青铜色的
brood	3	14517	n.	一窝	渔网	鼓槌				bru:d	一伙|孵|沉思
brook	3	22189	n.	小溪	月票	索道				bruk	容忍
broom	3	9418	n.	扫帚	索道	窗框				bru:m	扫除|金雀花
brow	1	5800	n.	眉毛	鞋跟	小船				brau	眉|睫毛|额
browse	2	9636	v.	浏览	削弱	擦亮				brauz	吃草
bruise	3	7621	n.	青肿	窗帘	灯泡				bru:z	使受伤|受伤|挫伤|擦伤|研碎
brutal	2	4697	adj.	残忍的	无效的	蓬松的				'bru:tәl	不讲理的|野蛮的
brute	3	11905	n.	畜生	问号	灯泡				bru:t	无理性的|残忍或好色之人|残忍的|畜生的
bubble	1	4104	n.	泡沫	电源	毛毯				'bʌbl	使冒泡|冒泡|沸腾|滔滔不绝地说
bucket	3	4812	n.	桶	玻璃	玫瑰				'bʌkit	存储桶
bud	3	6961	n.	芽	卷轴	电源				bʌd	使发芽|发芽|花蕾|萌芽
Buddhism	2	10473	n.	佛教	船票	浓雾				'budizm
buffalo	2	6081	n.	水牛	台灯	草原				'bʌfәlәu
bug	2	4159	n.	错误	温度	岩浆				bʌg	双座小汽车|捉虫|暴突|激怒|病菌|癖好|窃听器|缺点|缺陷|虫|装窃听器|装防盗报警器|要人|防盗报警器
bugle	2	21910	n.	喇叭	灯笼	鞋带				bju:gl	号角|吹号
bulb	3	4901	n.	球茎	草原	玻璃				bʌlb	球|电灯泡|鳞茎
bulk	3	4660	n.	大小	灯笼	工资				bʌlk	体积|大块|大多数|显得大|显得重要
bull	3	4207	n.	公牛	帆布	硬币				bul	买方|买空者
bullet	1	2739	n.	子弹	窗框	毛毯				'bulit	弹|距节
bulletin	2	6424	n.	公告	车灯	渔网				'bulitin	公报|布告|电子布告栏
bump	2	5504	n.	撞击	鼓槌	玻璃				bʌmp	撞|碰撞|肿块|颠簸而行
bunch	3	2658	n.	串	硬币	餐桌				bʌntʃ	束|骨肿块
bundle	3	6005	n.	捆	样本	温度				'bʌndl	包扎|匆忙离开|束|胡乱塞进
burden	3	2665	n.	负担	车厢	索道				'bә:dn	使负担|担子|烦扰|装货于|责任|重载
bureau	3	3753	n.	局	餐桌	列车				'bjuәrәu	办公处|司|处
bureaucracy	2	4976	n.	官僚	河床	台阶				bjuә'rɒkrәsi	官僚主义|官僚政治|官僚机构|官吏
burglar	2	11050	n.	窃贼	插座	温度				'bә:glә	夜盗|盗窃者
burial	2	6234	n.	埋葬	灯笼	河床				'beriәl	葬礼
burn	3	1422	v.	烧	折返	猜测				bә:n	发热|烙印|烧伤|烧毁|燃烧
burner	2	8217	n.	火炉	草稿	窗框				'bә:nә	灯|灯头|烧嘴炉|烧火的人|燃烧器|燃烧炉
burst	3	3560	n.	破裂	列车	皮革				bә:st	二进制位组|充满|字符组|爆发|爆裂|突发|脉冲串
bury	1	2398	v.	埋葬	溶解	加热				'beri	埋藏
bush	1	34013	n.	矮树丛	截面图	温度计				buʃ	管衬
bushel	2	14359	n.	蒲式耳	马蹄铁	指南针				'buʃәl	修整
business	3	246	n.	生意	座垫	玫瑰	run a business			'biznis	业务|事情|企业|商业|商行|职责|营业
butcher	3	8421	n.	屠夫	硬币	样本				'butʃә	小贩|屠宰|屠杀|肉商
butt	2	4657	n.	粗大的一头	售票窗口	跨海大桥				bʌt	对核|烟头|笑柄|靶
butter	1	2402	n.	奶油	水闸	课表				'bʌtә	涂黄油于|黄油
butterfly	1	4923	n.	蝴蝶	台灯	浓雾				'bʌtәflai	纸蝶|翼形皮癣|蝶式棉块
button	3	2645	n.	钮扣	温度	窗框				'bʌtәn	扣住|扣紧|按钮|钉钮扣于
buzz	2	8191	n.	嗡嗡声	截面图	指南针				bʌz	使嗡嗡叫|发出嗡嗡声|散布|流言|说闲话
by-product	2		n.	副产品	收音机	马蹄铁				'baiprɔdʌkt	意外收获|额外收获
bypass	2	7601	n.	旁路	青苔	草稿				'baipɑ:s	回避|忽视|省略|绕过
cabbage	1	6982	n.	卷心菜	小提琴	温度计				'kæbidʒ	甘兰
cabin	3	3152	n.	小屋	窗帘	闪电				'kæbin	关在小屋|客舱
cabinet	3	2693	n.	橱柜	贝壳	小船				'kæbinit	内阁|内阁的|机柜|细木工做的
cable	3	2003	n.	电缆	鞋跟	车灯				'keibl	发海底电报|打海底电报|海底电报|索|缆|缚住
cafe	3	5837	n.	咖啡馆	温度计	小提琴				kɑ:'fei	酒店
cafeteria	3	7076	n.	自助餐厅	跨海大桥	移动硬盘				.kæfi'tiәriә
cage	3	4143	n.	笼	沙漏	硬币				keidʒ	关进笼内|战俘营|牢房
cake	1	2540	n.	蛋糕	台阶	食堂				keik	使结块|加块状物于|块|结块|饼
calculate	1	3039	v.	计算	染红	褪色				'kælkjuleit	打算|计划|预测
calculation	1	4642	n.	计算	窗帘	螺帽				.kælkju'leiʃәn	考虑|计算的结果
calculator	1	11525	n.	计算者	指南针	洗衣机				'kælkjuleitә	计算器
calculus	2	12738	n.	结石	夕阳	毛毯				'kælkjulәs	微积分学
calendar	3	4689	n.	日历	工资	鞋带				'kælindә	列入表中|日程表
calibration	2	16497	n.	口径测定	跨海大桥	移动硬盘				.kæli'breiʃәn	刻度|校准
calm	3	4189	n.	平稳	铅笔	硬币				kɑ:m	使平静|冷静的|平静下来|平静的|镇静|风平浪静
camel	3	6953	n.	骆驼	玻璃	温度				'kæml	打捞浮筒
camera	3	949	n.	照相机	马蹄铁	收音机				'kæmәrә	密谈室|摄影|摄影机|暗箱
camp	3	1188	n.	营地	草稿	台灯	a summer camp			kæmp	使扎营|帐篷|扎营|露营
campaign	3	640	n.	活动	鼓槌	车灯	an election campaign			kæm'pein	作战|参加运动|战役|竞选运动|运动
campus	3	2059	n.	校园	肩膀	车票				'kæmpәs	大学生活
canal	3	5394	n.	运河	书签	车票				kә'næl	开运河|水道|沟渠|管
cancer	3	1029	n.	癌	列车	浓雾				'kænsә	恶性肿瘤
candidate	3	957	n.	候选人	洗衣机	小提琴				'kændideit	候补者|候选|投考者
candle	3	3928	n.	蜡烛	鞋带	沙漏				'kændl	对着光检查
candy	1	3446	n.	糖果	皮革	插座				'kændi	使结晶为砂糖|冰糖|用糖煮|结晶为砂糖
cane	2	5299	n.	手杖	月票	鞋带				kein	以杖击|以藤编制|细长的茎|藤条
cannon	3	8430	n.	大炮	餐桌	灯笼				'kænәn	加农炮|炮轰
canoe	3	6612	n.	独木舟	调色板	收音机				kә'nu:	乘独木舟|用独木舟运|轻舟
canteen	3	15582	n.	水壶	窗框	草原				kæn'ti:n	临时流动餐馆|军中俱乐部|小卖部
canvas	3	3732	n.	帆布	工资	车厢				'kænvәs	油画|画布
cap	3	2306	n.	盖子	岩浆	夕阳				kæp	代码分析程序|容量|帽子|戴帽子|胜过|脱帽致意|覆盖|计算机辅助印刷|计算机辅助生产|调用程序分析
capability	2	2958	n.	能力	沙漏	索道				.keipә'biliti	性能|约束力
capable	3	2392	adj.	有能力的	带磁性的	半透明的				'keipәbl	能干的|能的
capacitance	2	27326	n.	电容	食堂	书签				kә'pæsitәns
capacitor	2	24678	n.	电容器	调色板	垃圾桶				kә'pæsitә
cape	2	8474	n.	岬	鼓槌	玫瑰				keip	披肩|斗蓬|海角
capital	3	1061	n.	首都	绿茶	青苔	the capital city			'kæpitәl	大写字母|资本|重要的|首都的
capsule	2	7480	n.	胶囊	食堂	电源				'kæpsju:l	瓶帽|胶囊剂|航天舱|蒴果
captain	3	3347	n.	船长	铅笔	硬币				'kæptin	指挥|指挥官|海军上校|率领|首领
captive	3	9226	n.	俘虏	水闸	样本				'kæptiv	被俘的|被迷住的|迷恋者
carbon	3	3004	n.	碳	窗框	树叶				'kɑ:bәn	副本|复写纸
career	1	741	n.	职业生涯	移动硬盘	跨海大桥				kә'riә	专业|事业|履历|成功|生涯|职业
careless	1	9928	adj.	粗心的	结实的	沉重的				'kєәlis	不关心的|无忧无虑的
cargo	3	4905	n.	货物	列车	工资				'kɑ:gәu	货柜
carpenter	3	8059	n.	木匠	硬币	鞋跟				'kɑ:pintә
carpet	3	4112	n.	地毯	窗帘	硬币				'kɑ:pit	地毯状物|铺以地毯|铺盖
carriage	3	6534	n.	马车	鞋带	铅笔				'kæridʒ	举止|客车|搬运费|运费|运输
carrier	3	3271	n.	运送者	垃圾桶	调色板				'kæriә	带菌者|载波|邮递员
carrot	3	4597	n.	胡萝卜	马蹄铁	收音机				'kærәt
cart	3	4053	n.	推车	灯泡	鞋跟	a shopping cart			kɑ:t	二轮运货马车|用车装载|驾运货马车
cartoon	2	4155	n.	卡通画	指南针	小提琴				kɑ:'tu:n	漫画|画漫画
cartridge	2	9132	n.	弹药筒	指南针	小提琴				'kɑ:tridʒ	一卷软片|墨粉鼓|弹药|盒式磁带机
carve	3	3803	v.	雕刻	溶解	缩短				kɑ:v	切开
cash	1	1722	n.	现金	鼓槌	车灯				kæʃ	兑现
cassette	3	8210	n.	盒式磁带	跨海大桥	售票窗口				kæ'set	字盒|暗盒|珠宝箱
cast	3	2035	n.	演员阵容	跨海大桥	移动硬盘				kɑ:st. kæst	使弯曲|投|投掷|抛|掷|浇铸成型|特性|脱落|计算|铸|铸件|预测
castle	3	5844	n.	城堡	玫瑰	电源				'kæsl. 'kɑ:sl	盘踞于|置于城堡中|象棋中的车
casual	3	3955	adj.	偶然的	结实的	平滑的				'kæʒjuәl	不经意的|临时工|便装的|待命士兵
casualty	2	4230	n.	意外事故	跨海大桥	冷却装置				'kæʒjuәlti	事故|伤亡|受害者
catalog	3	4443	n.	目录	车灯	青苔		catalogue		'kætәlɒg	大学情况一览|大学概况手册|编入目录|编目|编目录
catalyst	2	7915	n.	触媒	皮革	鞋带				'kætәlist	促进因素|催化剂|刺激因素|接触剂
catastrophe	2	6648	n.	大灾难	洗衣机	调色板				kә'tæstrәfi	大祸|突变
category	2	1461	n.	种类	鼓槌	草稿				'kætigәri	分类|类项
cater	2	6945	v.	投合	退还	撕破				'keitә	提供饮食及服务|迎合
cathedral	3	7382	n.	大教堂	收音机	洗衣机				kә'θi:drәl
catholic	2	1757	n.	天主教徒	移动硬盘	冷却装置				'kæθәlik	天主教的|宽宏大量的|广泛的|普遍的
cattle	3	3629	n.	牛	电源	样本				kætl	家畜
causal	2	8904	adj.	原因的	热闹的	油腻的				'kɒ:zәl	因果关系的|表示原因或理由的|表示原因的连词
caution	2	5286	n.	小心	列车	灯笼				'kɒ:ʃәn	慎重|警告|警示
cautious	3	5231	adj.	谨慎的	光滑的	干燥的				'kɒ:ʃәs	小心的
cave	3	3562	n.	洞	餐桌	车票				keiv	使凹陷|凹陷|塌落|挖洞|损坏…的基础|穴
cavity	2	7556	n.	洞	玻璃	灯笼				'kæviti	空穴|腔
ceiling	3	2641	n.	天花板	温度计	小提琴				'si:liŋ	上限|顶点|顶线
celebrate	3	2019	v.	庆祝	削弱	敲门				'selibreit	举行|祝贺
cell	3	895	n.	细胞	台灯	温度	a blood cell			sel	单元|电池
cellar	3	7671	n.	地窖	灯笼	餐桌				'selә	地下室|藏酒
cement	3	6395	n.	水泥	船票	帆布				si'ment	用水泥涂|胶合|胶结剂|黏牢
censor	2	10997	n.	检查员	截面图	垃圾桶				'sensә	删改|审查|检查
cent	3	10111	n.	分	夕阳	鞋带				sent	美分
centigrade	3	27004	adj.	百分度的	带磁性的	折叠式的				'sentigreid	摄氏的|百分度
centimetre	3	8893	n.	厘米	木椅	索道				'senti,mi:tә(r)	公分
central	3	743	adj.	中央的	热闹的	浑浊的				'sentrәl	中心的|中枢的|重要的
centralize	2	16971	v.	集聚	凝结	抛掷				'sentrәlaiz	施行中央集权|集中
centre	3	327	n.	中心	座垫	课表				'sentә	中央的|中心点|中锋|位在正中的|定中心|居中|集中
century	3	605	n.	世纪	车票	玻璃				'sentʃuri	百年
ceramic	2	7807	adj.	陶瓷的	灰白的	加厚的				si'ræmik	陶瓷制品
cereal	2	6122	n.	谷类食品	冷却装置	跨海大桥				'siәriәl	谷类植物|谷类的
ceremony	3	2670	n.	典礼	木椅	台阶				'serimәni	仪式|礼节
certain	1	577	adj.	某个的	破旧的	直线的	a certain day			'sә:tәn	可靠的|必然的|无疑的|某一个的|确凿的|确定的
certainty	3	5560	n.	确定	问号	讲义				'sә:tәnti	必然的事|确实的事情|肯定
certificate	3	5237	n.	证书	灯笼	皮革				sә'tifikeit	发给证明书|用证书批准|用证书证明|证明书
chain	3	1805	n.	链	月票	问号				tʃein	囚禁|束缚|枷锁|用铁练锁住
chairman	3	1372	n.	主席	绿茶	问号				'tʃєәmәn	会长
chalk	3	9095	n.	粉笔	鞋跟	问号				tʃɒ:k	用粉笔写|白垩|记录
chamber	3	2667	n.	室	车灯	台阶				'tʃeimbә	室内的|房间|把…关在室内|枪膛|装
champion	3	2758	n.	冠军	绿茶	水闸				'tʃæmpiәn	优胜的|保卫|战士|拥护|拥护者
chance	1	613	n.	机会	样本	年鉴	a chance to learn			tʃæns. tʃɑ:ns	偶然发生|冒险|可能性|意外
channel	3	2518	n.	海峡	月票	草原				'tʃænәl	信道|在…上挖沟|引导|形成河道|航道|通道|频道
chaos	3	3727	n.	大混乱	截面图	洗衣机				'keiɒs	浑沌|混沌
chapter	3	2976	n.	章	书签	讲义				'tʃæptә	段|篇|重要章节
character	3	786	n.	角色	电源	样本	the main character			'kærәktә	个性|人物|品格|字符|性质|资格
characteristic	3	2032	n.	特性	卷轴	玫瑰				.kærәktә'ristik	指数|有特色的|特征|特性的|特有的|特色|阶
characterize	3	2859	v.	描述特征	涂抹颜料	通风散热				'kærәktәraiz	刻划…的性格|描绘…的特性
charcoal	2	7448	n.	木炭	小船	铅笔				'tʃɑ:kәul
charity	3	3287	n.	慈悲	青苔	卷轴				'tʃæriti	博爱|宽大|宽恕|慈善团体|慈善机关|施舍
charm	2	4768	n.	吸引力	洗衣机	指南针				tʃɑ:m	使陶醉|有魅力|用符咒|符咒|行魔法|迷住|魔力
charming	3	5189	adj.	迷人的	生锈的	透明的				'tʃɑ:miŋ	有吸引力的
chart	3	2743	n.	图表	草原	沙漏				tʃɑ:t	制成图表|海图
charter	2	4386	n.	特许状	马蹄铁	温度计				'tʃɑ:tә	发给特许执照|宪章|执照|特许
chase	3	3312	n.	追求	铅笔	温度				tʃeis	在…上镶嵌宝石|奔跑|狩猎|追捕|追赶|追逐|雕刻
chasm	2	13437	n.	陷窟	灯笼	绿茶				'kæzәm	裂口
chatter	2	10403	n.	饶舌	问号	车灯				'tʃætә	啁啾|啭鸣|喋喋不休|喋喋不休地谈
cheat	3	4369	n.	欺骗	电源	台阶				tʃi:t	作弊|逃脱|骗取|骗子
cheek	3	2674	n.	颊	书签	玻璃				tʃi:k	厚颜|脸蛋
cheer	3	4621	n.	愉快	树叶	小船				tʃiә	使振奋|喝彩|快活起来|振奋|欢呼
cheerful	3	7309	adj.	快活的	酸甜的	光滑的				'tʃiәful	兴高采烈的|高兴的
cheese	1	2104	n.	乳酪	渔网	水闸				tʃi:z	干酪
chemical	3	2617	n.	化学药品	跨海大桥	移动硬盘				'kemikl	化学上用的|化学的
chemist	3	9185	n.	化学家	温度计	收音机				'kemist	化学工作者|化学师|药剂师|药房
chemistry	3	4736	n.	化学	月票	索道				'kemistri	化学过程
cheque	3	31750	n.	支票	草稿	岩浆				tʃek
cherish	2	8660	v.	珍爱	分装	遮挡				'tʃeriʃ	怀有|爱护
cherry	1	5582	n.	樱桃	车厢	书架				'tʃeri	樱桃树|樱桃色
chess	3	6948	n.	国际象棋	跨海大桥	冷却装置				tʃes	雀麦
chest	3	1717	n.	胸	问号	皮革				tʃest	箱子|胸廓|胸部|衣柜
chestnut	2	8866	n.	栗子	小船	年鉴				'tʃesnʌt	栗树|栗色|栗色的
chew	3	4631	v.	咀嚼	颤动	减速				tʃu:	咀嚼物|嚼碎|细想
chicken	3	1538	n.	小鸡	座垫	灯笼				'tʃikin	鸡肉
chief	1	1446	n.	首领	草稿	贝壳				tʃi:f	主要的|主要部分|酋长|长官|领袖|首位的
childhood	1	2107	n.	孩童时期	冷却装置	跨海大桥				'tʃaildhud	儿童期
childish	1	11788	adj.	天真的	刺耳的	发亮的				'tʃaildiʃ	孩子气的
chill	3	4618	n.	寒冷	鼓槌	石灰				tʃil	使寒心|冷冻|冷漠的|变冷|失意|寒冷的|寒意
chimney	3	8321	n.	烟囱	鼓槌	列车				'tʃimni	灯罩
chin	3	3947	n.	下巴	硬币	小船				tʃin	颏
chip	2	2159	n.	屑片	索道	贝壳				tʃip	使摔倒|凿|切|削|削下屑片|削成碎片|孔屑|晶片|碎片|组件|芯片|薄片
chocolate	1	2636	n.	巧克力	调色板	洗衣机				'tʃɒkәlit	巧克力制的
choice	3	630	n.	选择	船票	列车				tʃɒis	DOS内部命令|上等的|决定批处理文件的流程|在批处理文件中|挑三拣四的|精选品|精选的|选择权
choke	3	5223	v.	窒息	削弱	延误				tʃәuk	噎|抑制|阻塞|阻气门
choose	1	600	v.	选择	加热	打印				tʃu:z	作出选择|宁愿|愿意|欲|选取
chop	3	3964	n.	肋条肉	马蹄铁	洗衣机				tʃɒp	切击|剁碎|割断|商标|戳记|排骨|砍|突然转向
chord	2	7270	n.	弦	温度	台灯				kɒ:d	和音|带|索
chorus	2	5274	n.	合唱队	收音机	截面图				'kɒ:rәs	合唱|齐声|齐声说道
Christ	2	1946	n.	基督	月票	座垫				kraist	救世主
Christian	3	1271	n.	基督徒	马蹄铁	指南针				'kristʃәn	基督教的|基督的|正派人
Christmas	1	1232	n.	圣诞节	垃圾桶	指南针				'krismәs
chronic	2	3654	adj.	慢性的	光滑的	透明的				'krɒnik	习惯性的|慢性病患者
chronicle	2	8992	n.	年代记	收音机	温度计				'krɒnikl	把…载入编年史|编年史|记录
church	1	648	n.	教堂	讲义	木椅				tʃә:tʃ	使人接受宗教仪式|教会|教堂的|礼拜
cigar	2	5696	n.	雪茄	硬币	小船				si'gɑ:
cigaret	2	36140	n.	纸烟	课表	硬币				,si^ә'ret,'si-	卷烟|香烟
cigarette	1	2111	n.	香烟	样本	鼓槌				.sigә'ret	纸烟
circle	3	1506	n.	圆周	木椅	书签				'sә:kl	围着|循环|环绕|盘旋|社交圈|范围
circuit	3	4023	n.	电路	河床	书架				'sә:kit	巡回|环道|线路
circular	3	6749	adj.	圆形的	含盐的	脆弱的				'sә:kjulә	循环的|环状的|间接的
circulate	3	5888	v.	流通	搭建	借阅				'sә:kjuleit	传播|循环
circulation	2	5384	n.	流通	讲义	月票				.sә:kju'leiʃәn	发行量|循环|环流
circumference	3	15774	n.	圆周	温度	书架				sә'kʌmfәrәns	周缘|环状面|胸围
circumstance	3	1780	n.	环境	书签	石灰				'sә:kәmstәns	事件|状况
circus	2	6045	n.	马戏团	垃圾桶	收音机				'sә:kәs	竞技场|马戏
cite	2	1932	v.	引用	排队	盘起				sait	引证|指引|表彰
citizen	3	1084	n.	公民	贝壳	铅笔				'sitizn	国民|市民
civil	3	1050	adj.	市民的	结实的	轻柔的				'sivәl	公民的|国民的|有礼貌的|民用的
civilian	3	3219	n.	平民	皮革	车灯				si'viljәn	平民的|民法专家|民用的|百姓的
civilization	3	3459	n.	文明	插座	课表				si.vilai'zeiʃәn	教化|文化|文明国家的总称
civilize	3	27624	v.	使开化	打瞌睡	做记录				'sivilaiz	使文明|变文明
clamp	2	8228	n.	夹钳	岩浆	书签				klæmp	夹紧|强加
clap	3	6723	n.	拍手	铅笔	石灰				klæp	啪地关上|拍手声|花柳病|霹雳声|鼓掌
clash	2	6143	n.	冲突	座垫	鞋带				klæʃ	使发出撞击声|对撞|抵触|撞击声
clasp	3	8998	n.	扣子	插座	帆布				klɑ:sp	扣紧|紧握|钩
classic	3	2616	n.	古典作品	跨海大桥	移动硬盘				'klæsik	古典的|大艺术家|最优秀的|杰作|第一流的
classical	3	3489	adj.	古典的	透明的	光滑的				'klæsikl	典型的|标准的|正统派的|经典的
classification	3	5891	n.	分类	草原	岩浆				.klæsifi'keiʃәn	分粒|分级
classify	3	4515	v.	分类	擦干	凝结				'klæsifai	分等|分粒|分级|归类
classmate	1	5247	n.	同班同学	售票窗口	冷却装置				'klɑ:smeit
clatter	2	13632	n.	咔嗒声	收音机	温度计				'klætә	使咔嗒咔嗒地响|发出哗啦声|哗啦声|喧闹的谈笑|嘈杂的谈笑声
claw	3	6934	n.	爪	车灯	船票				klɒ:	抓伤|挖|搜刮|用爪抓|螯
clay	3	4771	n.	泥土	铅笔	浓雾				klei	粘土|肉体|黏土
cleanliness	2	15059	n.	清洁	窗框	河床				'klenlinis	干净
clearing	2	8009	n.	清扫	问号	课表				'kliәriŋ	票据交换|票据清算|空地|结帐|结算
clearly	1	846	adv.	清楚地	偶然地	分别地				'kliәli
clerk	1	3877	n.	办事员	指南针	洗衣机				klә:k	当店员|文书|职员
clever	1	4978	adj.	聪明的	积雪的	遮光的				'klevә	精明的
client	2	1157	n.	客户	渔网	列车				'klaiәnt	委托人|客户机|客户机程序|顾客
cliff	3	4312	n.	悬崖	年鉴	铅笔				klif	绝壁
climate	1	2103	n.	气候	课表	浓雾				'klaimit	气候区|社会趋势
climax	2	10683	n.	高潮	列车	座垫				'klaimæks	层进法|极点|达到顶点|达到高潮
climb	3	1566	v.	攀登	加热	计数				klaim	上升|爬|爬升
cling	2	4605	v.	粘紧	削弱	点燃				kliŋ	坚持|紧贴|附着
clinic	2	2388	n.	诊所	车灯	沙漏				'klinik	临床|临床教学|临床科
clinical	2	2584	adj.	临床的	沉重的	结实的				'klinikәl	临证的|门诊部的
clip	2	4208	n.	修剪	灯笼	问号				klip	剪下来的东西|剪报|回形针|夹子|夹牢|痛打
cloak	3	8441	n.	斗蓬	样本	草稿				klәuk	使披斗蓬|大氅|掩护|遮掩|隐匿
clock	1	2635	n.	时钟	硬币	铅笔				klɒk	绣花样|绣花边花|计时器|记录|记录时间|记时
clockwise	2	11482	adv.	顺时针	仓促地	快速地	turn clockwise			'klɒkwaiz	顺时针方向地|顺时针方向的
closely	1	2038	adv.	接近地	偶然地	意外地				'klәusli
closet	2	3473	n.	壁橱	石灰	问号				'klɒzit	小室|把…关入小室|秘密的|空谈的
cloth	1	3540	n.	布料	卷轴	贝壳				klɒ:θ. klɒθ	布|织品
clothe	1	10775	v.	给…穿衣	追踪来源	倒车入库				klәuð	盖上|赋予
clothing	1	2650	n.	衣服	课表	鼓槌				'klәuðiŋ
clown	2	6889	n.	小丑	夕阳	草原				klaun	乡下人
club	1	1257	n.	俱乐部	截面图	洗衣机				klʌb	俱乐部的|木棍|球棒|用棍棒打|缴纳|联合起来
clue	3	3331	n.	线索	帆布	浓雾				klu:	提供线索|暗示
clumsy	3	9209	adj.	笨拙的	刺耳的	沉重的				'klʌmzi	不雅观的|粗陋的
cluster	2	3200	n.	串	鞋带	皮革				'klʌstә	丛|丛生|使聚集|成串|簇|群
clutch	2	5145	n.	抓紧	课表	草稿				klʌtʃ	一窝小鸡|抓|抓住|掌握|离合器|联轴器|踩汽车离合器踏板
coach	3	1033	n.	教练	窗帘	硬币	a football coach			kәutʃ	作指导|四轮大马车|坐马车旅行|指导|训练
coal	3	3336	n.	煤	玻璃	课表				kәul	加煤|木炭
coalition	2	2241	n.	结合体	温度计	指南针				.kәuә'liʃәn	结合|联合|联盟
coarse	3	7903	adj.	粗糙的	加厚的	热闹的				kɒ:s	下等的|粗俗的|粗略的
coast	3	2436	n.	海岸	皮革	渔网				kәust	沿海岸而行|滑坡
coastal	2	4039	adj.	海岸的	寒冷的	酸甜的				'kәustәl	沿岸的|沿海的
coat	1	2247	n.	外套	玫瑰	船票				kәut	外面覆盖|给…穿外套
cock	3	8484	n.	公鸡	问号	食堂				kɒk	使竖起|使耸立|堆成锥形小干草堆|大摇大摆地走|头目|翘起|锥形小干草堆|雄禽|龙头
code	1	1648	n.	代码	灯笼	贝壳				kәud	密码|把…编码|法典|法规
coefficient	2	5977	n.	系数	书签	螺帽				kәui'fiʃәnt
coffin	2	6258	n.	棺材	浓雾	绿茶				'kɒfin	把…装进棺材|灵柩
cognitive	2	3344	adj.	认知的	偷懒的	油腻的				'kɒgnitiv	认识的
coil	3	9217	n.	线圈	铅笔	石灰				kɒil	卷|盘绕|骚动
coin	3	4376	n.	硬币	样本	螺帽				kɒin	创造|杜撰|货币|金钱|铸币
coincidence	2	5812	n.	巧合	玫瑰	座垫				kәu'insidәns	同时发生|符合计数器
cold	1	885	adj.	寒冷的	矮小的	直线的	cold weather			kәuld	冷淡的|冷静的|完全地|寒冷|感冒
collaborate	3	6388	v.	合作	退还	订阅				kә'læbәreit	勾结|合著|通敌
collaboration	2	4176	n.	合作	鼓槌	索道				kә.læbә'ræʃәn	勾结|奸细|通敌卖国者
collar	3	4548	n.	衣领	工资	河床				'kɒlә	扭住衣领|控制|给…装上领子|颈圈
colleague	3	1518	n.	同事	螺帽	鞋跟				'kɒli:g	同僚
collection	3	1045	n.	收集	台灯	硬币				kә'lekʃәn	募捐|收藏品|收集品|标本|采集
collective	3	3342	adj.	集体的	无效的	斜向的				kә'leiktiv	共同的|聚集的|集合的
collide	2	7588	v.	碰撞	抛掷	缝补				kә'laid	互撞|抵触
collision	3	5633	n.	碰撞	车厢	草稿				kә'liʒәn	冲突|抵触
colonel	3	6593	n.	陆军上校	移动硬盘	冷却装置				'kә:nәl	长官
colonial	2	3321	adj.	殖民的	透明的	遮光的				kә'lәunjәl	殖民地居民|殖民地的
colonist	2	9569	n.	殖民地居民	售票窗口	移动硬盘				'kɒlәnist	移民
colony	3	3673	n.	殖民地	调色板	洗衣机				'kɒlәni	移民区|移民队|菌丛|菌落
color	1	697	n.	颜色	树叶	硬币				'kʌlә	使脸红|变色|外貌|把…涂上颜色|歪曲|粉饰|面色|颜料
column	3	2074	n.	专栏	皮革	硬币				'kɒlәm	列|圆柱|柱形图|柱形物|纵队
comb	3	7329	n.	头梳	肩膀	草原				kәum	梳头发|梳毛|涌起|鸡冠
combat	2	3412	n.	争斗	车灯	铅笔				'kɒmbæt	与…战斗|与…斗争|战斗
combination	3	1808	n.	组合	课表	餐桌				.kɒmbi'neiʃәn	合并|组合图|联合
combine	3	1448	v.	联合	延误	奔跑				kәm'bain	结合|联合收割机
combustion	2	9802	n.	燃烧	皮革	毛毯				kәm'bʌstʃәn	骚动
comedy	3	3216	n.	喜剧	讲义	肩膀				'kɒmidi	有趣的事情
comfort	3	2928	n.	舒适	月票	课表				'kʌmfәt	安慰|安慰者
comfortable	3	1701	adj.	舒服的	矮小的	寒冷的				'kʌmfәtәbl	盖被|轻松的
command	3	2378	n.	命令	工资	灯笼				kә'mɑ:nd	DOS外部命令|司令部|启动新的命令处理器|指令|指挥|控制|部队
commander	3	2355	n.	司令官	指南针	垃圾桶				kә'mɑ:ndә	指挥官
commend	2	10548	v.	嘉奖	折返	凝结				kә'mend	委托给|推荐
commentary	2	5032	n.	注释	岩浆	树叶				'kɒmәntәri	评注|评论|说明
commerce	3	4647	n.	商业	窗帘	树叶				'kɒmә:s	商务|贸易
commercial	3	1027	adj.	商业的	潮湿的	发霉的				kә'mә:ʃәl	商业广告节目|商品化的|商用的
commission	3	2379	n.	委任状	马蹄铁	垃圾桶				kә'miʃәn	任官令|佣金|使服役|委任|委托|委托制作|所委职责|所托之事|犯
commit	3	1394	v.	犯下	染红	褪色	commit a crime			kә'mit	使承担义务|做|委托|把…交托给|指派…作战|犯|犯罪
committee	3	1428	n.	委员会	马蹄铁	垃圾桶				kә'miti
commodity	2	4581	n.	农产品	洗衣机	温度计				kә'mɒditi	商品|日用品|有用的物品|货物
common	3	710	adj.	通常的	陡峭的	防水的				'kɒmәn	公共的|公用块|共同的|通俗的
commonly	3	3755	adv.	一般	立刻	分别				'kɒmәnli	普通|通常
commonplace	2	8669	n.	寻常事	小提琴	调色板				'kɒmәnpleis	平凡的|普通的|普通的东西|老生常谈
commonsense	2	21690	adj.	有常识的	半透明的	不均匀的				,kɔmәn'sens	一望而知的|明明白白的
commonwealth	2	14121	n.	共和国	洗衣机	收音机				'kɔmәnwelθ	国民整体|联邦
communicate	3	2672	v.	显露	折返	弯腰				kә'mju:nikeit	传达|感染|通讯
communication	3	1250	n.	交流	鼓槌	草稿				kә.mju:ni'keiʃәn	交通|通信|通讯
communism	3	7085	n.	共产主义	售票窗口	移动硬盘				'kɒmjunizm
communist	3	5543	n.	共产主义者	移动硬盘	跨海大桥				'kɒmjunist	共产主义的|共产党员|共产党的
community	3	296	n.	社区	船票	食堂	the local community			kә'mju:niti	公众|共同体|共有|社会
commute	2	6867	v.	交换	扭动	退还				kә'mju:t	代偿|减轻|折偿|经常乘车来往
compact	2	6203	adj.	紧凑的	光滑的	无效的				kәm'pækt	使紧密结合|压缩|变坚实|简洁的|紧密的
companion	3	3547	n.	朋友	河床	月票				kәm'pænjәn	升降口围罩|指南|陪伴
comparable	3	4639	adj.	可比较的	半透明的	可溶解的				'kɒmpәrәbl	比得上的
comparative	3	6267	adj.	比较的	透明的	沉重的				kәm'pærәtiv	对手|相对的
comparatively	1	10073	adv.	比较地	快速地	横向地				kәm'pærәtivli	相对地
comparison	1	2166	n.	比较	水闸	列车				kәm'pærisn	对比|对照|比喻
compass	3	7958	n.	指南针	截面图	马蹄铁				'kʌmpәs	包围|图谋|理解|范围|达到|音域
compatibility	2	12951	n.	兼容性	指南针	马蹄铁				kәm.pætә'biliti
compatible	2	7017	adj.	能共处的	半透明的	带磁性的				kәm'pætәbl	兼容的|可并立的|相容的|适合的
compatriot	2	15497	n.	同国人	调色板	温度计				kәm'pætriәt	同国的|同胞的
compel	3	4449	v.	强迫	传染	奔跑				kәm'pel	迫使
compensation	2	3796	n.	补偿	船票	列车				.kɒmpen'seiʃәn	代偿|工资|赔偿金
competence	2	5191	n.	胜任	灯泡	鼓槌				'kɒmpitәns	活性|职称|能力
competent	3	5797	adj.	能干的	狭窄的	防水的				'kɒmpitәnt	授权的|有效的|有权的|胜任的|足够的
competition	3	1345	n.	竞争	岩浆	沙漏				.kɒmpi'tiʃәn	比赛|竞赛|竞销
competitive	3	2307	adj.	竞争的	轻柔的	生锈的				kәm'petitiv
competitor	2	3259	n.	竞争者	截面图	指南针				kәm'petitә	竞争对手
complain	3	1859	v.	抱怨	拆开	溶解				kәm'plein	抗议|控诉
complaint	3	2325	n.	诉苦	木椅	石灰				kәm'pleint	抱怨|控诉|病|陈诉
complete	3	1207	adj.	完全的	偷懒的	酸甜的				kәm'pli:t	使圆满|十足的|完工|完成|完成的
completely	3	1169	adv.	完全地	快速地	意外地				kәm'pli:tli	十分地|圆满地
completion	2	5019	n.	完成	河床	树叶				kәm'pli:ʃәn	完井|完工|结束
complex	3	1598	adj.	复杂的	直线的	无效的	a complex system			kәm'pleks	情结|组合的|络合物|综合体
complexity	2	3757	n.	复杂	夕阳	台灯				kәm'pleksiti	复杂性|复杂的事物
complicate	3	5983	v.	弄复杂	打瞌睡	做记录				'kɒmplikeit	使恶化|使错综|变复杂
complicated	3	2750	adj.	复杂的	寒冷的	直线的				'kɒmplikeitid	并发的
complication	2	4995	n.	复杂化	洗衣机	收音机				.kɒmpli'keiʃәn	复杂情况|并发病|并发症
compliment	2	7568	n.	称赞	树叶	电源				'kɒmplimәnt	恭维|敬意|褒扬
comply	2	4637	v.	顺从	盘起	弯腰				kәm'plai	依从|承诺|照做|遵守
compose	3	3379	v.	组成	计数	拆开				kәm'pәuz	作曲|使平静|写作|创作|排字|编写
composer	2	4999	n.	作曲家	截面图	垃圾桶				kәm'pәuzә	作家|调停者
composite	2	6741	adj.	合成的	含盐的	破旧的				kәm'pɒzit	合成物|复合材料|混合成的|菊科|菊科的
composition	3	3000	n.	作文	螺帽	灯笼				kɒmpә'ziʃәn	创作|成分|组成
compound	3	3428	n.	混合物	调色板	洗衣机				kәm'paund	使化合|使复合|化合|化合物|化合的|和解|复合的|复合词|妥协|混合的|院子
comprehend	2	6899	v.	理解	校准	旋转				.kɒmpri'hend	包括
comprehension	3	7826	n.	理解	渔网	肩膀				.kɒmpri'henʃәn	包含
compress	3	9510	v.	压缩	擦干	计数				kәm'pres	压紧|压缩程序|受压缩小
compression	2	8364	n.	压缩	硬币	样本				kәm'preʃәn	压紧
comprise	3	4392	v.	包含	削弱	凝结				kәm'praiz	构成
compromise	3	3751	n.	妥协	窗帘	闪电				'kɒmprәmaiz	危害|和解|妥协处理|折中|折中方案
compulsory	2	12735	adj.	被强制的	折叠式的	半透明的				kәm'pʌlsәri	义务的|强制的|强迫的
compute	3	7824	v.	计算	折返	跳跃				kәm'pju:t	估算
comrade	3	7425	n.	同志	问号	青苔				'kɒmreid	伙伴
concede	2	4192	v.	承认	抛掷	颤动				kәn'si:d	让步|退让
conceit	2	17757	n.	自负	贝壳	书架				kәn'si:t	狂妄|空想
conceive	2	4169	v.	构思	敲门	染红				kәn'si:v	怀孕|认为
concentrated	2	10098	adj.	集中的	破旧的	无效的				'kɒnsәntreitid	浓的|浓缩的
concentration	3	2752	n.	集中	窗帘	灯笼				.kɒnsәn'treiʃәn	专心|浓度|浓缩
conception	2	4636	n.	观念	索道	鞋跟				kɒn'sepʃәn	受孕|妊娠|概念
concern	3	717	n.	担忧	皮革	索道	a safety concern			kәn'sә:n	与…有关|使担心|使挂念|关心|忧虑
concerning	3	3395	prep.	关于	源自	紧靠				kәn'sә:niŋ
concert	3	2515	n.	音乐会	指南针	小提琴				'kɒnsәt	一致|协力|协调|和声|美国北卡罗来纳州I网
concession	2	5001	n.	特许	绿茶	课表				kәn'seʃәn	核准|特殊|认可|让步|许可
concise	2	15935	adj.	简洁的	无效的	发霉的				kәn'sais	简明的
conclude	3	1670	v.	结束	排队	加热				kәn'klu:d	作结论|推断
conclusion	3	1666	n.	结论	餐桌	硬币				kәn'klu:ʒәn	推论|结尾|缔结
condemn	3	4138	v.	判刑	眨眼	借阅				kәn'dem	定罪|宣告有罪|谴责|责备
condense	3	13674	v.	使浓缩	做记录	打瞌睡				kәn'dens	使压缩|凝结|浓缩|缩短
condition	3	629	n.	条件	台阶	餐桌	a working condition			kәn'diʃәn	以…为条件|使健康|使适应|决定|情况
conductor	3	5912	n.	领导者	小提琴	调色板				kәn'dʌktә	向导|售票员|导体|指挥者
confer	2	7144	v.	授予	擦亮	卸货				kәn'fә:	协商|带来
conference	3	965	n.	会议	草原	餐桌				'kɒnfәrәns	协商会|讨论会
confess	3	3950	v.	承认	点燃	跳跃				kәn'fes	供认|坦白|忏悔
confidence	3	1870	n.	信心	台灯	鼓槌				'kɒnfidәns	可靠
confident	3	2866	adj.	有信心的	不均匀的	半透明的				'kɒnfidәnt	有把握的
confidential	2	7010	adj.	机密的	褶皱的	直线的				.kɒnfi'denʃәl	易于信任他人的|秘密件|获他人信赖的
configuration	2	6153	n.	结构	青苔	窗帘				kәn.figju'reiʃәn	外形|表面配置|配置
confirmation	2	5360	n.	证实	月票	车灯				.kɒnfә'meiʃәn	批准|确认|证明
conform	2	6957	v.	使一致	打瞌睡	做记录				kәn'fɒ:m	一致|使符合|使遵守|符合|适应
conformity	2	11474	n.	遵照	鼓槌	草稿				kәn'fɒ:miti	一致|相似|符合度|适合
confront	2	2415	v.	使面对	打瞌睡	做记录				kәn'frʌnt	使对质|对抗|对证|比较|遭遇
confrontation	2	4459	n.	对抗	硬币	帆布				.kɔnfrʌn'teiʃәn	对质|面对
confuse	3	3518	v.	使混乱	打瞌睡	做记录				kәn'fju:z	使困惑|使狼狈|混淆
confusion	3	3335	n.	混乱	毛毯	车票				kәn'fju:ʒәn	含混|无秩序|混淆
congest	2		v.	使充满	打瞌睡	做记录				kәn'dʒest	使充血|使拥塞|充塞|充血|拥挤
congratulate	3	8361	v.	祝贺	借阅	退还				kәn'grætʃәleit	庆贺
congratulation	3	23287	n.	祝贺	台灯	鞋带				kәn.grætʃә'leiʃәn	恭喜
congress	3	638	n.	国会	帆布	河床				'kɒŋgres	会合|会议|讨论会
conjunction	3	7557	n.	连接词	收音机	温度计				kәn'dʒʌŋkʃәn	合取|结合|联合
connection	3	1421	n.	连接	台阶	温度				kә'nekʃәn	关系|前后关系
conquer	3	6737	v.	克服	着陆	伸展				'kɒŋkә	征服|得胜|战胜
conqueror	2	16027	n.	征服者	洗衣机	垃圾桶				'kɒŋkәrә	胜利者
conquest	3	7652	n.	战胜	课表	车厢				'kɒŋkwest	征服|战利品|获得|赢得
conscience	3	4641	n.	良心	闪电	台阶				'kɒnʃәns	正义感|道德感
conscious	3	3845	adj.	有意识的	可溶解的	半透明的				'kɒnʃәs	清醒的|知觉的|觉察的
consciousness	3	3224	n.	意识	青苔	贝壳				'kɒnʃәsnis	清醒|知觉|自觉
consecutive	2	4845	adj.	连续的	遮光的	浑浊的				kәn'sekjutiv	联贯的|连接的
consensus	2	3317	n.	合意	鞋带	车灯				kәn'sensәs	一致|同感
consent	3	4391	n.	同意	灯泡	书签				kәn'sent	许可|赞同
consequent	2	14817	n.	结果	年鉴	书签				'kɒnsikwәnt	作为结果的|合乎逻辑的|随后发生的事情
consequently	3	4363	adv.	所以	相继	斜着				'kɒnsikwәntli
conservation	3	2820	n.	保护	水闸	肩膀				.kɒnsә'veiʃәn	保存
conservative	3	1837	adj.	保守的	浑浊的	轻柔的				kәn'sә:vәtiv	保存剂|守旧的|有保存力的|防腐剂
consider	3	394	v.	考虑	削弱	盘起	consider an offer			kәn'sidŋ	思考|认为
considerate	3	17092	adj.	体贴的	矮小的	热闹的				kәn'sidәrit	体谅的|考虑周到的
consideration	3	2487	n.	考虑	课表	温度				kәn.sidә'reiʃәn	原因|思考|报酬
consist	3	2190	v.	组成	点燃	遮挡				kәn'sist	一致|存在于
consistently	2	3596	adv.	坚固	分别	宁愿					一致|坚实|始终如一|相容地|连贯
console	2	9160	v.	安慰	颤动	溶解				kәn'sәul	控制台|藉慰
consolidate	2	7157	v.	巩固	种植	折返				kәn'sɒlideit	使联合|合并计算|统一
conspicuous	2	9384	adj.	显著的	发霉的	陡峭的				kәn'spikjuәs	出众的|显眼的
constituent	2	5746	n.	成分	铅笔	插座				kәn'stitjuәnt	构成物|构成的|组织的|选举的|选民
constitute	2	2887	v.	构成	缝补	褪色				kәn'stitjut	任命|构造|组成
constitution	3	3917	n.	构成	书架	岩浆				.kɒnsti'tju:ʃәn	体格|体质|宪法|组织|结构
constrain	2	7740	v.	强迫	分装	扎紧				kәn'strein	关押|限制
construction	3	1415	n.	建造	台灯	帆布				kәn'strʌkʃәn	建筑|建筑物|施工|构造
consul	2	19215	n.	领事	鼓槌	食堂				'kɒnsәl	执政官
consult	3	3591	v.	商讨	减速	擦亮				kәn'sʌlt	会诊|协商|向…请教|商量|查阅|考虑
consultancy	2	22915	n.	商量	电源	台灯					与…商量|会诊|协商|咨询|咨询业务|咨询服务|找看病|查阅|磋商|考虑|请教
consultant	2	2480	n.	顾问	硬币	木椅				kәn'sʌltәnt	征询意见者|顾问医师
consumer	3	1052	n.	消费者	垃圾桶	调色板				kәn'sju:mә	用户
consumption	3	3146	n.	消费	台阶	车灯				kәn'sʌmpʃәn	消耗量|消费量|痨病|耗量
contact	3	1480	n.	联系	车票	鞋带				'kɒntækt	交际|使接触|接触|熟人
container	3	3361	n.	容器	硬币	窗框				kәn'teinә	贮存箱|集装箱
contaminate	2	7402	v.	弄污	溶解	分装				kәn'tæmineit	弄脏|毒害|污染
contamination	2	6525	n.	污染	灯笼	河床				kәn.tæmi'neiʃәn	污物|沾污
contemplate	2	4802	v.	注视	卸货	点燃				'kɒntempleit	冥思苦想|沉思|盘算
contempt	3	6277	n.	轻视	小船	木椅				kәn'tempt	侮辱|藐视|轻蔑
contemptuous	2	16734	adj.	轻蔑的	油腻的	蓬松的				kәn'temptʃuәs	瞧不起人的|鄙视的
contend	2	3552	v.	奋斗	折返	收割				kәn'tend	为…斗争|斗争|竞争
content	3	1732	n.	内容	书架	渔网				kәn'tent	使…安心|使…满足|意义|满意的|满足|满足的|要旨
contest	3	3062	n.	竞赛	玫瑰	书架				'kɒntest	争取|争论|争辩|竞争
context	2	1427	n.	上下文	洗衣机	温度计				'kɒntekst	来龙去脉|背景
continent	3	4022	n.	大陆	车厢	铅笔				'kɒntinәnt	洲|自制的
continental	2	8947	adj.	大陆的	结实的	昂贵的				.kɒnti'nentl	欧洲大陆人|洲的
continual	3	10050	adj.	持续不断的	不均匀的	半透明的				kәn'tinjuәl	继续的|连续的
continue	3	293	v.	继续	扭动	退还				kәn'tinju:	使延长|使继续|延续|延长
continuous	3	3422	adj.	连续的	刺耳的	斜向的				kәn'tinjuәs	继续的|连续不断的
contradiction	3	5451	n.	反驳	沙漏	青苔				.kɒntrә'dikʃәn	否认|矛盾
contradictory	2	7435	adj.	反驳的	直线的	昂贵的				.kɒntrә'diktәri	反对的|对立物|抗辩的|矛盾因素
contrary	3	5495	adj.	相反的	发亮的	偷懒的				'kɒntrәri	对立的|对立面|相反|相反地|矛盾的
contribution	1	1776	n.	捐助	窗帘	闪电				.kɒntri'bju:ʃәn	捐助之物|捐款|补助品|贡献
contrive	2	15323	v.	发明	加热	擦干				kәn'traiv	图谋|设计
contrived	2	18969	adj.	人造的	潮湿的	平滑的				kәn'traivd	不自然的|勉强的
control	1	432	v.	控制	翻译	缝补	control the speed			kәn'trәul	克制|抑制|控制器|操纵|操纵装置|管理
controversy	2	2876	n.	论争	石灰	玻璃				'kɒntrәvә:si	争吵|争论|论战|辩论
convene	2	7816	v.	集合	缩短	延误				kәn'vi:n	召唤|召集|聚集
convenience	3	4892	n.	方便	窗框	铅笔				kә'vi:njәns	便利的事物|方便的时候
convention	3	2472	n.	大会	草稿	窗框				kәn'venʃәn	协定|惯例|约定
conventional	3	2554	adj.	传统的	密封的	直线的				kәn'venʃәnl	习惯的|常规的|惯例的|约定的
converge	2	8179	v.	聚合	绕行	收割				kәn'vә:dʒ	使集合|集中于一点
converse	2	11468	n.	相反的事物	冷却装置	售票窗口				kәn'vә:s	交谈|倒|相反的|谈话|逆向|逆向的|颠倒的
conversely	3	8066	adv.	相反	悄声	立刻					反|反题|逆|颠倒
conversion	3	4664	n.	转变	座垫	书签				kәn'vә:ʃәn	换位法|改变宗教信仰|转换
convey	3	3756	v.	传达	弯腰	校准				kәn'vei	搬运|转让|运输
convict	2	3678	n.	囚犯	样本	沙漏				kәn'vikt	使知罪|宣告有罪|罪犯
conviction	2	3066	n.	定罪	肩膀	座垫				kәn'vikʃәn	信服|判罪|坚信|证明有罪
convince	3	2039	v.	说服	传染	催促				kәn'vins	使人认识错误|使信服|使相信|使确信
convincing	2	6135	adj.	使人信服的	带磁性的	可溶解的				kәn'vinsiŋ	令人心悦诚服的|有力的
cooperate	3	4015	v.	合作	旋转	褪色				kәu'ɒpәreit	协力|配合
cooperative	2	4249	adj.	合作的	偷懒的	蓬松的				kәu'ɔpәrәtiv	合作社的
cope	3	3198	v.	竞争	凝结	校准				kәup	应付|长袍
copper	3	5053	n.	铜	石灰	车票				'kɒpә	警察|铜C
cord	3	4314	n.	绳索	年鉴	车厢				kɒ:d	带|束缚|索
cordial	3	14433	n.	兴奋剂	温度计	调色板				'kɒ:djәl	有兴奋作用的|热忱的|补品|诚恳的
core	3	1954	n.	核心	车厢	沙漏	the core issue			kɒ:	内核|挖…的核|果心|核心网|要点
corn	3	2448	n.	玉蜀黍	收音机	调色板				kɒ:n	使成颗粒|腌|谷类|谷粒|鸡眼
corporate	2	1579	adj.	公司的	昂贵的	无效的				'kɒ:pәrit	合伙的|团体的|法人的|社团的
corporation	3	2602	n.	公司	车票	台灯				.kɒ:pә'reiʃәn	合作|法人|法人团体|社团
corps	2	6050	n.	军	列车	河床				kɒ:	体|兵种|团|对|物体|部队|队
correct	1	1794	adj.	正确的	矮小的	浑浊的				kә'rekt	合适的|改正|订正
correction	3	5966	n.	订正	车票	索道				kә'rekʃәn	改正|改正的地方|校正
correctly	2	4364	adv.	对	早先	远远				kә'rektli	恰当|正确|端正|符合|符合一般性准则|符合行为准则
correlate	2	5266	n.	相关物	指南针	小提琴				'kɒrәleit	使有相互关系|有相互关系的东西|相关
correlation	2	3502	n.	相互关系	售票窗口	跨海大桥				.kɒrә'leiʃәn	关联|相关|联系
correspondence	2	5961	n.	相符	插座	船票				.kɒri'spɒndәns	信件|对应|相对|通信
correspondent	3	2934	n.	通讯记者	跨海大桥	售票窗口				.kɒri'spɒndәnt	代理商行|代理银行|客户|通信者
corresponding	3	7426	adj.	相当的	褶皱的	酸甜的				.kɒri'spɒndiŋ	一致的|对应|通信的
corridor	3	3474	n.	走廊	讲义	鞋跟				'kɒridɒ:	人口密集地带|回廊
corrode	2	19273	v.	使腐蚀	做记录	打瞌睡				kә'rәud	侵蚀|破坏|被侵蚀|起腐蚀作用
corrosion	2	13900	n.	腐蚀	浓雾	电源				kә'rәuʒәn	侵蚀|腐蚀产生的物质|铁锈|锈
corrupt	2	5850	adj.	腐败的	狭窄的	直线的				kә'rʌpt	使恶化|使腐烂|堕落|腐烂|腐蚀|讹误充斥的|贪污的
cosmic	2	5978	adj.	宇宙的	发霉的	直线的				'kɒzmik	宇宙航行的|无限的|有秩序的
cosmos	2	8156	n.	宇宙	玻璃	灯泡				'kɔzmɔs	和谐|大波斯菊|秩序
costly	3	4286	adj.	昂贵的	密封的	狭窄的				'kɒstli	奢华的|费用大的
costume	2	4152	n.	装束	肩膀	草原				'kɒstju:m	服装
cottage	3	4765	n.	小屋	贝壳	夕阳				'kɒtidʒ	茅舍
cotton	1	3136	n.	棉花	电源	问号				'kɒtn	和谐|有好感|理解
couch	2	3375	n.	长沙发	截面图	小提琴				kautʃ	卧榻|横躺|睡椅|表达|蹲伏|躺下
cough	1	6157	n.	咳嗽	浓雾	鞋跟				kɒf	咳出
council	3	2612	n.	会议	鞋带	毛毯				'kaunsәl	委员会
counsel	2	3418	n.	商议	毛毯	夕阳				'kaunsәl	劝告|忠告|法律顾问
counseling	2	3399	n.	咨询服务	跨海大桥	冷却装置				'kaunsәliŋ
count	3	1331	v.	计算	旋转	折返				kaunt	伯爵|合计|视为|计数
counter	3	2830	n.	计算器	马蹄铁	洗衣机				'kauntә	反方向地|反方向的|柜台|相反地|相反的|筹码|计数器|计数字|计算者
counteract	2	12113	v.	抵消	扎紧	溶解				.kauntә'rækt	中和|抵抗|抵销|阻碍
counterpart	2	3816	n.	副本	岩浆	闪电				'kauntәpɑ:t	复本|正副二份中之一|相应物|配对物
county	3	1516	n.	县	闪电	螺帽				'kaunti	郡
couple	1	531	n.	夫妻	讲义	帆布	a married couple			'kʌpl	使成双|使成婚|夫妇|对|成婚|把…联系起来|数个|结合|连接
courage	3	3324	n.	勇气	工资	温度				'kʌridʒ	胆量
courageous	2	8170	adj.	勇敢的	结实的	灰白的				kә'reidʒәs	大胆的|有胆量的
course	3	418	n.	课程	沙漏	鞋跟	take a course			kɒ:s	一道菜|跑|路线|过程|追|道路
court	3	541	n.	法院	窗框	岩浆	appear in court			kɒ:t	奉承|庭院|招致|求爱|献殷勤|追求
courteous	2	14858	adj.	彬彬有礼	带磁性的	半透明的				'kә:tjәs	谦恭的
courtesy	2	5380	n.	礼貌	卷轴	台灯				'kә:tisi	优待|好意|恩惠|谦恭
cousin	3	2714	n.	堂兄弟姊妹	移动硬盘	冷却装置				'kʌzәn	同辈表亲或堂亲|表兄弟姊妹
cow	3	3078	n.	母牛	浓雾	树叶				kau	威胁|母兽
coward	3	11476	n.	懦弱的人	跨海大桥	售票窗口				'kauәd	胆小的人
cozy	2	7168	adj.	舒适的	蓬松的	狭窄的				'kәuzi	以假话使安心|保暖罩|安逸的|惬意的|舒适的座位
crab	2	5100	n.	螃蟹	书签	月票				kræb	使偏航|偏航|发牢骚|抱怨|捕蟹|沙果|破坏|脾气乖戾的人
crack	3	3008	n.	裂缝	窗框	鞋跟				kræk	发出爆裂声|啪地一声|爆裂|爆裂声|第一流的|裂开
cradle	2	8639	n.	摇篮	鞋带	草稿				'kreidl	刈割|发祥地|孩提时代|抚育|放在摇篮内
craft	3	2839	n.	技艺	渔网	问号				kræft	手艺|精心制作|诡计
crane	3	8390	n.	鹤	餐桌	书架				krein	伸颈|伸颈看|起重机|起重机起吊|迟疑
crank	2	8650	adj.	不稳的	无效的	防水的				kræŋk	奇想|易怒的|曲柄|脾气暴燥的|装曲柄|转动曲柄
crash	3	2837	n.	哗啦声	收音机	洗衣机				kræʃ	坠毁|崩溃|撞碎|猛撞|破碎|粗布|速成的
crawl	3	3836	n.	爬行	沙漏	草稿				krɒ:l	养鱼池|匍匐而行
crazy	3	1803	adj.	发狂的	结实的	油腻的				'kreizi	狂热的
cream	3	2008	n.	乳酪	卷轴	窗帘				kri:m	乳油|乳皮|乳膏|奶油|霜|面霜
creative	3	2050	adj.	有创造力的	不均匀的	半透明的				kri:'eitiv	产生的|创作的
creature	3	2353	n.	人	食堂	台灯				'kri:tʃә	创造物|动物|生物
credential	2	6165	n.	国书	岩浆	树叶				kri'denʃәl	凭据|凭证|证书|证明书
creep	3	5099	n.	爬	样本	窗框				kri:p	徐行|潜行|蔓延|蠕动
crew	3	1706	n.	全体人员	售票窗口	冷却装置				kru:	一群人|全体队员|的过去式
cricket	3	8382	n.	蟋蟀	树叶	青苔				'krikit	板球
crime	3	828	n.	犯罪	车灯	夕阳				kraim	罪|罪恶|罪行
criminal	3	1953	n.	罪犯	电源	台灯				'kriminәl	刑事|刑事的|有罪的|犯了罪的|犯人
cripple	3	9401	n.	跛者	小船	河床				'kripl	使成残废|使跛|削弱|残废|残废的|跛的
crippling	2	14100	adj.	严重的	陡峭的	褶皱的	crippling debts			'kripliŋ	临界的|断裂|曲折|极限的
crisis	3	1206	n.	危机	树叶	渔网				'kraisis	临界|危象|危险期|极期|紧要关头|骤退
crisp	2	6194	adj.	脆的	干燥	耐热				krisp	拳曲|新鲜的|松脆物|活泼的|烘脆|起皱
criteria	2	2574	n.	标准	台灯	列车				krai'tiәriә	条件
critic	3	1355	n.	批评家	小提琴	收音机				'kritik	鉴定家
criticism	3	2093	n.	批评	书架	鞋带				'kritisizm	批判|评论|非难
criticize	3	2550	v.	批评	着陆	翻译				'kritisaiz	吹毛求疵|非难
crooked	2	8300	adj.	弯曲的	透明的	加厚的				'krukid	歪的|邪恶的
crop	3	2461	n.	农作物	收音机	垃圾桶				krɒp	产量|修剪|平头|收割|收获|种植|裁剪
cross	3	1391	v.	穿过	眨眼	抛掷	cross the road			krɒs	交叉|交叉的|交叉路|十字架|十字架形物件|十字标|杂交|横过|生气的|相反的|磨难|越过
crow	3	8402	n.	啼叫	绿茶	卷轴				krәu	乌鸦|报晓|撬棍|鸡鸣
crowd	3	1270	n.	群众	讲义	年鉴				kraud	一伙人|拥挤|挤满|挤进
crown	3	5097	n.	王冠	渔网	草原				kraun	使成王|加冕|居…之顶|王权|顶点
crucial	3	2397	adj.	决定性的	折叠式的	带磁性的				'kru:ʃәl	严厉的|决断的|十字形的|定局的|重要的
crude	3	5015	adj.	天然的	无效的	光滑的				kru:d	天然的物质|未成熟的|粗糙的|粗鲁的
cruel	3	4762	adj.	残酷的	微凉的	密封的				'kru:әl	令人极痛苦的|残忍的
cruelty	2	8337	n.	残酷	绿茶	树叶				'kru:әlti	残忍|残酷行为|虐待|野蛮
cruise	2	4681	n.	巡航	台灯	餐桌				kru:z	巡弋|漫游
crush	3	4311	n.	压碎	车灯	石灰				krʌʃ	压破|塞|弄皱|征服|挤|榨出|粉碎|群众|被压碎|起皱|迷恋
crust	3	5659	n.	外壳	车厢	船票				krʌst	坚硬外皮|盖以硬皮|结硬皮|面包皮
crystal	3	3574	n.	水晶	列车	草原				'kristl	水晶一样的|水晶的|水晶装饰品|结晶|透明的
cube	3	5725	n.	立方体	温度计	指南针				kju:b	立方
cubic	3	7772	adj.	立方体的	带磁性的	不均匀的				'kju:bik	立方的
cuckoo	2	21814	n.	杜鹃鸟	垃圾桶	小提琴				'kuku:	布谷鸟
cucumber	3	8294	n.	黄瓜	窗帘	鼓槌				'kju:kәmbә	胡瓜
cue	3	4874	n.	提示	螺帽	插座				kju:	尾接指令|线索|给…暗示
culminate	2	7686	v.	到绝顶	做记录	打瞌睡				'kʌlmineit	使到绝顶|使达到高潮|达于极点|达到高潮
culture	3	611	n.	文化	月票	河床				'kʌltʃә	修养|培养|耕种
cunning	3	12813	adj.	狡猾的	积雪的	发亮的				'kʌniŋ	可爱的|巧妙的|熟练的|狡猾的的|狡诈的
cupboard	3	9358	n.	食橱	鞋跟	夕阳				'kʌpbɒ:d	碗柜|餐具柜
curative	2	23109	adj.	治病的	蓬松的	沉重的				'kjurәtiv	有疗效的|治疗法|药物
curb	2	6733	n.	抑制	灯泡	草稿				kә:b	勒住|勒马绳|束缚|边石
cure	3	4579	n.	治疗	玫瑰	小船				kjuә	使硫化|加工处理|受治疗|改正|治愈|治疗法|腌制|被加工处理|被硫化
curiosity	3	4518	n.	好奇心	洗衣机	收音机				.kjuәri'ɒsiti	新奇的事物|珍品
curious	3	3112	adj.	好奇的	寒冷的	潮湿的				'kjuәriәs	古怪的|求知的
curl	3	5151	n.	拳曲	年鉴	灯笼				kә:l	弄卷|弯曲|鬈发
curly	2	9234	adj.	拳曲的	浑浊的	斜向的				'kә:li	卷毛的|弯曲的
currency	2	3738	n.	货币	书签	木椅				'kʌrәnsi	流通|货币型|通用|通货
current	3	652	adj.	当前的	陡峭的	轻柔的	the current plan			'kʌrәnt	流|流行的|流通的|涌流|现在的|趋势
currently	2	1700	adv.	现在	初次	分别				'kʌrәntli	一般|当前|普通
curriculum	2	2077	n.	课程	车票	石灰				kә'rikjulәm	学程
curse	3	5761	n.	咒骂	渔网	索道				kә:s	诅咒
curt	2	18407	adj.	简略的	偷懒的	浑浊的				kә:t	生硬的|简短的
curtain	3	3622	n.	帐	食堂	铅笔				'kә:tәn	幕|窗帘|装帘子于|遮蔽
curve	3	3462	n.	曲线	渔网	木椅				kә:v	使弯曲|弯|弯曲|成曲形|曲线球
cushion	3	6893	n.	垫子	帆布	插座				'kuʃәn	加垫褥|掩盖|橡皮软垫|缓冲
custom	3	2993	n.	习惯	帆布	书架				'kʌstәm	定制|定制的|海关|自定义|风俗
customary	2	8505	adj.	习惯的	干燥的	弯曲的				'kʌstәmәri	惯常的|通常的
customer	3	1098	n.	消费者	小提琴	垃圾桶				'kʌstәmә	顾客
cutter	2	9379	n.	裁剪者	指南针	垃圾桶				'kʌtә	刀具|切刀|切割器|切割者|切胶机|剪切机
cycle	3	2220	n.	周期	工资	鼓槌				'saikl	一段时间|使循环|使轮转|循环|整套|环路|自行车|轮转|骑自行车
cylinder	2	7075	n.	圆筒	树叶	卷轴				'silindә	圆筒状物|柱面|汽缸
cynical	2	7052	adj.	愤世嫉俗的	半透明的	可溶解的				'sinikәl	冷嘲的|讽刺的
daily	1	1483	adj.	每日的	发霉的	透明的				'deili	日常地|日常的|日报|每日地
dairy	3	5750	n.	牛奶公司	冷却装置	跨海大桥				'dєәri	乳品店|乳牛场
dam	3	4399	n.	水坝	绿茶	课表				dæm	控制|直接存取法|筑坝|障碍
damn	2	4414	n.	一点	岩浆	夕阳				dæm	丝毫|指责|罚…下地狱|证明…有罪|诅咒|该死|该死的|谴责|骂…该死
damp	3	5562	n.	潮湿	月票	样本				dæmp	使潮湿|使阻尼|变潮湿|抑止|湿气|潮湿的|衰减
danger	1	1546	n.	危险	窗框	课表				'deindʒә	危机|危险物|威胁
dangerous	1	1457	adj.	危险的	油腻的	寒冷的				'deindʒәrәs	危害的
dare	3	3348	n.	挑战	玫瑰	车票				dєә	大胆|挑动|敢|胆敢
daring	3	9273	adj.	大胆的	透明的	刺耳的				'dєәriŋ
darling	1	6421	n.	亲爱的	截面图	小提琴				'dɑ:liŋ	可爱的|可爱的人|可爱的物
dash	3	6336	n.	冲撞	索道	台灯				dæʃ	使沮丧|使猛撞|使破灭|搀和|泼溅|猛冲|短跑|破折号
data	1	559	n.	数据	鼓槌	绿茶				'deitә	DOS内部命令|资料
datum	2	28458	n.	论据	样本	石灰				'deitәm	已知数|材料|资料
dawn	3	4004	n.	破晓	石灰	河床				dɒ:n	黎明
daylight	1	5997	n.	白昼	车厢	台灯				'deilait	享有日光|使沐浴于日光|日光
dazzle	2	12418	v.	眼花	绕行	弯腰				'dæzl	炫耀|耀眼
deadly	1	3513	adj.	致命的	沉重的	陡峭的				'dedli	如死一般地|致死的|非常
deaf	1	6755	adj.	聋的	耐磨	透明				def
deafen	2	28547	v.	使聋	凝结	染红				'defәn	变聋
deal	3	674	n.	交易	车厢	渔网	make a deal			di:l	买卖|做生意|分配|协定|发牌|处理|应付|数量|松木板|给予
dealer	2	2575	n.	经销商	马蹄铁	洗衣机				'di:lә	交易员|商人|贩卖商
dean	2	4946	n.	院长	螺帽	书签				di:n	主持牧师|外交团长|学院院长|教务长
death	1	417	n.	死亡	肩膀	问号				deθ
debate	3	1082	n.	辩论	沙漏	螺帽				di'beit	争论|讨论
debt	3	1871	n.	债务	船票	螺帽				det	借款|欠款|罪过
decade	3	730	n.	十年	绿茶	闪电				'dekeid	十
decay	3	7931	n.	衰退	电源	水闸				di'kei	腐败
deceit	3	15761	n.	欺骗	温度	水闸				di'si:t	诈骗|谎言
deceive	3	8388	v.	欺骗	缩短	旋转				di'si:v	行骗
decent	3	3878	adj.	有分寸的	不均匀的	折叠式的				'di:sәnt	大方的|得体的
deceptive	2	11485	adj.	迷惑的	防水的	潮湿的				di'septiv	欺诈的|虚伪的
decidedly	2	8222	adv.	决定了	悄悄地	仓促地				di'saididli	坚决|明显|明确|显然|显而易见|果断|毫无疑问
decimal	2	24527	adj.	十进位的	带磁性的	半透明的				'desimәl	十进制|小数|小数点|小数的
decision	3	479	n.	决定	河床	样本				di'siʒәn	决心|决断|判定
decisive	2	6316	adj.	决定性的	可溶解的	折叠式的				di'saisiv	坚定的|果断的
deck	3	2788	n.	甲板	石灰	河床				dek	打扮|纸牌背面图案|行李仓|装甲板|装饰
declaration	2	5595	n.	宣告	玻璃	铅笔				.deklә'reiʃәn	宣布|说明
declare	3	1736	v.	宣布	褪色	扭动				di'klєә	声明|断言|申报
decompose	2	15704	v.	分解	卸货	传染				.di:kәm'pәuz	腐烂
decorate	3	4327	v.	装饰	收割	猜测				'dekәreit
decorative	2	6658	adj.	装饰性的	带磁性的	半透明的				'dekәreitiv
decrease	3	3370	n.	减少	列车	问号				'di:kri:s	减少量
decree	2	8412	n.	法令	螺帽	座垫				di'kri:	判决|发布命令|天意|颁布
deduct	2	11281	v.	扣除	凝结	延误				di'dʌkt	减去|折扣
deed	3	5766	n.	行为	帆布	鼓槌				di:d	契约|实行|立契转让
deem	2	4554	v.	认为	计数	弯腰				di:m	相信
deepen	3	6730	v.	深化	传染	折返				'dipәn	使加深|使强烈
deer	3	2911	n.	鹿	沙漏	水闸				diә
default	2	7415	n.	违约	玫瑰	岩浆				di'fɒ:lt	不履行责任|拖欠|疏怠职责|缺席|缺省值|默认|默认值
defeat	3	3326	n.	败北	树叶	窗帘				di'fi:t	使落空|击败|失败
defect	3	5946	n.	缺点	台阶	温度				di'fekt	缺损|缺陷
defence	3	21674	n.	防卫	年鉴	硬币				di'fens	辩护|防卫设备
defend	3	1750	v.	保卫	减速	奔跑				di'fend	为…答辩|作…的辩护律师|辩护|防卫|防护
defendant	2	3356	n.	被告	毛毯	鞋跟				di'fendәnt	被告方
deferential	2	20111	adj.	恭敬的	灰白的	微凉的				.defә'renʃәl	输精管的
deficiency	2	6360	n.	缺乏	灯泡	硬币				di'fiʃәnsi	不足
deficient	2	12804	adj.	不足的	防水的	透明的				di'fiʃәnt	不充分的|有缺陷的
deficit	2	2403	n.	赤字	餐桌	硬币				'defisit	不足额|短缺
define	3	1210	v.	定义	着陆	借阅				di'fain	使明确|规定
definite	3	6780	adj.	明确的	矮小的	结实的				'definit	一定的|确切的
definitely	3	1991	adv.	明确无疑地	直截了当	横向地				'definitli	清楚地
definition	3	2110	n.	定义	月票	夕阳				.defi'niʃәn	清晰度|精确度
deflect	2	9591	v.	转移	借阅	遮挡				di'flekt	使偏斜|偏斜
deflection	2	19819	n.	歪斜	书签	木椅				di'flekʃәn	偏|偏向|偏离|偏转|波
deform	2	23023	v.	使残缺	打瞌睡	做记录				di'fɒ:m	使变形|变形
deformation	2	18247	n.	损形	浓雾	石灰				.di:fɒ:'meiʃәn	变丑|变形|形变|畸形
defy	2	5583	v.	藐视	传染	减速				di'fai	使落空|挑战|挑衅
degenerate	2	16007	adj.	堕落的	热闹的	无效的				di'dʒenәreit	使变质|使退化|堕落|退化
degradation	2	7764	n.	降格	电源	车票				.degrә'deiʃәn	堕落|退化|降级
degrade	2	8440	v.	降级	着陆	折返				di'greid	退化
degree	3	789	n.	学位	台阶	餐桌	earn a degree			di'gri:	度|度数|程度
delay	3	3105	n.	耽搁	插座	书架				di'lei	延时|延迟|迟滞
delegate	3	5227	n.	代表	鼓槌	树叶				'deligeit	委派…为代表
delegation	3	5697	n.	代表团	调色板	截面图				.deli'geiʃәn	代表的地位|委任|委托|派遣|派遣代表团
delete	1	8051	v.	删除	伸展	搭建				di'li:t
deliberate	3	6343	adj.	深思熟虑的	不均匀的	带磁性的				di'libәrәt	从容的|仔细考虑|故意的
deliberately	3	4592	adv.	故意地	快速地	悄悄地				di'libәrәtli
delicacy	2	11228	n.	细软	月票	食堂				'delikәsi	娇弱|娇气|微妙|棘手|灵巧|灵敏|精美的食品|精致
delicate	3	3787	adj.	细致优雅的	半透明的	不均匀的				'delikәt	微妙的|柔弱的|美味的
delicious	1	4985	adj.	美味的	透明的	静止的				di'liʃәs
delight	3	4890	n.	高兴	河床	车灯				di'lait	乐于|使高兴|愉快|感到高兴
delivery	3	2804	n.	递送	车厢	树叶				di'livәri	交付|交货|交货额|分娩|引渡
delusion	2	10894	n.	迷惑	石灰	问号				di'lu:ʒәn	妄想|欺瞒|错觉
democracy	3	1502	n.	民主政治	售票窗口	冷却装置				di'mɒkrәsi	民主|民主主义|民主政体
democratic	3	853	adj.	民主的	沉重的	油腻的				.demә'krætik	平民的|民主政体的
demography	2	21130	n.	人口统计学	冷却装置	售票窗口				di:'mɒgrәfi	人口学
denial	2	4743	n.	否认	河床	玻璃				di'naiәl	否定|拒绝接受
denote	2	9748	v.	指示	传染	遮挡				di'nәut	表示
denounce	2	5987	v.	告发	敲门	凝结				di'nauns	抨击|斥责|谴责
dentist	2	6301	n.	牙科医生	跨海大桥	移动硬盘				'dentist	牙医师
deny	3	1406	v.	否认	订阅	抛掷				di'nai	拒绝
depart	3	4829	v.	离开	伸展	校准				di'pɑ:t	出发|去世|背离|违反
department	3	1198	n.	部门	窗框	车厢				di'pɑ:tmәnt	机关|科|系|部
departure	3	3867	n.	离开	样本	电源				di'pɑ:tʃә	偏离|出发|启运|违背
dependant	2	36947	n.	家眷	渔网	问号				di'pendәnt	侍从|受赡养人|家庭负担|食客
dependent	3	3201	n.	依赖他人者	售票窗口	移动硬盘				di'pendәnt	从属的|依赖的
deploy	2	4495	v.	展开	旋转	加热				di'plɒi	配置
deportation	2	11709	n.	驱逐出境	冷却装置	售票窗口				.di:pɒ:'teiʃәn	放逐|递解出境|驱逐
deposit	3	4692	n.	存款	车厢	温度				di'pɒzit	堆积|堆积物|存放|定金|沉淀
deposition	2	7312	n.	免职	书签	年鉴				.depә'ziʃәn	作证|沉淀|沉积
depress	3	11421	v.	使沮丧	做记录	打瞌睡				di'pres	使萧条|压低|推下|降低
depression	3	2095	n.	不景气	洗衣机	指南针				di'preʃәn	俯角|凹|压低|抑郁|沮丧|洼地|消沉|窝|衰退|阻抑
deprive	2	6202	v.	剥夺	弯腰	传染				di'praiv	使丧失|夺去
depth	3	2555	n.	深度	青苔	皮革				depθ	深处|深奥
deputy	3	2568	n.	副手	电源	草稿				'depjuti	代理人
derivation	2	20388	n.	推论	食堂	船票				.deri'veiʃәn	推导|来历|衍化|诱导
descend	3	4006	v.	下降	计数	弯腰				di'send	世代相传|屈尊|袭击
descendant	2	6138	n.	后裔	窗框	螺帽				di'sendәnt	下降的|传下的|子孙
descent	2	5454	n.	降落	绿茶	年鉴				di'sent	下降|世代|侵袭|家系|血统
description	3	2171	n.	描述	台灯	食堂				di'skripʃәn	品名种类|种类|说明|说明书|货物名称
desert	3	2196	n.	沙漠	窗框	月票				'dezәt. di'sә:t	不毛的|功劳|应得的赏罚|擅离|放弃|沙漠的|逃掉|遗弃
deserve	3	2224	v.	该得到	打瞌睡	做记录				di'zә:v	值得|应得报答
design	3	834	v.	设计	打印	凝结	design a circuit			di'zain	企图|图样|方案|计划
designate	2	5240	v.	指定	凝结	延误				'dezigneit	已选出而未上任的|指明|称呼
desirable	3	5313	adj.	令人想望的	带磁性的	可溶解的				di'zairәbl	可取的
desire	3	1551	n.	欲望	窗框	小船				di'zaiә	想要|渴望|要求|请求
desolate	2	12016	adj.	荒凉的	矮小的	轻柔的				'desәlәt
despair	3	5427	n.	绝望	青苔	问号				di'spєә	失望
despatch	2	41259	v.	派遣	削弱	弯腰				di'spætʃ
desperate	3	3091	adj.	不顾一切的	半透明的	不均匀的				'despәrәt	令人绝望的|危急的|极渴望的
desperately	2	4450	adv.	拼命地	悄悄地	快速地				'despәrәtli	极度地|绝望地
despise	3	9016	v.	轻视	点燃	扭动				di'spaiz
despite	3	742	prep.	尽管	源自	比着	despite the rain			di'spait	憎恨|虽然|轻视
dessert	2	4269	n.	餐后甜点	售票窗口	冷却装置				di'zә:t
destine	2	6906	v.	注定	拆开	抛掷				'destin	预定
destiny	2	5162	n.	命运	玫瑰	岩浆				'destini	定数
destroy	3	1418	v.	破坏	颤动	分装				di'strɒi	毁坏|消灭
destruction	3	2685	n.	破坏	玻璃	铅笔				di'strʌkʃәn	毁灭
destructive	3	5818	adj.	毁灭性的	不均匀的	可溶解的				di'strʌktiv	有害的|毁坏的|破坏的
detach	2	10420	v.	使分离	打瞌睡	做记录				di'tætʃ	分离|分遣|卸下|摘下
detail	3	997	n.	细节	鞋带	车灯				'di:teil	画详图|详情|详细数据|详述|选派
detain	2	7558	v.	扣留	填满	眨眼				di'tein	扣押|拘留|留住|耽搁
detective	2	3793	n.	侦探	船票	书签				di'tektiv	侦探的
detector	2	5477	n.	发现者	收音机	截面图				di'tektә	检波器|检测器|检验器
determination	3	3846	n.	决心	草原	毛毯				di.tә:mi'neiʃәn	判定|果断|测定
deviate	2	13796	v.	脱离	减速	拆开				'di:vieit	使偏离|偏离|脱离常规的|脱离常规的人
devil	3	4907	n.	魔鬼	毛毯	贝壳				'devәl	戏弄|折磨
devise	3	4960	v.	设计	绕行	扭动				di'vaiz	发明|图谋|遗赠|遗赠给
devote	3	3225	v.	投入于	做记录	打瞌睡				di'vәut	献身
devotion	2	6466	n.	热爱	绿茶	石灰				di'vәuʃәn	投入
devour	2	8478	v.	吞食	敲门	借阅				di'vauә	吞没|挥霍
dew	3	14536	n.	露珠	鼓槌	课表				dju:	沾湿|结露水|露水
diagnose	2	3832	v.	诊断	弯腰	颤动				'daiәgnәuz
diagnostic	2	6657	adj.	诊断的	热闹的	寒冷的				daiәg'nɒstik	有助于诊断的|特征的|病的征候|诊断|诊断法
diagram	3	7324	n.	图表	车灯	工资				'daiәɡræm	图解
dial	3	6092	n.	刻度盘	温度计	调色板				'daiәl	拨|转盘|钟面
dialect	3	10722	n.	方言	浓雾	岩浆				'daiәlekt	同源语
dialog	3	16198	n.	会话	台阶	插座				'daiәlɒg	对话
diameter	3	5253	n.	直径	窗框	帆布				dai'æmitә	径|直经
diamond	3	4044	n.	钻石	问号	座垫				'daiәmәnd	菱形
diary	3	4334	n.	日记	卷轴	座垫				'daiәri	日记簿
dictate	3	4933	v.	听写	扭动	卸货				'dikteit	使听写|口授|口述|命令|指令|指挥
dictation	3	21756	n.	听写	工资	灯泡				dik'teiʃәn	口述|命令
dictator	2	6740	n.	命令者	洗衣机	截面图				'dikteitә	独裁者
diesel	2	6468	n.	内燃机	洗衣机	小提琴				'di:zәl	柴油|柴油机
diet	3	2139	n.	日常饮食	移动硬盘	跨海大桥				'daiәt	忌食|照规定饮食|议会
differ	3	2990	v.	不一致	打瞌睡	做记录				'difә	不同|差异
difference	1	496	n.	差异	水闸	年鉴				'difәrәns	不同|差分
difficulty	1	1686	n.	困难	样本	问号				'difikәlti	难点
diffuse	2	12366	v.	散播	折返	擦干				di'fju:z	传播|弥漫的|散开的
digest	3	9447	n.	文摘	窗帘	座垫				di'dʒest	摘要|消化|理解
digital	3	2356	adj.	数字显示的	折叠式的	半透明的				'didʒitәl	数字|数字仪表|数字式|数字式电子表|数字的
dignity	2	4100	n.	尊严	座垫	树叶				'digniti	高位|高贵
dilemma	2	4118	n.	困境	水闸	座垫				di'lemә	窘境
diligence	2	14741	n.	勤奋	岩浆	鞋带				'dilidʒәns
diligent	3	14139	adj.	勤勉的	直线的	酸甜的				'dilidʒәnt	用功的
dilute	2	9506	v.	冲淡	借阅	撕破				dai'lju:t	淡的|稀释|稀释的
dim	3	5733	adj.	暗淡的	干燥的	轻柔的				dim	使暗淡|数据解释模块|模糊的
dimension	3	2420	n.	尺寸	水闸	台阶				dai'menʃәn	标出尺寸|次元|维数|面积
dine	2	7360	v.	用正餐	打瞌睡	做记录				dain	宴请|进餐
dioxide	2	5712	n.	二氧化物	售票窗口	冷却装置				dai'ɒksaid
dip	3	4532	v.	浸	削弱	传染				dip	分布式输入输出系统|双列直插式组件|双排直插封装|把伸入|涉猎|舀取|降下
diploma	2	8453	n.	文凭	贝壳	台灯				di'plәumә	毕业证书
diplomatic	2	3940	adj.	外交的	积雪的	蓬松的				.diplә'mætik	外交上的|文献上的|老练的
direct	3	1478	adj.	直接的	光滑的	发亮的				di'rekt	命令|坦白的|导演|指导|指挥|指示|直接地
direction	3	928	n.	方向	列车	浓雾				di'rekʃәn	指导|流向|趋势
directly	3	1139	adv.	直接地	悄悄地	意外地				di'rektli, dai'rektli	一|一当…就|径直地|正好地|直截了当地|直接的|直率地|立即|马上
director	3	510	n.	导演	皮革	问号	the film director			di'rektә	主管|寻向偶极子|指挥仪|董事
directory	2	8211	n.	目录	食堂	鼓槌				di'rektәri	工商名录|指南
dirt	1	2737	n.	污垢	闪电	月票				dә:t	泥土
disable	3	11005	v.	使失去能力	剪断绳索	通风散热				dis'eibl	使无效|使无资格|使残废|关闭|禁止
disadvantage	3	6291	n.	缺点	皮革	鞋跟				.disәd'vɑ:ntidʒ	不利|坏处
disagree	3	2679	v.	不一致	打瞌睡	做记录				.disә'gri:	不同意|不适宜|争执|抵触
disagreement	2	5117	n.	不合	卷轴	螺帽				.disә'gri:mәnt	不一致|不同意|争论|陪审团的意见不一
disappear	3	1578	v.	消失	奔跑	减速				.disә'piә	不见
disappearance	2	6530	n.	看不见	调色板	洗衣机				.disә'piәrәns	失踪|消失
disappoint	3	8204	v.	使失望	打瞌睡	做记录				.disә'pɒint
disapproval	2	10369	n.	不赞成	温度计	收音机				.disә'pru:vәl
disapprove	1	10671	v.	不赞成	打瞌睡	做记录				.disә'pru:v
disaster	3	2321	n.	灾祸	贝壳	窗框				di'zɑ:stә	不幸|彻底失败
disastrous	2	7241	adj.	损失惨重的	可溶解的	不均匀的				di'zɑ:strәs	悲伤的
discard	3	5416	v.	丢弃	扎紧	擦干				dis'kɑ:d	垫牌|抛弃
discern	2	7711	v.	辨别	擦亮	减速				di'zә:n	了解|看清楚
discharge	3	6214	v.	卸下	着陆	搭建				dis'tʃɑ:dʒ	卸货|履行|拔染|放出|放电|流出|解雇
discipline	3	2278	n.	训练	插座	灯泡				'disiplin	惩罚|纪律
disclose	3	4420	v.	揭露	削弱	奔跑				dis'klәuz	公开|揭发|透露
discontented	2	25337	adj.	不满意的	折叠式的	带磁性的				.diskәn'tentid
discourse	2	3253	n.	谈话	车厢	树叶				'diskɒ:s	演讲|讲述
discover	3	956	v.	发现	借阅	催促				dis'kʌvә	找到|暴露
discovery	3	2227	n.	发现	食堂	夕阳				dis'kʌvәri	发觉|被发现的事物|要求告知
discrepancy	2	6872	n.	不符合	指南针	截面图				dis'krepәnsi	不相符之处|不符值|偏差值|差异
discrimination	3	3167	n.	差别	食堂	餐桌				dis.krimi'neiʃәn	岐视|辨别力|鉴别
discussion	3	1041	n.	讨论	玻璃	毛毯				dis'kʌʃәn
disease	3	775	n.	疾病	卷轴	闪电				di'zi:z	弊病|病
disgrace	2	10352	n.	耻辱	闪电	列车				dis'greis	不名誉|使受耻辱|使失体面
disguise	3	7364	n.	假面目	小提琴	马蹄铁				dis'gaiz	假装|隐瞒
disgust	3	7464	n.	厌恶	贝壳	石灰				dis'gʌst	令人厌恶|使作呕|嫌恶
dishonour	3	22127	n.	不名誉	指南针	截面图				dis'ɔnә	不光彩|事|使丢脸|使丧失名誉|使人丢脸的人|使受耻辱|奸污|拒付|拒收|无法偿付|耻辱
disillusion	2	15275	n.	觉醒	窗帘	河床				.disi'lu:ʒәn	使幻想破灭|使醒悟|幻灭
disillusioned	2	19439	adj.	理想破灭的	半透明的	不均匀的					大失所望的|幻想破灭了的|醒悟了的
disk	3	3761	n.	圆盘	灯泡	台阶				disk	磁盘
dislike	3	6813	n.	嫌恶	窗框	列车				dis'laik	不喜欢|讨厌
dismay	2	9018	n.	沮丧	台灯	硬币				dis'mei	使惊愕|使气馁
dismiss	3	2802	v.	解散	旋转	借阅				dis'mis	开除|解职
disobedience	2	14049	n.	不服从	收音机	马蹄铁				.disә'bi:djәns	不孝|违反
disorder	3	2368	n.	杂乱	鞋跟	水闸				dis'ɒ:dә	使失调|扰乱|混乱
disorient	2	23395	v.	使失去方向	涂抹颜料	剪断绳索				dis'ɒ:rient	使迷惑
dispatch	2	7363	v.	派遣	分装	拆开				dis'pætʃ	急件|调度
dispense	2	8334	v.	分发	撕破	旋转				dis'pens	分配|特许|豁免
disperse	2	7421	v.	分散	收割	减速				dis'pә:s	传播|分散的|散开
displacement	2	9099	n.	换置	插座	年鉴				dis'pleismәnt	取代|移位|移动|顶替展开法
displease	3	19965	v.	使不愉快	倒车入库	追踪来源				dis'pli:z	使生气
disposal	3	5580	n.	丢掉	讲义	鞋跟				dis'pәuzәl	处理|处置|布置|排列|销毁
dispose	3	6900	v.	处理	猜测	校准				dis'pәuz	处置|布置|排列
disposition	2	7219	n.	性情	工资	车灯				.dispә'ziʃәn	处理|处置|布置|素因
disproportionate	2	10266	adj.	不成比例的	可溶解的	不均匀的				.disprә'pɒ:ʃәnit
dispute	3	2705	n.	争论	木椅	问号				dis'pju:t
disregard	2	9174	n.	忽视	玫瑰	螺帽				.disri'gɑ:d	不顾|漠视
disruptive	2	8450	adj.	分裂的	微凉的	酸甜的				dis'rʌptiv	中断的|击穿的|破坏的
dissatisfaction	2	8530	n.	不满	电源	温度				'dis.sætis'fækʃәn	不平
dissatisfy	3		v.	使感觉不满	倒车入库	追踪来源				dis'sætisfai	不满足
disservice	2	15185	n.	伤害	草稿	年鉴				dis'sә:vis	帮倒忙的行为
dissipate	2	9775	v.	散失	染红	延误				'disipeit	放荡|浪费|消散|驱散
dissolve	3	4295	v.	溶解	擦亮	种植				di'zɒlv	解散
distant	3	2630	adj.	远的	耐热	干燥				'distәnt	疏远的|远期的
distil	2	17042	v.	蒸馏	填满	延误					提取…的精华|渗出|滴下|用蒸馏法提取
distinction	3	2921	n.	区别	渔网	闪电				dis'tiŋkʃәn
distinctive	2	4723	adj.	有特色的	带磁性的	半透明的				di'stiŋktiv	出众的
distinctly	2	8031	adv.	显然地	仓促地	横向地				dis'tiŋktli	明显地|清楚地
distinguish	3	3246	v.	区别	点燃	退还				dis'tiŋgwiʃ	辨别
distortion	2	7511	n.	扭曲	卷轴	木椅				dis'tɒ:ʃәn	变形|失真|曲解|畸变
distract	2	4498	v.	转移	收割	翻译				dis'trækt	使发狂|分心
distress	3	5194	n.	苦恼	浓雾	铅笔				di'stres	亏本出售的|使苦恼|痛苦|贫困
distribution	3	2373	n.	分配	沙漏	岩浆				.distrә'bju:ʃәn	分布
district	3	1266	n.	区域	肩膀	列车				'distrikt	地区|地方|地段
disturb	3	4565	v.	扰乱	着陆	卸货				dis'tә:b	使不安|妨碍|滋扰
disturbance	2	6265	n.	扰乱	样本	车灯				dis'tә:bәns	不安|失调|干扰|忧虑|扰动
ditch	3	6890	n.	沟渠	书架	问号				ditʃ	在…开沟|开沟
dive	3	5121	n.	潜水	课表	毛毯				daiv	俯冲|把…突然伸入|猛冲|跳水
diverge	2	13852	v.	分歧	填满	校准				dai'vә:dʒ	使岔开|岔开
diversify	2	8552	v.	使多样化	剪断绳索	涂抹颜料				dai'vә:sifai	使变化
diversion	2	7508	n.	转移	帆布	闪电				dai'vә:ʒәn	转向
divert	2	5673	v.	转移	伸展	搭建				dai'vә:t	使欢娱
divide	1	1942	v.	分开	排队	卸货				di'vaid	分|分水岭|分裂|分配|除
divine	2	4052	adj.	神的	耐热	透明				di'vain	神圣的|神学家|非凡的
division	3	1849	n.	部门	铅笔	沙漏	the rail division			di'viʒәn	分|分开|师|部分|除法
divorce	3	2978	n.	离婚	窗框	硬币				di'vɒ:s	与…离婚
dizzy	2	8740	adj.	晕眩的	含盐的	防水的				'dizi	使晕眩|眼花缭乱的
dock	3	4912	n.	码头	书签	车票				dɒk	使进港|使靠码头|剪短|尾巴的骨肉部分|船坞|被告席|进港
doctrine	2	3746	n.	教条	硬币	草原				'dɒktrin	学说
document	3	1389	n.	文件	卷轴	电源				'dɒkjumәnt	为…引证|公文|文档|证明
documentary	2	4222	n.	记录片	垃圾桶	温度计				.dɒkju'mentәri	文件的
domain	2	3627	n.	领域	木椅	青苔				dәu'mein	产业|区域|域|支配命令|范围|领土
dome	2	5005	n.	圆顶	餐桌	船票				dәum	加圆顶|成圆顶状
domestic	3	1547	adj.	家庭的	发霉的	含盐的				dәu'mestik	国内的|家用的|驯养的
dominant	2	3174	adj.	占优势的	折叠式的	可溶解的				'dɒminәnt	优性的|支配的|显性的
dominate	3	2312	v.	支配	盘起	校准				'dɒmineit	占优势
donkey	1	9477	n.	驴子	月票	草稿				'dɒŋki	笨蛋|辅助发动机|辅助泵|顽固者
doom	2	7469	n.	厄运	窗帘	年鉴				du:m	不幸|判决|命中注定|宣告|死亡|法律
dorm	3	8314	n.	宿舍	硬币	岩浆				dɒ:m
dormant	2	11487	adj.	睡眠状态的	带磁性的	可溶解的				'dɒ:mәnt	不活动的|休止的|休眠的|静止的
dormitory	3	10947	n.	宿舍	课表	电源				'dɒ:mitәri
dose	3	3523	n.	剂量	船票	问号				dәus	医治|服用量|服药|给药
dot	1	4480	n.	点	食堂	草稿				dɒt	作小点记号|加小点于|圆点|嫁妆|小东西|小数点|打上点
doubt	3	1906	n.	怀疑	贝壳	螺帽				daut	不信|疑惑
doubtful	3	9015	adj.	可疑的	轻柔的	直线的				'dautful	不明确的|怀疑的|有疑问的|未确的|疑心的
doubtless	3	12222	adj.	无疑的	昂贵的	酸甜的				'dautlis	无疑地|确定地|确定的
dove	2	7715	n.	鸽子	草原	树叶				dʌv	的过去式
downstairs	1	5467	n.	楼下	皮革	索道				'daun'stєәz	在楼下|楼下的
downturn	2	8416	n.	衰退	卷轴	台灯				'dauntә:n	下降趋势|低迷时期
downward	3	8257	adj.	向下的	褶皱的	弯曲的				'daunwәd
dozen	1	1194	num.	十二个	四十万	十三	a dozen eggs			'dʌzn	一打的|打
draft	3	2624	n.	气流	沙漏	车灯				dræft. drɑ:ft	征兵|汇票|草案|草稿|起草
drag	3	2127	n.	拖	年鉴	沙漏				dræg	拖动|拖拉|拖累|沉重缓慢地走
dragon	3	5085	n.	龙	课表	年鉴				'drægәn	凶恶严厉的监护人|凶恶的人|凶暴的人
drain	3	3601	n.	排水沟	收音机	垃圾桶				drein	喝光|排出|排水|流干|消耗|耗尽
drainage	2	7695	n.	排水	餐桌	讲义				'dreinidʒ	导液|引流
drama	3	2631	n.	戏剧	水闸	木椅				'drɑ:mә	戏剧艺术
dramatic	3	2119	adj.	戏剧性的	不均匀的	半透明的				drә'mætik	生动的
drastic	2	8118	adj.	激烈的	结实的	热闹的				'dræstik	剧烈的|峻泻药
drawback	2	8563	n.	缺点	毛毯	鼓槌				'drɒ:bæk	退款|退税
drawer	3	4212	n.	抽屉	书签	帆布				'drɒ:ә	开票人
drawing	3	2521	n.	图画	书架	鞋跟				'drɒ:iŋ	制图|拉|绘图
dread	3	9181	n.	恐惧	玻璃	座垫				dred	可怕的|可怕的人|可怖的|害怕
dreadful	2	9280	adj.	可怕的	积雪的	破旧的				'dredful
dream	3	990	n.	梦	河床	渔网				dri:m	做梦|想象|愿望|梦想|空想
drift	3	3599	n.	漂流物	垃圾桶	截面图				drift	动向|漂流
drill	3	4760	n.	钻孔机	洗衣机	温度计				dril	播种机|粗斜纹布|训练|钻子|钻孔
drip	3	6019	n.	水滴	贝壳	木椅				drip	滴下
drop	3	690	v.	下降	退还	翻译	prices may drop			drɒp	丢失|使滴下|分接点|微量|投入|投入点|掉下|接入点|放下|滴|空投|落下|遗漏
drought	3	5353	n.	干旱	河床	列车				draut	缺乏
drown	3	4927	v.	淹死	着陆	种植				draun	把…淹死|淹没
drug	3	461	n.	药物	车厢	玫瑰	test a drug			drʌg	使服麻醉药|使麻木|吸毒|药|麻药|麻醉药
drum	3	4116	n.	鼓	船票	灯泡				drʌm	作鼓声|击鼓|打鼓奏出|磁鼓|鼓声
drunk	3	3701	adj.	喝醉了的	半透明的	折叠式的				drʌŋk	的过去式
dubious	2	7599	adj.	可疑的	酸甜的	轻柔的				'dju:biәs	不确定的
duck	3	3521	n.	鸭子	车厢	月票				dʌk	没入水中|猛按…入水|躲避|闪避
due	3	1796	adj.	到期的	结实的	防水的	the bill is due			dju:	应付款|应付的|应得的|应得的东西|约定的
duke	2	11516	n.	公爵	灯泡	窗帘				dju:k
dull	3	5094	adj.	钝的	干燥	耐热				dʌl	使迟钝|使阴暗|减少|变迟钝|呆滞的|无趣的|缓和|阴暗的
dully	2	22466	adv.	钝地	独自	迟早				'dʌli	不清楚地|迟钝地
dumb	3	4659	adj.	哑的	耐热	透明				dʌm	不说话的|无声音的
dump	3	3636	n.	垃圾场	马蹄铁	指南针				dʌmp	倒垃圾|倾倒|倾卸|倾销|倾销商品|切断电源|转储|转出
duplicate	2	9237	n.	副本	鞋带	车厢				'dju:plikeit	二重的|使加倍|复制|复制品|复制的|复本
durable	3	7949	adj.	持久的	遮光的	直线的				'djurәbl	耐用的
dusk	3	7212	n.	薄暮	问号	课表				dʌsk	傍晚|微暗|微暗的|黄昏
dust	3	2263	n.	灰尘	小船	灯泡				dʌst	化为粉末|土|尘埃|弄成粉末|拂去灰尘|撒|粉末|花粉|骚乱
duty	3	1752	n.	责任	木椅	卷轴				'dju:ti	关税|尊敬|职务|职责
dwarf	2	6855	n.	矮子	草原	渔网				dwɒ:f	侏儒|变矮小
dwell	2	7180	v.	居住	打印	凝结				dwel	存在
dwelling	3	8213	n.	住处	草稿	工资				'dweliŋ	住房
dye	3	8956	n.	颜料	木椅	书签				dai	染|染料|染色|被着色
dying	3	4582	adj.	垂死的	寒冷的	刺耳的				'daiiŋ	临终的|快要死的
dynamic	3	3978	adj.	动态的	生锈的	静止的				dai'næmik	不断变化的|动力|动力的|动态|有力的|有活力的
dynamical	2	28387	adj.	动力的	微凉的	矮小的				dai'næmikәl	动力|动力学的|动态|动态的|原动力|有力的|有生气的|机能上的|精悍的|能动的
dynamo	2	20306	n.	发电机	收音机	洗衣机				'dainәmәu	电机
eager	3	3123	adj.	热心的	矮小的	蓬松的				'i:gә	渴望的|热望的
eagle	3	45890	n.	鹰	小船	样本				'i:gl	鹰状标饰
earn	1	1305	v.	赚得	溶解	褪色				ә:n	博得|欧州科学研究网|获得
earnest	3	7000	n.	定金	渔网	台阶				'ә:nist	热心的|认真|认真的|诚挚|重要的
earnings	2	2918	n.	所赚的钱	冷却装置	售票窗口				'ә:niŋ	工资|收入|收益|盈余
earthenware	2	19779	n.	陶器	问号	讲义				'ә:θәnweә	土器
earthquake	3	4261	n.	地震	绿茶	餐桌				'ә:θkweik
ease	3	3229	n.	安乐	玻璃	车票				i:z	使安乐|使安心|减轻|安逸|悠闲|放松|灵活地移动
easily	1	1211	adv.	容易地	悄悄地	偶然地				'i:zili	流利地|轻易地
eastern	1	1503	adj.	东部的	含盐的	沉重的				'i:stәn	东方人|东方的|东正教徒|向东的|自东的
eastward	2	14236	n.	朝东方向	移动硬盘	冷却装置				'i:stwәd	向东|向东方的
eccentric	2	8531	n.	怪人	沙漏	温度				ik'sentrik	不同圆心的|偏心圆|反常的|古怪的
echo	3	3424	n.	回声	树叶	书签				'ekәu	DOS批处理命令|反射|发回声|回显|回波|回音|摹仿|重复|随声附和
eclipse	2	7609	n.	日食	毛毯	夕阳				i'klips	使黯然失色|引起日食|引起月食|月食|消失
ecology	2	6425	n.	生态学	收音机	马蹄铁				i:'kɒlәdʒi	社会生态学
economic	3	453	adj.	经济的	遮光的	酸甜的				.i:kә'nɒmik	实用的|经济上的|节省的
economical	3	11250	adj.	节俭的	陡峭的	弯曲的				.i:kә'nɒmikәl	合算的|经济的|节约的
economically	2	4883	adv.	节约地	悄悄地	偶然地				i:kә'nɔmikәli	不浪费地|在经济上|在经济学上|节俭地|节省地
economics	3	3186	n.	经济学	调色板	截面图				.i:kә'nɒmiks
economy	3	645	n.	经济	问号	河床				i'kɒnәmi	整体|理财|节约
ecosystem	2	4528	n.	生态系统	售票窗口	移动硬盘				'i:kәu.sistәm	生态系
edge	3	977	n.	边缘	草原	鞋跟				edʒ	优势|使锐利|刀刃|尖锐|挤进|缓缓移动|镶边
edible	2	10611	n.	食品	玫瑰	绿茶				'edibl	可食用的|食物
edit	2	4253	v.	编辑	缝补	缩短				'edit	DOS外部命令|修订|剪辑|编校
edition	3	3155	n.	版本	鼓槌	年鉴				i'diʃәn	版|翻版
editor	3	1385	n.	编辑	皮革	渔网				'editә	主笔|编者|编辑器|编辑装置
editorial	3	5008	n.	社论	灯笼	鞋带				.edi'tɒ:riәl	主笔的|社论的|编辑的|评论
educate	1	3033	v.	教育	颤动	撕破				'edjukeit	培养|训练
education	1	376	n.	教育	车票	皮革				.edju'keiʃәn	教育学|训练
effect	3	427	n.	影响	贝壳	座垫	the effect on health			i'fekt	印象|完成|实行|引起|效果|结果
efficiency	3	3047	n.	效率	皮革	餐桌				i'fiʃәnsi	功效|效力|效能
ego	2	4775	n.	自我	玻璃	卷轴				'egәu. 'i:gәu
Egyptian	2	5515	n.	埃及人	调色板	洗衣机				i'dʒipʃәn	埃及人的|埃及的
eighteen	1	5480	num.	十八	九百	第六				'ei'ti:n	十八个
eighty	1	7486	num.	八十	第六	两百				'eiti	八十个
eject	2	10924	v.	逐放	退还	减速				i'dʒekt	喷射|排出|放逐
elapse	2	16721	v.	逝去	校准	削弱				i'læps	过去
elastic	3	11772	n.	松紧带	温度计	指南针				i'læstik	可通融的|有弹性的|橡皮筋|能伸缩的
elbow	3	3512	n.	手肘	车票	餐桌				'elbәu	弯头|扶手|推挤|用手肘推开
elder	1	4056	n.	年长者	指南针	洗衣机				'eldә	前辈|年长的|老人|资深的
elderly	1	2907	adj.	过了中年的	可溶解的	半透明的				'eldәli	稍老的
elect	1	2265	n.	当选人	指南针	温度计				i'lekt	作选择|被选的|被选的人|选举|选出的|选择
election	3	801	n.	选举	螺帽	石灰				i'lekʃәn	当选|选择权
electric	3	2696	adj.	电的	透明	干燥				i'lektik	导电的|电动的
electrical	3	3789	adj.	电的	干燥	透明				i'lektrikәl	有关电的
electrician	2	13255	n.	电学家	温度计	截面图				.ilek'triʃәn	电工|电气工人|电气技师
electricity	3	2719	n.	电	渔网	硬币				.ilek'trisiti	热情|电力供应|电学|电流
electrode	2	10607	n.	电极	青苔	餐桌				i'lektrәud	焊条|电焊条
electron	3	5566	n.	电子	灯笼	月票				i'lektrɒn
electronic	3	2407	adj.	电子的	加厚的	含盐的				.ilek'trɒnik	电子工业协会接口
electronics	3	4863	n.	电子学	马蹄铁	洗衣机				.ilek'trɒniks
elegant	2	3942	adj.	优雅的	平滑的	刺耳的				'eligәnt	端庄的|高雅的
element	3	1214	n.	元件	台阶	车厢				'elimәnt	元素|单元|成分|码元|要素|部分
elemental	2	14054	adj.	元素的	含盐的	弯曲的				.eli'mentәl	基本的
elementary	3	2511	adj.	初步的	热闹的	干燥的				.eli'mentәri	元素的|初级的|基本的|基础的
elephant	3	4355	n.	象	夕阳	月票				'elifәnt
elevate	2	6022	v.	举起	颤动	奔跑				'eliveit	提拔|鼓舞
elevation	2	6693	n.	海拔	课表	工资				.eli'veiʃәn	仰角|提高
elevator	3	3871	n.	电梯	年鉴	螺帽				'eliveitә	升降机|提升机
elicit	2	6680	v.	引出	猜测	分装				i'lisit	引起|推导出
eligible	2	4608	adj.	有资格的	带磁性的	半透明的				'elidʒәbl	合格的|合格者|有资格当选的|有资格者|适任者
elimination	3	7330	n.	除去	铅笔	鞋跟				i.limi'neiʃәn	消去|消灭|消除|脱去
elite	2	2735	n.	精华	鼓槌	食堂				ei'li:t	中坚分子|精锐
elliptical	2	13889	adj.	椭圆的	油腻的	干燥的				i'liptikәl	椭圆形的
eloquence	2	16655	n.	口才	树叶	玫瑰				'elәkwәns	善辩|雄辩|雄辩术
eloquent	2	10294	adj.	雄辩的	破旧的	遮光的				'elәkwәnt	有口才的|有说服力的
elsewhere	3	2279	adv.	在别处	意外地	快速地				'elshwєә
embark	2	6575	v.	乘船	种植	敲门				im'bɑ:k	上飞机|从事|使上船|使上飞机|使从事|着手
embarrass	3	7138	v.	使困窘	做记录	打瞌睡				im'bærәs	使局促不安|阻碍
embassy	2	5731	n.	大使馆	洗衣机	指南针				'embәsi	大使馆全体人员
embody	2	5093	v.	具体表达	通风散热	倒车入库				im'bɒdi	使具体化|具体化|具体表现|合并
embrace	3	2473	n.	拥抱	渔网	玫瑰				im'breis	互相拥抱|包含|收买
embroidery	2	14265	n.	刺绣品	小提琴	收音机				im'brɒidәri	刺绣|粉饰
emergency	3	1725	n.	紧急状况	移动硬盘	跨海大桥				i'mә:dʒәnsi	紧急事件|紧急情况|紧急需要
emigrate	2	10660	v.	移居	伸展	缝补				'emigreit	移民
emit	3	6273	v.	发出	着陆	缝补				i'mit	发行|发表|放射|散发
emotion	3	2117	n.	情绪	温度	插座				i'mәuʃәn	强烈的情感|情感|激动
emotional	3	1617	adj.	情绪的	浑浊的	陡峭的				i'mәuʃәnәl	情感的
emperor	3	7060	n.	皇帝	车厢	鼓槌				'empәrә	君主
emphasis	3	2346	n.	强调	闪电	月票				'emfәsis	加强|强语气|重点
empire	3	4218	n.	帝国	灯泡	肩膀				'empaiә	帝权
employee	3	930	n.	职员	小船	石灰				.emplɒi'i:	受雇人员|员工|职工|雇员
employer	3	2297	n.	雇主	灯泡	书架				im'plɒiә	业主|老板
employment	3	2534	n.	雇用	肩膀	课表				im'plɒimәnt	工作|职业|职工招请
enchant	2	17449	v.	施魔法	打瞌睡	做记录				in'tʃænt	使入迷
enclose	3	8459	v.	围绕	旋转	扭动				in'klәuz	圈起|放入封套|附上
enclosure	2	9856	n.	附件	车票	工资				in'klәuʒә	围墙|围绕|外壳|机壳
endanger	2	7141	v.	危及	分装	传染				in'deindʒә	使危险
endeavor	2	5892	n.	努力	索道	灯笼		endeavour		in'devә	力图|尽力
ending	3	5188	n.	终止	水闸	石灰				'endiŋ	收场|末梢|终了
endless	3	3722	adj.	不停的	加厚的	弯曲的				'endlis	无尽的|无穷尽的|无端的|环状的
endow	2	9907	v.	捐赠	折返	退还				in'dau	分给寡妇一份遗产|捐助|授与|赋予|赠送财产给
endurance	2	7739	n.	忍耐	问号	餐桌				in'djuәrәns	忍耐力|持九性|耐性
endure	3	3650	v.	忍受	减速	眨眼				in'djuә	仍能工作|容忍|忍耐|持久|持续|继续工作|耐
enemy	1	1596	n.	敌人	帆布	鞋跟				'enimi	仇敌|敌人的|敌军
energetic	2	7129	adj.	精力充沛的	带磁性的	半透明的				.enә'dʒetik	积极的
energize	2	9205	v.	使活跃	做记录	打瞌睡				'enәdʒaiz	供给…能量|激励
enforce	3	3545	v.	强迫	填满	着陆				in'fɒ:s	予以强制执行|坚持|执行
engage	3	1387	v.	参与	着陆	颤动	engage in discussion			in'geidʒ	交战|从事|使从事于|使参加|使忙碌|答应|雇佣|预定
engagement	2	3812	n.	诺言	列车	窗帘				in'geidʒdmәnt	交战|婚约|约会|衔接
engine	3	1569	n.	引擎	温度	玫瑰				'endʒin	发动机|安装发动机于|机车
engineer	3	1997	n.	工程师	垃圾桶	截面图				.endʒi'niә	工兵|监造|策划|精明地处理|设计
engineering	3	2385	n.	工程学	调色板	垃圾桶				.endʒi'niәriŋ	工程|操纵|机器|机器学
Englishman	1	10271	n.	英国人	指南针	截面图				'iŋgliʃmәn
enlarge	3	7530	v.	扩大	收割	搭建				in'lɑ:dʒ	增大|详述
enlighten	2	11536	v.	教育	眨眼	扎紧				in'laitn	启发|启蒙|开导|教导
enormous	3	1994	adj.	巨大的	发霉的	昂贵的				i'nɒ:mәs	庞大的
enrich	2	6879	v.	使富足	做记录	打瞌睡				in'ritʃ	使肥沃
enroll	3	3994	v.	登记	奔跑	敲门				in'rәul	使加入|参军|注册
ensue	2	9538	v.	跟着发生	倒车入库	涂抹颜料				en'su:	继起|追求
entail	2	6162	v.	使成为必需	追踪来源	剪断绳索				in'teil	使承担|遗传给|限定继承|需要
enter	1	709	v.	进入	敲门	伸展				'entә	参加|回车|开始|输入|进去
enterprise	2	2499	n.	企业	闪电	小船				'entәpraiz	事业心|干事业|进取心
entertain	3	4949	v.	娱乐	旋转	抛掷				.entә'tein	怀抱|招待|款待
entertainment	3	2350	n.	娱乐	玻璃	台阶				.entә'teinmәnt	娱乐表演|款待
enthusiasm	3	3716	n.	巨大的热情	冷却装置	移动硬盘				in'θju:ziæzәm	热心
enthusiastic	3	5508	adj.	狂热的	潮湿的	加厚的				in.θju:zi'æstik	热心的|热烈的
entire	3	868	adj.	整个的	生锈的	狭窄的				in'taiә	全体的|全部|全部的|完全的|整个
entitle	3	3465	v.	给…权利	追踪来源	剪断绳索				in'taitl	使有资格|取名为|叫做|称呼|给予名称
entity	2	3932	n.	实体	课表	草稿				'entiti	存在|实存物
entrance	3	2877	n.	入口	食堂	座垫				'entrәns	使入迷|使出神|入场|入学|就任|开始|进入|进入点
entreat	2	27532	v.	恳求	扎紧	借阅				in'tri:t	乞求
entrepreneur	2	4279	n.	企业家	温度计	调色板				.ɒntrәprә'nә:	主办人|承包商
entry	3	2338	n.	登录	鞋跟	车票				'entri	入口|报关|条目|登录项|输入项|进入
envelope	3	3879	n.	信封	书签	水闸				'envәlәup	包袋|封套|封袋|膜
envious	2	15366	adj.	嫉妒的	潮湿的	灰白的				'enviәs	羡慕的
environment	3	855	n.	环境	渔网	石灰				in'vairәnmәnt	围绕|外界
environmental	2	819	adj.	环境的	脆弱的	斜向的	environmental policy			in.vaiәrәn'mentәl	周围的|环保的
envisage	2	16510	v.	面对	拆开	旋转				in'vizidʒ	想象|正视
envy	3	8491	n.	羡慕	车灯	食堂				'envi	嫉妒
epidemic	2	4919	n.	传染病	指南针	收音机				.epi'demik	传染性的|流行病|流行的
episode	3	2846	n.	插曲	索道	书签				'episәud	一段情节|发作|插话|有趣的事件
epoch	2	12794	n.	新纪元	收音机	指南针				'i:pɒk	时代|时期
equal	3	1830	adj.	相等的	陡峭的	防水的	of equal size			'i:kwәl	不相上下的|匹敌|合适的|同辈|对手|平等的|平静的|比得上|等于|等长度编码|胜任的
equality	3	4590	n.	平等	窗框	玻璃				i:'kwɒliti	同等|均匀|相等
equate	2	7997	v.	使相等	打瞌睡	做记录				i'kweit	等同|视为平等
equation	3	3982	n.	相等	玻璃	小船				i'kweiʃәn	公式|反应式|平衡|方程式|等式
equator	2	12760	n.	赤道	木椅	肩膀				i'kweitә	中纬线
equilibrium	2	9063	n.	平衡	玻璃	书架				.i:kwi'libriәm	均衡|平静
equip	3	4145	v.	装备	绕行	褪色				i'kwip	装置|设备|配备
equipe	2		n.	运动队	洗衣机	调色板				e'kɪp	运动队及其装备
era	3	1884	n.	时代	书签	草原				'iәrә	时期|纪元
eradicate	2	9110	v.	根除	催促	延误				i'rædikeit	扑灭|根绝|消灭
erect	3	6356	adj.	直立的	发霉的	刺耳的				i'rekt	使直立|使竖立|勃起|建立|树立|竖立的|笔直的
erosion	2	5930	n.	腐蚀	肩膀	餐桌				i'rәuʒәn	侵蚀|冲蚀|磨耗
errand	2	9937	n.	任务	肩膀	书签				'erәnd	使命|差使
erroneous	2	12587	adj.	错误的	加厚的	弯曲的				i'rәuniәs	不正确的
erupt	2	5291	v.	爆发	借阅	分装				i'rʌpt	喷出
eruption	2	8662	n.	爆发	课表	鞋跟				i'rʌpʃәn	出疹|喷出物|喷发
escape	3	2034	n.	逃亡	讲义	鞋跟				i'skeip	溜走|被…忘掉|逃脱|逃跑|逃避|避免|避开|避难设备
escort	2	6668	n.	护送者	温度计	小提琴				'eskɒ:t	护卫|护卫者|护航舰|护送
especially	3	515	adv.	尤其	至今	相继				i'speʃәli	格外|特别
essay	3	2536	n.	随笔	窗框	卷轴				'esei. e'sei	企图|短文|评论|试图
essence	2	3468	n.	实质	硬币	鞋带				'esns	本质|香精
essential	3	1949	adj.	必不可少的	可溶解的	带磁性的				i'senʃәl	必要的|本质|本质冒险|本质的|要点|要素|重要的
establish	3	896	v.	建立	退还	染红				i'stæbliʃ	制定|确立|移植生长
establishment	3	2890	n.	确立	座垫	灯笼				i'stæbliʃmәnt	企业|公司|制定|商店|设施
estate	3	1778	n.	不动产	指南针	调色板				i'steit	房地产|财产|遗产|阶层|阶段
esthetic	2	19901	adj.	审美的	褶皱的	生锈的				es'θetik	感觉的
eternal	2	5626	adj.	永恒的	浑浊的	破旧的				i'tә:nl	不灭的|永远的
ethical	2	3454	adj.	伦理的	寒冷的	遮光的				'eθikәl	民族特有的|民族的|道德的
ethnic	2	1729	adj.	族群的	寒冷的	结实的				'eθnik	人种的|种族的
evacuate	3	6917	v.	疏散	凝结	加热				i'vækjueit	排泄|撤出
evaluation	2	2354	n.	评估	草稿	树叶				i.vælju'eiʃәn	估价|求值|评价|鉴定
evaporate	3	7887	v.	蒸发	填满	订阅				i'væpәreit	使消失|使脱水|使蒸发|失去水分|消失
evaporation	2	15342	n.	蒸发	车票	树叶				i.væpә'reiʃәn	消失|脱水
eve	1	6991	n.	前夕	台阶	灯泡				i:v	前夜
evenly	2	5601	adv.	平衡地	偶然地	意外地				'i:vәnli	平坦地|平等地
event	1	525	n.	事件	年鉴	窗框				i'vent	事情的进程|竞赛项目|结果
eventually	3	1106	adv.	最终	分别	格外				i'ventʃuәli	最后|终于
everlasting	2	16997	adj.	永恒的	静止的	轻柔的				.evә'læstiŋ	上帝|持久的|神
everyday	1	3291	adj.	每天的	发霉的	斜向的				'evri'dei	平常的|日常的
evil	3	3447	n.	邪恶	车厢	台灯				'i:vl	不幸|不幸的|有害的|罪恶|讨厌的|邪恶的
evoke	2	5018	v.	唤起	借阅	凝结				i'vәuk	召|引起|提审|移送
evolution	3	2946	n.	进化	树叶	列车				.i:vә'lu:ʃәn	发展|开方|放出|旋出|演化|进展
evolutionary	2	5393	adj.	展开的	结实的	酸甜的				,i:vә'lu:ʃәnәri	发展的|改良的|进化的|进化论的
evolve	3	2821	v.	进展	奔跑	眨眼				i'vɒlv	使发展|使推断出|使进化|展开|进化
exact	1	3341	adj.	精确的	透明的	平滑的				ig'zækt	准确的|强求|急需|精密的
exactly	1	748	adv.	确切地	意外地	分别地				i^'zæktli	完全地|恰好|恰恰正是|确实|确实如此|精确地
exaggerate	3	6312	v.	夸大	旋转	擦亮				ig'zædʒәreit	夸张
examination	3	3069	n.	考试	电源	问号				ig.zæmi'neiʃәn	审查|检查|测验|诊察
examine	3	1165	v.	检查	奔跑	校准				ig'zæmin	考试|调查
exceedingly	3	10807	adv.	极端地	快速地	分别地				ik'si:diŋli	极度地|非常
excel	2	7055	v.	胜过	打印	伸展				ik'sel	优于|擅长|胜过其他
excellent	3	2123	adj.	优良的	防水的	褶皱的				'ekslәnt	出色的|杰出的
exception	3	2401	n.	例外	索道	帆布				ik'sepʃәn	异常|异议|除外
exceptional	2	6002	adj.	例外的	潮湿的	热闹的				ik'sepʃәnәl	异常的|特别的
excess	3	5741	n.	过度	岩浆	皮革				ik'ses	剩于|超过|超额|过量的|额外的
excessive	3	4564	adj.	过度的	发亮的	蓬松的				ik'sesiv	极端的|过分的|过多的|额外的
excessively	2	12532	adv.	过多	远远	至今				ik'sesivli	极度|过分|过度
excite	3	5328	v.	刺激	搭建	收割				ik'sait	使兴奋|激励
excitement	1	3506	n.	刺激	工资	船票				ik'saitmәnt	兴奋|激动
exciting	3	2926	adj.	令人兴奋的	半透明的	带磁性的				ik'saitiŋ	刺激的|激磁
exclaim	3	6297	v.	大叫	扭动	分装				iks'kleim	呼喊|大声叫
exclamation	2	13840	n.	惊呼	毛毯	讲义				.eksklә'meiʃәn	惊叹词|激烈言词
exclusive	3	3753	adj.	排外的	直线的	破旧的				ik'sklu:siv	唯一的|独占的
exclusively	3	4489	adv.	排他地	分别地	意外地				ik'sklu:sivli	专有地|专门|仅|仅仅|只|唯一地
excrete	2	20479	v.	排泄	翻译	催促				ek'skri:t	分泌
excursion	3	8288	n.	远足	温度	硬币				ik'skә:ʒәn	游览圆|短程旅行|离轨|移动|逸出
execute	3	3642	v.	执行	伸展	旋转				'eksikju:t	制成|处死|完成|实行
execution	2	4234	n.	实行	鼓槌	夕阳				.eksi'kju:ʃәn	完成|执行|死刑
executive	3	863	n.	高管	硬币	书架	a senior executive			ig'zekjutiv	善于执行的|善于经营的|执行委员会|执行的|执行程序|执行者|执行部门|经理主管人员
exemplify	2	7776	v.	例证	削弱	订阅				ig'zemplifai	例示|制作经公章证明的誊本
exempt	2	9520	n.	免税者	截面图	马蹄铁				ig'zempt	使免除|免除的|被免除义务者|豁免
exert	3	6115	v.	发挥	弯腰	传染				ig'zә:t	产生|施以影响|施加|行使|运用
exhaust	3	4734	n.	排气	毛毯	螺帽				ig'zɒ:st	使精疲力尽|废气|抽完|排气装置|用尽|耗尽
exhaustion	1	8142	n.	抽空	年鉴	玫瑰				ig'zɒ:stʃәn	疲惫|筋疲力尽|耗尽
exhibition	3	2476	n.	表现	沙漏	肩膀				.eksi'biʃәn	展出|展览|展览会|展览品|投药
exile	2	5273	n.	放逐	玻璃	课表				'eksail	使背井离乡|流放|被放逐者
exist	3	1016	v.	存在	打印	褪色				ig'zist	发生|生存
existence	3	2213	n.	存在	青苔	鼓槌				ig'zistәns	存在状态|实体|生存
exit	3	3798	n.	出口	螺帽	书架				'eksit	DOS内部命令|去世|恢复前一个命令处理器|离去|脱离|退出|退场
exotic	2	4205	adj.	异国的	积雪的	沉重的				ig'zɒtik	外来人|外来物|外来的|舶来品
expansion	3	2734	n.	扩充	台阶	年鉴				ik'spænʃәn	开展|扩展|膨胀
expectation	3	1890	n.	期待	索道	车灯				.ekspek'teiʃәn	展望|指望|期望值
expedition	2	4654	n.	远征	插座	夕阳				.ekspi'diʃәn	探险队|迅速
expel	3	6975	v.	驱逐	点燃	计数				ik'spel	开除|排出|排除|迫出|逐出
expend	1	10629	v.	花费	借阅	卸货				ik'spend	消耗|用光
expenditure	3	5170	n.	开支	书签	夕阳				ik'spenditʃә	支出|消费|消费额|用光|费用
experience	3	420	n.	经验	小船	渔网	gain experience			ik'spiәriәns	体验|经历
experiment	3	1990	n.	实验	鼓槌	月票				ik'sperimәnt	实验仪器|尝试|试验
experimental	3	3457	adj.	实验的	干燥的	浑浊的				ik.speri'mentәl	根据实验的
experimentally	2	16281	adv.	实验式地	直截了当	仓促地				ik.speri'mentli	在实验上
experimentation	2	8997	n.	实验	硬币	工资				eks,perimen'teiʃәn	实验法|实验过程|试验
expert	1	899	n.	专家	木椅	草稿				'ekspә:t	专门的|内行的|老练的|行家|高级
expertise	2	3898	n.	专家意见	跨海大桥	移动硬盘				.ekspә:'ti:z	专门技术|专门知识
expire	2	6647	v.	期满	订阅	卸货				ik'spaiә	呼出|呼气|断气
explanation	3	2054	n.	解释	窗框	毛毯				.eksplә'neiʃәn	注释|表明|说明|辩解
explode	3	3106	v.	爆炸	褪色	缩短				ik'splәud	使爆炸|激增|爆发
exploitation	2	6888	n.	开发	贝壳	灯笼				.eksplɒi'teiʃәn	剥削|宜传|开采
exploration	2	3885	n.	探险	窗框	石灰				.eksplә'reiʃәn	探察|探测|踏勘
explore	3	1594	v.	探险	加热	翻译				ik'splɒ:	探测|探究
explosion	3	3023	n.	爆发	贝壳	灯泡				ik'splәuʒәn	激增|爆炸
explosive	3	5387	n.	炸药	索道	玻璃				ik'splәusiv	易爆发的|暴躁的|爆炸的|爆破音
export	1	3456	n.	输出品	收音机	调色板				ik'spɒ:t	出口|导出|输出|输出物资
expose	3	2005	v.	使暴露	打瞌睡	做记录				ik'spәuz	使曝光|揭穿|暴露|陈列|露置
exposition	2	14307	n.	阐述	灯泡	渔网				.ekspә'ziʃәn	义卖市场|博览会|展览会|讲解|说明|集市
exposure	3	2229	n.	暴露	螺帽	玻璃				ik'spәuʒә	揭发|揭露|曝光量|照射|照射量
express	3	1272	v.	表达	减速	计数	express a view			ik'spres	专使|专门的|丝毫不差的|快的|快车|快递|明确的|表示|表露
expression	3	1533	n.	表达	年鉴	食堂				ik'spreʃәn	措辞|表现|表达式|词语
exquisite	2	8096	adj.	精致的	陡峭的	浑浊的				'ekskwizit	敏锐的|细腻的
extend	3	1445	v.	延长	订阅	计数	extend the deadline			ik'stend	伸展|延伸|扩充|扩大|扩展
extension	3	3190	n.	延长	台阶	石灰				ik'stenʃәn	伸缩的|扩充|扩充名|扩展名|范围
extensive	3	2845	adj.	广的	耐磨	透明				ik'stensiv	多方面的|广大的|广泛的|扩大的
extent	3	1758	n.	范围	鞋跟	问号				ik'stent	区域|程度
exterior	3	8761	n.	外部	索道	小船				ik'stiәriә	外在的|外貌|外部的|表面|表面的
extinct	3	9357	adj.	熄灭的	直线的	遮光的				ik'stiŋkt	无效的|消灭了的|灭绝的|耗尽的|过时的
extinction	2	6977	n.	消失	插座	绿茶				ik'stiŋkʃәn	废止|消光|消灭|熄灭
extinguish	2	11906	v.	熄灭	染红	收割				ik'stiŋgwiʃ	使减色|使消亡|压制|消灭
extra	3	1543	adj.	额外的	干燥的	蓬松的	an extra ticket			'ekstrә	另外的收费|特别地|特别的|非常地|额外地|额外的事物
extraction	2	10457	n.	抽出	课表	窗帘				ik'strækʃәn	取出|抽出物|拔出术|提取|萃取
extracurricular	2	13137	adj.	课外的	脆弱的	酸甜的				.ekstrәkә'rikjulә	业余的
extraordinarily	2	7314	adv.	非凡	初次	早先				ik'strɔ:dθnәrili	使人惊奇|惊人|特别|特命|特派|破例|离奇|非常
extraordinary	3	2625	adj.	非常的	弯曲的	热闹的				ik'strɒ:dәnәri	临时的|特别的|非凡的
extravagant	2	10399	adj.	奢侈的	发亮的	干燥的				ik'strævgәnt	挥霍无度的|浪费的
extreme	3	2519	n.	极端	鼓槌	玫瑰				ik'stri:m	偏激的|尽头的|末端|极度的|极端的
extremely	3	1756	adv.	极端地	横向地	仓促地				ik'stri:mli	非常地
eyesight	3	14627	n.	视力	木椅	渔网				'aisait	目力
fable	2	12174	n.	寓言	索道	小船				'feibl	作寓言|神话|虚构|谎言
fabric	3	3059	n.	织物	绿茶	台阶				'fæbrik	工厂|布|建筑物|构造|组织|结构
fabricate	2	10365	v.	制造	着陆	减速				'fæbrikeit	伪造|建造|装配
fabrication	2	11480	n.	制造	插座	贝壳				.fæbri'keiʃәn	建造|虚构的谎言|虚谈症
facet	2	8774	n.	面	鞋带	肩膀				'fæsit	小平面|小面|方面|琢面
facilitate	2	3568	v.	使容易	打瞌睡	做记录				fә'siliteit	使便利|促进|帮助|推进
facility	3	1297	n.	设施	岩浆	窗帘	a sports facility			fә'siliti	容易|灵巧|装备|设备
fact	1	235	n.	事实	绿茶	窗框				fækt	真实性|真相|细节|论据
faction	2	5641	n.	小派系	温度计	小提琴				'fækʃәn	内讧|宗派|小集团|派别
faculty	3	1985	n.	全体教师	跨海大桥	冷却装置	the university faculty			'fækәlti	全体教员|才能|系|能力|院系
fade	3	2882	v.	褪色	分装	填满				feid	使褪色|凋谢|平淡的|消失|淡入|淡出
fahrenheit	3	28229	n.	华氏温标	跨海大桥	冷却装置				'færәnhait	华氏温度计|华氏温度计的
failure	1	1360	n.	失败	树叶	渔网				'feiljә	不足|失效|失败者|故障|破产|缺乏
faint	3	4117	n.	昏厥	铅笔	食堂				feint	变得微弱|微弱的|无力的|昏倒|模糊的
fair	3	1484	adj.	公平的	昂贵的	油腻的	a fair decision			fєә	不好不坏的|公平地|展览会|市集|按规则进行的|晴朗的|有教养地|正面地|清楚地|美丽的|美好的事物|转晴
fairly	3	2157	adv.	美观地	分别地	偶然地				'fєәli	公平地|清楚地|相当地
faith	3	1326	n.	信心	沙漏	课表				feiθ	保证|信仰|信任|信念|忠实
faithful	3	5013	adj.	忠实的	酸甜的	潮湿的				'feiθful	信徒|可靠的|详确的
fake	2	5098	n.	假货	鼓槌	青苔				feik	仿造|伪装|假的|假造|欺骗|诡计
false	3	2516	adj.	错误的	发亮的	沉重的				fɒ:ls	不准确地|不老实的|假的|欺诈地|虚伪的
fame	3	4593	n.	名望	书架	座垫				feim	传说|名声
famine	3	8193	n.	饥荒	问号	木椅				'fæmin	缺乏|饥饿
fan	3	1208	n.	风扇	铅笔	灯泡	an electric fan			fæn	刺激|吹拂|成扇形散开|煽动|爱好者|狂热者|迷|飘动
fancy	3	5118	n.	想象力	马蹄铁	温度计				'fænsi	喜好|喜爱|奇特的|幻想|想象|想象的|新奇的|特级的|相信|精美的|设想|高价的
fantastic	2	4747	adj.	奇妙的	热闹的	积雪的				fæn'tæstik	稀奇的|空想的
fantasy	1	2964	n.	幻想	餐桌	卷轴				'fæntәsi	想象的产物
fare	3	4776	n.	费用	台阶	毛毯				fєә	旅客|经营|过活|进展|进步|食物
farewell	3	8121	n.	辞别	鞋带	浓雾				'fєә'wel	再会|再见
farmer	3	1589	n.	农夫	车票	玻璃				'fɑ:mә	农场主|农民|承包者
farther	3	10052	adj.	更远的	发亮的	热闹的				'fɑ:ðә	此外|的比较级|进一步的
fascinate	2	5834	v.	令人入神	追踪来源	剪断绳索				'fæsineit	使着迷|入迷
fascinating	2	4204	adj.	迷人的	酸甜的	褶皱的				'fæsineitiŋ	使人神魂颠倒的|吸引人的
fashion	3	1922	n.	流行	车灯	课表				'fæʃәn	作|形成|时样|造|风尚
fashionable	3	7651	adj.	时髦的	偷懒的	蓬松的				'fæʃәnәbl	上流社会的|流行的
fasten	3	7930	v.	拴紧	着陆	卸货				'fɑ:sәn	使固定|强加于|扣紧|系|集中于
fastener	2	16956	n.	结扎工	温度计	指南针				'fɑ:sәnә	使系牢之物|紧固零件
fatal	3	4921	adj.	致命的	密封的	潮湿的				'feitәl	不幸的|命运注定的|粗心的|致死的|重大的
fate	3	2919	n.	命运	温度	肩膀				feit	注定|运气
father-in-law	3		n.	公公	年鉴	鞋跟				'fɑ:ðәrinlɔ:	岳父
fatigue	3	4806	n.	疲乏	肩膀	绿茶				fә'ti:g	使心智衰弱|使疲劳|疲劳|疲劳的
fault	1	2849	n.	过错	硬币	电源				fɒ:lt	产生断层|弄错|挑剔|故障|毛病
faultless	2	30991	adj.	完美的	微凉的	光滑的				'fɒ:ltlis	无故障的|无缺点的
faulty	3	9993	adj.	有过失的	折叠式的	带磁性的				'fɒ:lti	不完美的|应受责备的|有缺点的|缺点多的
favor	1	2500	n.	好意	插座	岩浆				'feivә	喜欢|喜爱|支持|证实|赐予
favorable	1	4790	adj.	有利的	直线的	光滑的				'feivәrәbl	良好的|赞许的
favorite	1	1593	adj.	最喜欢的	半透明的	不均匀的	my favorite book			'feivәrit	中意的|喜欢的事物|喜爱的|宠爱的|幸运儿|特别受喜爱的
favour	3	28142	n.	好感	毛毯	浓雾				'feivә	体恤|信赖|偏爱|偏袒|像|关切|善行|喜爱|帮助|庇护|徽章|恩惠|支持|有利于|有助于|相信|礼物|给与|赐与|赞同|赞成
favourable	3	28013	adj.	有用的	矮小的	遮光的				'feivәrәbl	良好的|赞成的|顺利的
fax	1	5729	n.	传真	问号	月票	send a fax			fæks	传真系统|发传真
fear	3	985	n.	恐惧	夕阳	卷轴				fiә	为…担心|害怕|恐怖|担心|敬畏
fearful	3	6198	adj.	可怕的	浑浊的	蓬松的				'fiәful	恐怕的|担心的
fearless	2	11481	adj.	大胆的	遮光的	发霉的				'fiәlis	勇敢的|无畏的
feast	3	5910	n.	宴会	毛毯	年鉴				fi:st	享乐|享受|参加宴会|尽情地吃|款待|节日|请客|酒席
feather	3	4531	n.	羽毛	灯泡	玻璃				'feðә	用羽毛装饰|长羽毛
feature	3	1190	n.	特征	课表	样本	a common feature			'fi:tʃә	容貌|放映|是…的特色|特写|特性|特色|起重要作用|面孔的一部分
federal	3	493	adj.	联邦的	潮湿的	油腻的				'fedәrәl	同盟的|联合的|联盟的|联邦制的
fee	1	1826	n.	费用	水闸	窗帘				fi:	付费给|封地|小费|所有权
feeble	3	12083	adj.	微弱的	陡峭的	遮光的				fi:bl	无力的|无效的|衰弱的
feed	3	1317	v.	喂养	溶解	旋转	feed the birds			fi:d	一餐|吃东西|喂|放牧|流入|用餐|送纸|靠…为生|饲养|饲料
feedback	3	3888	n.	反馈	玻璃	玫瑰				'fi:dbæk	反应
feeling	1	805	n.	感受	台灯	硬币				'fi:liŋ	仁慈的|动人的|同情|情绪|感觉|摸|有同情心的|有感觉的|知觉|触觉
fell	2	17411	v.	击倒	弯腰	分装				fel	一季所伐的木材|凶猛的|可怕的|折缝|的过去式
fellow	3	2421	n.	男人	硬币	鞋带				'felәu	同事|同事的|同伴的|同道的|朋友
fellowship	2	9276	n.	伙伴关系	移动硬盘	售票窗口				'felәuʃip	共同参与|友谊|合伙关系|团体|奖学金|研究员基金|研究员薪金
female	3	1396	n.	女性	船票	食堂				'fi:meil	女人|女子的|女性的|雌性动物
feminine	2	5815	adj.	女性的	寒冷的	发亮的				'feminin	柔弱的|阴性的|雌性的
fence	3	2653	n.	围墙	青苔	渔网				fens	买卖赃物的人|击剑|剑术|搪塞|栅栏|用篱笆围住|练习剑术|防护
ferrous	2	29567	adj.	铁的	耐磨	干燥				'ferәs	亚铁的|含铁的
ferry	2	6492	n.	渡船	鞋带	玫瑰				'feri	摆渡营业权|渡口|轮渡
fertile	3	7458	adj.	可繁殖的	带磁性的	可溶解的				'fә:tail	生产多的|肥沃的|能生育的
fertilizer	3	6367	n.	肥料	工资	石灰				'fә:tilaizә	促进发展者|受精媒介物
festival	3	3695	adj.	节日的	透明的	矮小的				'festәvәl	喜庆的|庆祝|快乐的|欢宴|节日
fetch	3	6744	n.	取得	卷轴	水闸				fetʃ	到达|前进|取|取来|取物|吸引|售得|带来|引出|拿|接来|推出|杀死|诡计|魂
fever	3	4372	n.	发烧	车厢	螺帽				'fi:vә	发热|热|热病
fiber	3	2594	n.	纤维	食堂	书架		fibre		'faibә	构造|纤维制品
fiction	3	2762	n.	小说	浓雾	食堂				'fikʃәn	拟制|捏造|虚构故事|虚构的事实
fierce	3	4482	adj.	凶猛的	陡峭的	干燥的				fiәs	暴躁的|热烈的|猛烈的
fight	3	676	v.	战斗	溶解	奔跑	fight for freedom			fait	争吵|对抗|打架|斗志
fighter	2	3028	n.	斗士	年鉴	闪电				'faitә	好战者|战士|战斗机
figure	3	552	n.	数字	闪电	窗框	read the figure			'figә	价格|估计|出现|图形|形状|描绘|演算|表示|计算|认为
filament	2	13790	n.	细丝	书架	食堂				'filәmәnt	丝极|单丝|单纤维|灯丝|细线|长丝
file	1	1745	n.	档案	课表	船票				fail	公文箱|列队行进|卷宗|归档|文件|文件夹|琢磨|用锉刀做|申请|锉|锉刀
filter	3	4370	n.	滤波器	垃圾桶	洗衣机				'filtә	去尘器|渗入|渗透|滤光器|滤过|筛选|走漏|过滤|过滤嘴|过滤器
filth	2	15292	n.	污秽	帆布	工资				filθ	不洁|污物|淫猥|猥亵
final	1	887	adj.	最终的	加厚的	无效的	the final decision			'fainl	决定性的|决赛|最后的|期末考试|终极的|结局
finally	1	470	adv.	终于	常常	至今				'fainәli	最后
finance	3	2808	n.	财政	年鉴	样本				fai'næns	供给…经费|筹措资金|负担经费|财务
financial	3	827	adj.	财务的	脆弱的	沉重的				fai'nænʃәl	财政的|金融的
finding	3	1476	n.	发现	灯泡	浓雾				'faindiŋ	决定|判定的要素|发现物|对事实的认定|裁决|调查结果
finely	2	5958	adv.	雅致地	仓促地	分别地				'fainli	仔细地|微细地|敏锐地
finger	3	1042	n.	手指	帆布	食堂				'fiŋgә	伸出|手指部分|指状物|指针|用手指拨弄|网络命令
finite	2	9670	adj.	有限的	沉重的	结实的				'fainait	有穷的|有限物|限定的
fireman	3	9069	n.	救火队员	冷却装置	售票窗口				'faiәmәn	司炉|消防队员
fireplace	2	5530	n.	壁炉	年鉴	台阶				'faiәpleis
firework	2	8853	n.	烟火具	洗衣机	小提琴					激情的表现|烟火|烟火信号弹|焰火
firm	3	902	n.	公司	皮革	车票	a law firm			fә:m	严格的|使坚定|使牢固|变坚实|变稳固|商号|坚定的|坚强的|坚挺的|坚硬的|牢固的|确定的|稳固地|结实的
firmness	2	19226	n.	坚固	台阶	玻璃				'fә:mnis	坚定|坚牢
first-rate	2		adj.	一流的	透明的	蓬松的					一流地|最上等的|第一流的|非常好地|非常好的
fisherman	3	4272	n.	渔夫	贝壳	肩膀				'fiʃәmәn	渔船|钓鱼者
fission	2	19394	n.	裂开	月票	水闸				'fiʃәn	分体|分裂|裂变
fist	3	3881	n.	拳头	工资	问号				fist	手|拳打|握成拳|紧握
fitness	2	3357	n.	适合	木椅	玻璃				'fitnis	健康|合宜|合理|恰当|适合性|适应性
fitting	2	10090	adj.	适宜的	蓬松的	刺耳的				'fitiŋ	装置|装配|试穿|试衣
fix	3	1850	v.	修好	填满	计数	fix the bicycle			fiks	使固定|修理|准备|凝视|困境|固定|安装|整理|方位|注视|牢记|确定|维修|贿赂
fixture	2	7036	n.	固定	卷轴	毛毯				'fikstʃә	固定物|夹具|设备
flag	3	2444	n.	标志	台阶	石灰				flæg	信号旗|属性标记命令|悬旗|打旗号|旗子|旗标|无力地下垂|菖蒲|铺石板
flake	2	7753	n.	小薄片	马蹄铁	洗衣机				fleik	使成薄片|剥落|扁薄的一层|晒鱼架子|火星
flame	3	3199	n.	火焰	硬币	温度				fleim	光辉|无益邮件|无聊邮件|激动|火舌|点燃|热情|焚烧|燃烧|爆发|用火焰传送|用火焰给…灭菌|闪耀
flank	2	8452	n.	侧面	列车	问号				flæŋk	侧腹|侧面与…相接|守侧面|攻击侧面|胁|腰窝肉
flannel	2	11931	n.	法兰绒	截面图	收音机				'flænl	法兰绒衣服
flap	2	8113	n.	飘	草原	索道				flæp	拍打|拍打声|摆动|片状垂悬物|飘动|鼓翼而飞
flare	3	8467	n.	闪光	绿茶	贝壳				'flєә	使张开|使闪耀|用发光信号发出|闪耀
flash	3	3500	n.	闪光	鼓槌	石灰				flæʃ	一瞬间|使闪光|反射|闪现
flask	2	14030	n.	细颈瓶	垃圾桶	马蹄铁				flæsk	小水瓶|烧瓶|瓶
flat	3	2569	adj.	平坦的	热闹的	蓬松的				flæt	单调的|变平|干脆的|平原|平地|平板车|平直地|平面|扁平物|断然地|无力的|无聊的|浅的|萧条的
flatten	2	7436	v.	使…不活跃	涂抹颜料	通风散热				'flætn	使失去光泽|变平|弄平|打倒
flatter	2	9933	v.	奉承	弯腰	催促				'flætә	使高兴|平面锤|阿谀
flavour	3	3966	n.	味	年鉴	餐桌				'fleivә	加味于|加香料|情味|情趣|气味|滋味|给…增添风趣|给…调味|调味香料|风味|风韵|香味
flaw	2	5399	n.	缺点	卷轴	玻璃				flɒ:	一阵狂风|划痕|瑕疵|裂纹|裂缝
flee	3	2942	v.	逃避	猜测	收割				fli:	消失|逃|逃走|逃跑
fleet	3	4446	n.	舰队	月票	台灯				fli:t	变换船的位置|小河|快速的|掠过|敏捷的|浅|浅的|消磨|港湾|疾驰|短暂的|飞逝
flesh	1	3209	n.	肉	树叶	木椅				'fleʃ	亲属|人体|人性|人类|以肉喂|众生|使肥|激起…的杀戳情绪|肉体|肉欲|赋以血肉|长胖
flexible	3	4227	adj.	易曲的	热闹的	透明的				'fleksәbl	可通融的|柔顺的|灵活的|能变形的|能屈的
fling	2	6172	n.	投掷	肩膀	沙漏				fliŋ	丢下|使陷入|嘲弄|嘲笑|急冲|扫视|投|抛弃|挥动|猛冲
float	3	3140	n.	漂流物	指南针	小提琴				flәut	使漂浮|动摇|发行|实行|容纳|彩车|摇摆|散播|浮动|浮舟|浮萍|淹没|漂浮|飘动
flock	3	6596	n.	兽群	木椅	草原				flɒk	一群人|大量|成群而行|棉束|用棉束填满|聚集|鸟群
flood	3	3582	n.	洪水	铅笔	索道				flʌd	使泛滥|大量之水|注满|涌进|涨潮|淹没|溢出|被淹
flour	3	3429	n.	面粉	岩浆	书签				'flauә	碎粉|粉沫|麦粉
flourish	3	6209	v.	繁荣	溶解	褪色				'flʌriʃ	兴旺|华丽词藻|夸耀|手舞足蹈|挥舞|活跃|炫耀|茂盛
flow	1	1984	n.	流动	水闸	铅笔	the flow of water			flәu	使流动|川流不息|泛滥|洋溢|流出|流泄|流程|流量|涌出|涨潮|淹没|畅流|飘扬
flu	3	5662	n.	流感	沙漏	船票				flu:	流行性感冒
fluctuation	2	8463	n.	变动	食堂	闪电				.flʌktʃu'eiʃәn	动摇|波动|涨落|脉动|起伏
fluent	3	11910	adj.	流利的	褶皱的	刺耳的				'flu:әnt	流畅的
fluid	3	3779	n.	液体	玫瑰	工资				'flu:id	分泌液|可改变的|流体|流动的
fluorescent	2	9083	n.	荧光	浓雾	卷轴				.fluә'resәnt	荧光的
flush	3	5935	n.	流溢	夕阳	窗框				flʌʃ	丰足的|使惊飞|使激动|使脸红|使齐平|冲洗|发烧|同花牌|奔涌|惊飞|惊飞的鸟|旺盛|泛滥的|淹没|满盈的|直接地|脸发红|面红|齐平地|齐平的
flutter	2	8041	n.	摆动	水闸	树叶				'flʌtә	使焦急|拍|烦扰|颤动|鼓翼
flux	2	9830	n.	流出	水闸	餐桌				flʌks	使熔融|助焊剂|变迁|涨潮|熔化
foam	2	6178	n.	泡沫	皮革	小船				fәum	使起泡沫|吐白沫|水沫|泡沫材料|起泡沫
focus	3	688	n.	重点	鞋跟	沙漏	the main focus			'fәukәs	使聚焦|注视|焦点|焦距|聚焦|调焦|集中
fog	3	4913	n.	雾	电源	温度				fɒg	以雾笼罩|使困惑|变模糊|最生草|苔藓|被雾笼罩|迷惑
foil	2	6713	n.	箔	小船	夕阳				fɒil	挡开|挫败|烘托|衬托|贴箔于|阻止
fold	3	3493	n.	折层	座垫	书架				fәuld	交迭|信徒|包|合并|合拢|彻底失败|折|折叠|折叠起来|折痕|羊栏
folk	3	1339	n.	人们	铅笔	车票				fәuk	亲属|家人|民族|民间的
follow	3	325	v.	跟随	缩短	旋转	follow the guide			'fɒlәu	接着|沿行|追求|追随|遵循
follower	2	5033	n.	从者	列车	水闸				'fɒlәuә	属下|追补者|随动机
following	3	1471	adj.	接下来的	不均匀的	折叠式的	the following day			'fɒlәuiŋ	下列各项|下列的|其次的|追随者|部下
fond	3	6241	adj.	喜欢的	蓬松的	刺耳的				fɒnd	宠爱的|温柔的
fool	1	4030	n.	愚人	沙漏	灯泡				fu:l	傻的|受骗者|奶油拌水果|干傻事|开玩笑|愚弄|欺骗|浪费|游荡
foolish	1	5783	adj.	愚蠢的	偷懒的	结实的				'fu:liʃ	傻的
footpath	2	20418	n.	步道	灯泡	车票				'futpæθ	人行道|小路
footstep	3	6017	n.	脚步	铅笔	毛毯				'futstep	脚步声|足迹
forbid	3	4698	v.	禁止	伸展	削弱				fә'bid	不准|不许|妨碍|阻止
force	3	372	v.	迫使	订阅	削弱	force them to wait			fɒ:s	人工转移|军队|力|力量|势力|强制|强夺|强迫|影响力|推动|提高|效力|武力
fore	2	13386	adj.	在前的	狭窄的	破旧的				fɒ:	以前的|在…前|在前面|在船头
forehead	3	3788	n.	额	窗框	车票				'fɒ:rid	前部|前额
foreigner	3	4887	n.	外国人	收音机	洗衣机				'fɒ:rinә	外国货|外地人|进口货
foremost	3	6296	adj.	最初的	热闹的	矮小的				'fәumәust	在最前|最重要的
foresee	2	7614	v.	预见	退还	种植				fɒ:'si:	预知
forest	3	1108	n.	森林	灯笼	电源				'fɒrist	林区|植树于
forever	3	2082	adv.	永远	常常	近来				fә'revә
forge	2	5304	n.	熔炉	毛毯	螺帽				fɒ:dʒ	伪造|打制|铁工厂|锻造
forgive	3	3595	v.	原谅	染红	眨眼				fә'giv	免除|宽恕
fork	3	3758	n.	叉子	讲义	渔网				fɒ:k	做成叉形|分岔|分支|分歧|叉状物|叉起|派生指令
formal	3	2211	adj.	正式的	轻柔的	干燥的				'fɒ:mәl	形式的|拘于礼节的|拘谨的|正式的社交活动|礼仪的
formation	3	3045	n.	形成	月票	台阶				fɒ:'meiʃәn	构造|结构|编队
former	1	442	adj.	前任的	静止的	平滑的	a former president			'fɒ:mә	从前的|前者的|样板|模型|起形成作用的人
formerly	2	4684	adv.	从前	早先	始终				'fɒ:mәli	以前
formidable	2	6229	adj.	巨大的	陡峭的	静止的				'fɒ:midәbl	优秀的|可怕的|艰难的
formula	3	3340	n.	客套语	小提琴	截面图				'fɒ:mjulә	公式|准则
formulation	2	7322	n.	系统陈述	移动硬盘	冷却装置				.fɒ:mju'leiʃәn	公式化|数学表述|数式化|表述|配制
forsake	2	14525	v.	放弃	弯腰	加热				fә'seik	抛弃|摒绝|断念|遗弃
fort	2	7497	n.	堡垒	青苔	问号				fɒ:t	易货站|要塞|设要塞|设要塞保卫
forth	3	1834	adv.	往前	暂时	常常				fɒ:θ	以后|向外
forthcoming	2	6748	adj.	即将来临的	带磁性的	折叠式的				'fɒ:θ'kʌmɑŋ	来临
fortnight	3	22633	n.	两星期	垃圾桶	洗衣机				'fɒ:tnait
fortress	2	9115	n.	城堡	窗框	食堂				'fɒ:tris	以要塞防守|筑要塞|要塞
fortunate	3	5300	adj.	幸运的	偷懒的	微凉的				'fɒ:tʃәnit	幸福的
fortunately	3	4316	adv.	幸运地	悄悄地	偶然地				'fɒitʃәnitli	幸亏
fortune	3	2703	n.	财富	卷轴	草稿				'fɒ:tʃәn	兴隆|命运|大量财产|好运|财产|运气
forum	2	4705	n.	论坛	螺帽	卷轴				'fɒ:rәm	专题讨论|公共论坛|公开讨论的广场|法庭|讨论会
fossil	2	5043	n.	化石	索道	小船				'fɒsәl	化石的|古物|守旧的|陈腐的
foster	2	4359	adj.	收养的	加厚的	灰白的				'fɒstә	养育|养育的|培养|抚育|抱|鼓励
foul	2	7712	adj.	污秽的	热闹的	斜向的				faul	不正当地|妨害|弄脏|恶劣的|恶臭的|污蔑|淤塞|淤塞的|犯规|缠结|缠绕|肮脏的|腐烂|违反规则地|邪恶的
found	3	2664	v.	建立	擦亮	缝补				faund	创立|的过去式和过去分词|铸造
fountain	3	5279	n.	水源	夕阳	沙漏				'fauntin	喷泉|本源|泉|泉水|源
fowl	2	16675	n.	鸟	列车	草稿				faul	家禽|打鸟|飞禽
fox	3	6537	n.	狐狸	玫瑰	沙漏				fɒks	为换面|使变酸|使生黄斑|变酸|奸狡地行动|欺骗|狡猾的人|生斑
fracture	2	6123	n.	破碎	草原	螺帽				'fræktʃә	破裂|骨折
fragile	2	4733	adj.	易碎的	寒冷的	结实的				'frædʒail	脆弱的|脆的
fragment	3	4744	n.	碎片	小船	鞋跟				'frægmәnt	分段|段落|片段|破片
fragrant	2	9055	adj.	芬香的	积雪的	含盐的				'freigrәnt	愉快的|馥郁的
frail	2	8930	adj.	脆弱的	防水的	矮小的				freil	少女|少妇|意志薄弱的|灯心草篓|虚弱的
frame	3	1833	n.	框	样本	索道				freim	体格|使适合|制定|图文框|帧|构成|框架|结构|设计|陷害
framework	3	2968	n.	结构	座垫	草原				'freimwә:k	准则|参照标准|构架组织|观点|骨架
France	3	829	n.	法国	车灯	鼓槌				frɑ:ns
frank	3	8225	adj.	坦白的	轻柔的	加厚的				fræŋk	免费邮寄|免费邮寄特权|率直的|老实的
fraud	2	3551	n.	欺骗	草原	台阶				frɒ:d	欺诈|舞弊|诡计|骗子
freedom	3	1148	n.	自由	硬币	贝壳				'fri:dәm	免除|坦率|特权|自主
freely	3	4792	adv.	自由地	悄悄地	意外地				'fri:li	免费地|坦白地|大量地|慷慨地|无拘束地|浮动地|直率地|随意地
freeze	3	2807	v.	冻结	跳跃	翻译				fri:z	使冻住|使呆住|使结冰|僵硬|冷冻|凝固|楞住|结冰
freight	3	8566	n.	船货	石灰	玻璃				'freit	以货运运送|使充满|租|装货|货运|运费
frequency	3	3009	n.	频率	书架	草原				'fri:kwәnsi	频数
frequently	3	1810	adv.	频繁	始终	至今				'fri:kwәntli	经常地
fresh	3	1107	adj.	新鲜的	斜向的	沉重的				freʃ	冒失的|刚刚|另外的|开始|新奇的|最新地|泛滥|淡的|精神饱满的
freshen	2	18379	v.	显得新鲜	通风散热	倒车入库				'freʃn	减少咸味|精神饱满
fret	2	9929	n.	烦躁	卷轴	贝壳				fret	不满|使烦恼|使磨损|使起波纹|烦恼|焦急|磨损|网状饰物|腐蚀
fridge	3	9318	n.	电冰箱	调色板	指南针				fridʒ
fright	2	12606	n.	惊骇	月票	书签				frait	吃惊|惊吓
frighten	3	5537	v.	使惊吓	打瞌睡	做记录				'fraitn	惊恐
frightful	2	20695	adj.	可怕的	脆弱的	轻柔的				'fraitful	丑的|惊人的|非常的
fringe	2	6029	n.	边缘	车票	讲义				frindʒ	初步|加穗于|加饰边于|流苏|穗|端|边缘的|附加的
fro	2	17026	adv.	向那边	仓促地	快速地				frәu	向后
frock	2	18634	n.	女礼服	指南针	调色板				frɒk	僧衣|工装|罩袍|连衣裙
frog	3	5370	n.	青蛙	岩浆	毛毯				frɒg	蛙|马蹄叉
frontier	3	4415	n.	边界	草原	窗帘				'frʌntjә	国境|边境
frost	3	21397	n.	霜	车票	毛毯				frɒst	冰冻|冷漠|冻结|受冻|结霜|覆着霜|起霜
frown	3	4784	n.	皱眉	书签	帆布				fraun	皱眉头|皱眉表示
fruitful	3	11687	adj.	结果实的	可溶解的	带磁性的				'fru:tful	产量多的|多实的
frustrate	3	4856	v.	挫败	搭建	借阅				'frʌstreit	击败|挫折的|挫败的|无益的|破坏
fry	3	7089	n.	油炸食物	跨海大桥	移动硬盘				frai	油炸|煎|鱼苗
fulfil	3	5849	v.	实践	扎紧	订阅				ful'fil	完成|实行|履行|满期|满足|结束
fulfill	2	5431	v.	实践	减速	拆开				ful'fil	完成|实行|履行|满足|结束|达到
function	3	1442	n.	功能	夕阳	书架				'fʌŋkʃәn	函数|官能|活动|职务|行使职责|运行
fund	3	754	n.	基金	鼓槌	皮革	an emergency fund			fʌnd	存款|提供资金|积累|财源|贮藏|资金
funding	2	2141	n.	资金	台阶	沙漏				'fʌndiŋ	债务转期
funeral	3	2885	n.	葬礼	肩膀	石灰				'fju:nәrәl	出殡
funny	1	1789	adj.	好笑的	狭窄的	直线的				'fʌni	有趣的|滑稽人物|滑稽的
fur	3	4700	n.	毛皮	课表	台阶				fә:	以毛皮制作|使生水垢|使生苔|生苔|积水垢
furious	3	5544	adj.	狂怒的	矮小的	脆弱的				'fjuәriәs	吵闹的|激烈的
furnace	3	9102	n.	火炉	绿茶	贝壳				'fә:nis	在炉中烧|熔炉|考验
furnish	3	7335	v.	供给	跳跃	撕破				'fә:niʃ	供应|提供|装设|配料
furniture	3	2669	n.	家具	车票	书架				'fәnitʃә	帆具
further	3	11239	adj.	更远的	静止的	破旧的				'fә:ðә	促进|助长|增进|更多的|更进一步地|更远地|此外|此外的
furthermore	3	3213	adv.	此外	相继	向前				'fә:ðә'mɒ:	而且
fury	2	6574	n.	愤怒	台阶	餐桌				'fjuri	狂乱|狂怒|狂怒的人|狂暴
fuse	2	10364	n.	保险丝	垃圾桶	小提琴				fju:z	导火线|熔化|融合
fuss	2	9325	n.	大惊小怪	冷却装置	售票窗口				fʌs	使激动|使烦燥|小题大作|忙乱|无事自扰|焦急|焦燥
gain	3	1253	v.	获得	染红	削弱	gain confidence			gein	利润|增加|增益|增进|得到|收获|获利|赚到
galaxy	2	3016	n.	银河	课表	台灯				'gælәksi	一群|星系|银河系
gallery	3	3354	n.	走廊	书签	列车				'gælәri	图库|收集|最高楼座|画廊
gallon	3	6013	n.	加仑	讲义	窗框				'gælәn
gamble	2	9148	n.	赌博	螺帽	岩浆				'gæmbl	冒险|孤注一掷
gang	3	2614	n.	队	鞋带	窗框				gæŋ	使成群结队|帮|成群结队|结成一伙|群
gangster	2	9353	n.	流氓	玻璃	玫瑰				'gæŋstә	恶棍|打手|暴徒|歹徒
gaol	2	34762	n.	监禁	样本	螺帽				dʒeil	监狱
gap	3	2121	n.	缝隙	夕阳	问号				gæp	图形应用程序|打开缺口|缺口|豁开|通用汇编程序|造成缝隙|间断|间距
garage	3	3208	n.	车库	贝壳	样本				gә'rɑ:ʒ. 'gærɑ:ʒ	把车送入修车场|机库|汽车修理厂
garbage	3	3934	n.	垃圾	夕阳	年鉴				'gɑ:bidʒ	废物|无用信息
gardener	3	5751	n.	园丁	石灰	毛毯				'gɑ:dәnә	园艺家|花匠
garlic	2	2956	n.	大蒜	电源	石灰				'gɑ:lik
garment	2	6112	n.	衣服	草原	车票				'gɑ:mәnt	外表|衣装
gas	1	1023	n.	气体	台灯	帆布				gæs	毒气|汽油|煤气|瓦斯
gaseous	3	18191	adj.	气体的	褶皱的	酸甜的				'gæsiәs	无实质的|气态的|气的
gasoline	3	4082	n.	汽油	讲义	青苔				'gæsәli:n
gasp	3	5660	n.	喘气	岩浆	贝壳				gæsp	喘息|气喘吁吁地说|渴望
gather	3	1347	v.	收集	染红	填满	gather evidence			'gæðә	使聚集|搜集|渐增|积聚|聚集|集合
gathering	2	3999	n.	聚集	台阶	温度				'gæðәriŋ	富集|采集|集中
gauge	3	6046	n.	标准度量	跨海大桥	售票窗口				geidʒ	估计|精确计量|线规|计量器
gay	3	2056	adj.	欢快的	密封的	透明的				gei	快乐的|放荡的|艳丽的
gaze	3	3327	n.	注视	样本	玻璃				geiz	凝视
gear	3	2607	n.	齿轮	问号	插座				giә	以齿轮连起|使适应|安排|工具|开动|连接上|适合
gene	1	2287	n.	基因	列车	座垫				dʒi:n
general	3	804	adj.	一般的	弯曲的	密封的	a general rule			'dʒenәrәl	一般|全面的|大体|大体的|将军|常规|总的|普遍的
generalization	2	8708	n.	一般化	温度计	洗衣机				,dʒenәrәlai'zeiʃәn	推广|普适化|普遍化|概括
generalize	2	10707	v.	一般化	打瞌睡	做记录				'dʒenәrәlaiz	形成概念|推广|概括|笼统讲
generally	3	1202	adv.	通常	格外	斜着				'dʒenәrәli	普遍地|逐渐地
generation	3	1026	n.	一代	木椅	草原				.dʒenә'reiʃәn	一世|世代|产生|生殖
generator	3	5836	n.	产生器	指南针	小提琴				'dʒenәreitә	发生器|发电机|生产者
generosity	2	7952	n.	慷慨	书签	沙漏				.dʒenә'rɒsiti	宽大
generous	3	3886	adj.	慷慨的	加厚的	潮湿的				'dʒenәrәs	丰富的|大量的|有雅量的
genetic	1	2721	adj.	创始的	静止的	遮光的				dʒi'netik	生殖的|起源的|遗传学的|遗传的
genetics	2	7640	n.	遗传学	温度计	马蹄铁				dʒi'netiks
genius	3	4065	n.	天才	台阶	河床				'dʒi:njәs	天赋|特征|神魔|精神
gentle	3	3393	adj.	温和的	破旧的	静止的				'dʒentl	文雅的
gentleman	3	2447	n.	绅士	列车	船票				'dʒentlmәn	先生
gently	3	2751	adv.	温和地	仓促地	分别地				'dʒentli	温柔地|轻轻地|逐渐地
genuine	3	3747	adj.	真正的	狭窄的	热闹的				'dʒenjuin	真实的|真性的|诚恳的
geographical	2	6716	adj.	地理学的	不均匀的	折叠式的				dʒiә'græfikl	地理的
geography	3	5163	n.	地理学	温度计	收音机				dʒi'ɒgrәfi	地理
geology	3	11449	n.	地质学	收音机	马蹄铁				dʒi'ɒlәdʒi	地质情况
geometrical	2	22692	adj.	几何学的	不均匀的	带磁性的				.dʒiәu'metrikl	几何的
geometry	3	7851	n.	几何学	指南针	温度计				dʒi'ɒmәtri
germ	3	9241	n.	细菌	鞋带	闪电				dʒә:m	根源|生殖细胞|病菌|种子|胚|胚芽|芽胞
German	3	1823	n.	德国人	马蹄铁	洗衣机				'dʒә:mәn	同父母的|德国人的|德国的|德国语的|德语
Germany	3	929	n.	德国	鞋带	列车				'dʒә:mәni
gesture	3	2969	n.	手势	车厢	毛毯				'dʒestʃә	作姿态|作手势|姿态
ghost	1	3266	n.	鬼	课表	台阶				gәust	一丝|一点|幻影|灵魂|鬼似地游荡
giant	3	2539	n.	巨人	小船	插座				'dʒaiәnt	大力士|巨大怪物|巨大的|庞大的
gigantic	2	7783	adj.	巨人般的	不均匀的	折叠式的				dʒai'gæntik	巨大的
ginger	2	7328	n.	姜	小船	工资				'dʒindʒә	使有生气|使活泼|姜黄色|姜黄色的|用姜调味|精力
glamour	2	8154	n.	魅力	皮革	电源				'glæmә	迷人的美|迷惑|魔法
glance	3	2417	n.	一瞥	温度	铅笔				'glɑ:ns	使掠过|反射|扫视|掠过|提到|略说|辉矿类|闪光
glare	3	6371	n.	闪耀光	温度计	洗衣机				glєә	刺眼|发眩光|瞪眼表示|瞪视
gleam	2	10208	n.	光束	沙漏	绿茶				gli:m	使发微光|使闪烁|反光|微光|闪烁|隐约地闪现
glide	3	7090	n.	滑动	小船	车厢				glaid	使滑动|流水|流逝|溜走|滑翔|滑过
glider	2	16453	n.	滑翔员	温度计	小提琴				'glaidә	滑翔机
glimpse	3	4555	n.	一瞥	台阶	渔网				glimps	一闪|投以一瞥|瞥见|闪烁不定
glitter	3	11840	n.	灿烂	帆布	车票				'glitә	辉耀|闪烁
global	3	1110	adj.	全球的	褶皱的	偷懒的				'glәubl	共用|普遍的|球形的|综合的|通用的
globe	3	4735	n.	球	沙漏	台阶				glәub	地球仪|天体|成球状|球状物
gloomy	3	9832	adj.	抑沉的	含盐的	刺耳的				'glu:mi	忧闷的|悲观的|黑暗的
glorify	2	13582	v.	赞美	排队	卸货				'glɒ:rifai	使辉煌|美化|赞扬
glorious	3	6191	adj.	光荣的	热闹的	狭窄的				'glɒ:riәs
glory	3	4113	n.	光荣	工资	讲义				'glɒ:ri	壮丽|繁荣|自豪|荣耀|荣誉
glossary	2	16773	n.	专业词典	冷却装置	跨海大桥				'glɒsәri	图文集|术语集|词表
glove	3	3095	n.	手套	车灯	绿茶				glʌv	给…戴手套
glow	3	5092	n.	赤热	车厢	浓雾				glәu	光辉|发热|发红光|洋溢|激动|热情|热烈|红光|红光焕发
glue	3	7268	n.	胶	玫瑰	螺帽				glu:	粘合|粘性物|胶合
gnaw	2	12600	v.	咬	溶解	盘起				nɒ:	侵蚀|啃|折磨|消耗
goal	3	681	n.	目标	肩膀	鞋带				gәul	守门员|射门得分|得分|攻门|球门|终点
goat	3	4674	n.	山羊	插座	沙漏				gәut	替罪羊|色鬼
God	1	2809	n.	上帝	夕阳	肩膀				^ɔd	使神化|偶像|神像
goddess	2	6636	n.	女神	车票	草原				'gɒdis	受崇拜的女性|美女
gold	1	1256	n.	黄金	座垫	帆布				gәuld	似金的|宝贵|金制的|金块|金的|金色|金色的|钱财
golden	3	1821	adj.	金的	透明	耐热				'gәuldn	兴隆的|含金的|繁盛的|贵重的|金制的|金色的
golf	3	1801	n.	高尔夫球	跨海大桥	移动硬盘				gɒlf	打高尔夫球
goodness	3	5155	n.	仁慈	铅笔	玻璃				'gudnis	善良
goods	3	995	n.	货物	讲义	青苔				guds	动产|商品
goose	3	5529	n.	鹅	贝壳	沙漏				gu:s	与…性交|使生色|喝倒彩|弯把熨斗|突然加大油门|雌鹅|鹅肉
gorgeous	2	5457	adj.	华丽的	陡峭的	破旧的				'gɒ:dʒәs	灿烂的
gorilla	2	9367	n.	大猩猩	收音机	截面图				gә'rilә	歹徒|残暴的男人
gossip	2	6861	n.	闲聊	玻璃	玫瑰				'gɒsip	流言|爱讲闲话的人|说闲话|随笔
govern	3	3711	v.	统治	扎紧	减速				'gʌvәn	支配|管理
government	3	201	n.	政府	玫瑰	卷轴				'gʌvәnmәnt	内阁|政体|政治
governor	3	1811	n.	州长	铅笔	水闸				'gʌvәnә	总督|理事|管理者|统治者|节制器|调节器
gown	3	5262	n.	睡衣	索道	讲义				gaun	使穿睡衣|大学全体师生|法衣
grab	2	1477	v.	抓住	猜测	计数	grab the handle			græb	东方沿岸帆船|强占|抓取|抓握|抢去|捕获|掠夺|攫取|霸占
grace	3	11346	n.	优雅	讲义	座垫				greis	体面|使优美|恩典|恩惠|慈悲|谢恩祷告|赦免|风度
graceful	3	7236	adj.	优美的	干燥的	矮小的				'greisful
gracious	3	8538	adj.	亲切的	微凉的	轻柔的				'greiʃәs	慈善的
gradient	2	14325	n.	倾斜度	温度计	截面图				'greidiәnt	坡度|斜率|梯度|步行的|渐升的|渐降的
gradually	3	2961	adv.	逐渐地	仓促地	意外地				'grædʒuәli
graduate	3	2115	n.	毕业生	调色板	小提琴				'grædʒueit	准予…毕业|分等级|刻刻度|已得学位的|得学位|授予…学位|毕业|毕业的|研究生的|逐渐变为|量杯
grain	3	3222	n.	谷粒	沙漏	树叶				grein	成谷粒|本质|纹理|谷类|颗粒
grammar	3	8367	n.	语法学	收音机	截面图				'græmә	入门书|语法检查
grammatical	3	18423	adj.	语法的	昂贵的	光滑的				grә'mætikl	合乎语法的|文法上的|符合语法规则的|语法上的
gramme	3	24305	n.	克	草稿	样本				græm
gramophone	2	28039	n.	留声机	截面图	温度计				'græmәfәun
grand	3	2237	adj.	庄重的	无效的	蓬松的				grænd	主要的|伟大的|傲慢的|壮观的|宏大的|显赫的|最高的|豪华的|重大的|雄伟的
granddaughter	3	8528	n.	孙女	沙漏	木椅				'^rændɔ:tә(r)	外孙女
grandfather	3	2950	n.	祖父	小船	台灯				'grændfɑ:ðә	原始资料组|始祖
grandmother	3	2495	n.	祖母	卷轴	帆布				'grændmʌðә	女祖先
grandson	3	6641	n.	孙子	闪电	鞋带				'grændsʌn	外孙
granite	2	6819	n.	花岗岩	小提琴	指南针				'grænit
grants	2		n.	补助金	小提琴	截面图					拨款|津贴
grape	3	4764	n.	葡萄	岩浆	河床				greip	葡萄树
graph	3	26137	n.	曲线图	指南针	调色板				græf	图形|图表
graphite	2	11261	n.	石墨	树叶	灯笼				'græfait
grasp	3	4181	n.	把握	书签	灯泡				græsp	抓|抓住|抓紧|控制|柄|理解|紧握|领会
grasshopper	2	15296	n.	蚱蜢	索道	渔网				'græshɒpә	蝗虫
grassy	2	10102	adj.	草绿色的	不均匀的	半透明的				'græsi	象草的|长满草的
grateful	3	3672	adj.	感谢的	灰白的	寒冷的				'greitful	令人快意的|受欢迎的|感激的
gratitude	3	7058	n.	感激之情	移动硬盘	冷却装置				'grætitju:d
grave	3	3358	n.	墓穴	问号	温度				greiv	严肃的|低沉的|坟墓|庄重的|死亡|终结|重大的|雕刻
gravel	2	5620	n.	砂砾	样本	课表				'grævәl	尿沙|沙砾|碎石
gravity	3	3956	n.	地心引力	移动硬盘	跨海大桥				'græviti	重力
gray	3	1939	n.	灰色	小船	草原		grey		grei	变灰色|年老的|成灰色|暗淡|灰白的|灰色的|老练的|阴沉的|面色苍白的
graze	2	7524	n.	吃草	课表	鞋带				greiz	擦伤|放牧|轻擦
grease	2	7921	n.	脂肪	年鉴	车灯				gri:s	兽脂|油脂|涂脂于|贿赂
greatly	3	3436	adv.	很	立刻	分别				'greitli	非常
greed	2	6753	n.	贪欲	课表	船票				gri:d	贪婪
greedy	3	8908	adj.	贪婪的	寒冷的	平滑的				'gri:di	贪吃的|贪得的
Greek	3	4063	n.	希腊人	垃圾桶	调色板				gri:k	希腊|希腊人的|希腊的|希腊语
greenhouse	3	5166	n.	温室	电源	台阶				'gri:nhaus
greet	3	3475	v.	问候	削弱	延误				gri:t	映入眼帘|欢迎|致敬
greeting	3	6324	n.	祝贺	书签	台灯				'gri:tiŋ	问候
grief	2	4092	n.	伤心	座垫	年鉴				gri:f	不幸|忧愁|悲痛|灾难
grieve	3	9760	v.	使悲伤	做记录	打瞌睡				gri:v	伤心|悲痛
grim	2	5348	adj.	冷酷的	矮小的	浑浊的				grim	可怕的|坚强的|残忍的|讨厌的
grin	2	4154	n.	露齿笑	收音机	截面图				grin	露齿而笑
grind	3	5372	n.	磨	索道	绿茶				graind	压榨|折磨|摩擦声|用功的学生|碾|磨光|磨擦|磨碎|苦差|苦干
grip	3	3694	n.	紧握	鼓槌	食堂				grip	吸住|手提包|抓紧|抱住|掌握|控制|握力|握手方式|握牢|支配|有吸引力|柄
groan	3	7178	n.	呻吟	年鉴	车厢				grәun	受压迫|叹息|呻吟地说|抱怨
grocer	3	14410	n.	食品商	截面图	调色板				'grәusә
grocery	3	3301	n.	食品杂货店	售票窗口	移动硬盘				'grәusәri	食品杂货业
groove	2	8325	n.	凹槽	月票	玻璃				gru:v	开槽于|惯例|理想境况
grope	2	10123	v.	摸索	敲门	卸货				grәup
gross	3	4409	n.	总数	绿茶	帆布				grәus	总共收入|总共的|总量|恶劣的|未打折扣的|粗野的
grove	2	7155	n.	小树林	马蹄铁	垃圾桶				grәuv
growl	2	8745	n.	吠声	岩浆	书架				graul	吼|咆哮|咆哮声|怒吠
growth	3	787	n.	增长	插座	车灯	population growth			grәuθ	栽培|生长|等比级数
grumble	2	8559	n.	怨言	树叶	窗帘				'grʌmbl	发牢骚|发隆隆声|抱怨|满腹牢骚
grunt	2	9626	v.	作呼噜声	追踪来源	通风散热				grʌnt	呼噜声|咕哝
guard	3	1284	n.	守卫者	小提琴	垃圾桶				gɑ:d	保卫|当心|护卫队|看守|警卫|警惕|警戒|防护装置|防止
guidance	3	3869	n.	指导	食堂	草原				'gaidns	导|领导
guide	3	1779	n.	向导	河床	绿茶				gaid	任向导|导游|带领|引导者|指南|指导|操纵|支配|管理|路标|辅助线
guilt	2	3628	n.	罪行	渔网	铅笔				gilt	内疚|犯罪|罪
guilty	3	2061	adj.	犯罪的	陡峭的	蓬松的				'gilti	心虚的|有罪的|有过失的|自觉有罪的|自觉有错的
guitar	2	3658	n.	吉他	台灯	闪电				gi'tɑ:
gulf	3	6929	n.	海湾	温度	木椅				gʌlf	吞没|深渊|漩涡|隔阂
gum	3	5971	n.	树胶	餐桌	卷轴				gʌm	使有粘性|分泌树胶|发粘|橡皮|橡皮糖|涂以树胶|牙床|用胶粘|老天
gun	3	840	n.	枪	肩膀	草原				gʌn
gunpowder	3	16953	n.	火药	车灯	电源				'gʌnpaudә	有烟火药
gust	2	10137	n.	突然一阵	跨海大桥	售票窗口				gʌst	爱好|趣味
gutter	2	10884	n.	排水沟	洗衣机	指南针				'gʌtә	开沟于|槽|流|装订线|贫民区
guy	1	364	n.	家伙	车票	年鉴				gai	取笑|嘲弄|支索|用支索撑住|逃跑
gymnasium	3	13057	n.	健身房	小提琴	截面图				dʒim'neiziәm	体育馆|健身室|运动场
habit	3	2308	n.	习惯	卷轴	插座				'hæbit	习性|使穿衣|嗜好
habitual	3	13451	adj.	习惯的	油腻的	蓬松的				hә'hitʃuәl	以习惯为常业的|平常的|惯常的
hail	2	6105	n.	冰雹	台灯	绿茶				heil	万岁|下雹|使象下雹样落下|向…欢呼|招呼|欢呼|欢迎|致敬
haircut	3	8476	n.	理发	讲义	草稿				'hєәkʌt	发式
hall	3	1839	n.	门厅	卷轴	闪电				hɒ:l	会堂|走廊
halt	3	5267	n.	停止	课表	车厢				hɒ:lt	休息|使停止|使立定|有缺点|立定|踌躇|蹒跚
halve	2	10095	v.	二等分	打瞌睡	做记录				hɑ:v	对半分享|把…减半
ham	2	6170	n.	火腿	毛毯	沙漏				hæm	做作的|后腿|演得过火|笨拙演员|过火的
hamburger	3	7483	n.	汉堡	讲义	鞋带				'hæmbә:gә	汉堡包|汉堡牛排|纯精牛肉|肉饼
hammer	3	6231	n.	锤	灯泡	车票				'hæmә	敲打|连续锤打|钉|钉锤|铁锤|锤头|锤打
hamper	2	9044	n.	食篮	玻璃	硬币				'hæpә	使困累|妨碍|牵制|阻碍|阻碍物|食盒
handbook	2	13017	n.	手册	木椅	石灰				'hænd,buk
handful	3	3109	n.	少数	台灯	夕阳				'hændful	一把|棘手事
handicap	2	8589	n.	障碍	座垫	灯泡				'hændikæp	不利条件|加障碍于|困难|妨碍
handkerchief	3	8487	n.	手帕	夕阳	玻璃				'hæŋkәtʃif	围巾|头巾
handout	2	12059	n.	施舍物	收音机	截面图				'hændaut	分发的印刷品资料|广告物品|救济品
handsome	3	3838	adj.	英俊的	油腻的	沉重的				'hænsәm	大方的|慷慨的|灵敏的|相当可观的|美观的
handwriting	3	9204	n.	笔迹	沙漏	样本				'hændraitiŋ
handy	3	6380	adj.	便利的	轻柔的	生锈的				'hændi	便于使用的|容易取得的|敏捷的|易操作的
hang	3	867	v.	悬挂	缩短	打印	hang a mirror			hæŋ	使悬而未决|垂下|悬着|悬而不决|意义|绞死|被绞死|装饰|诀窍|踌躇|附着
happen	1	216	v.	发生	抛掷	缩短				'hæpәn	恰巧
happiness	1	3870	n.	快乐	铅笔	草原				'hæpinis	幸运|适当
harbor	3	5726	n.	港	螺帽	木椅		harbour		'hɑ:bә	入港停泊|庇护|藏匿|避难所
harden	3	8207	v.	使变硬	打瞌睡	做记录				hɑ:dn	使冷酷|使坚强|变冷酷|变硬
hardly	3	1741	adv.	几乎不	仓促地	悄悄地	hardly enough			'hɑ:dli	刚刚|勉强是
hardship	3	6922	n.	艰难	车票	水闸				'hɑ:dʃip	受苦|吃苦|苦难|辛苦
hardware	3	4019	n.	硬件	绿茶	贝壳				'hɑ:dwєә	五金器具|零件
hardy	2	10388	adj.	难的	干燥	耐热				'hɑ:di	努力地|勇敢的|坚硬地|坚硬的|艰苦的|辛苦地
hare	3	14507	n.	野兔	索道	月票				hєә	飞跑
harm	3	3651	n.	伤害	夕阳	食堂				hɑ:m	害处|损害
harmful	3	5809	adj.	有害的	无效的	密封的				'hɑ:mful	伤害的
harmonious	2	12523	adj.	和睦的	刺耳的	平滑的				hɑ:'mәuniәs	协调的|和谐的|调和的
harmony	3	4669	n.	协调	帆布	座垫				'hɑ:mәni	和声学|和睦|调和
harness	3	9768	n.	马具	讲义	月票				'hɑ:nis	利用…以产生动力|披上甲胄|挽具状带子|甲胄|给…上挽具|驾驭
harp	2	11984	n.	竖琴	夕阳	木椅				hɑ:p	不停地说|弹奏竖琴
harsh	3	3471	adj.	粗糙的	静止的	发亮的				hɑ:ʃ	严厉的|刺耳的|苛刻的
harvest	3	4839	n.	收获	草原	石灰				'hɑ:vist	成果|收割|收获期|收获物
hassle	2	10953	v.	争论	分装	退还				'hæsl	与…争辩|使烦恼|激烈而持久的争论
haste	3	13347	n.	匆忙	索道	铅笔				heist	急忙
hasten	3	9445	v.	催促	抛掷	折返				'heisn	加紧|急忙|赶快
hasty	3	12658	adj.	匆匆的	微凉的	干燥的				'heisti	性怠的|轻率的
hatch	3	7365	n.	孵化	问号	车厢				hætʃ	孵|孵出|策划|舱口
hate	3	1526	n.	憎恨	餐桌	毛毯				heit	仇恨|厌恶|恨|憎恶
hateful	3	14495	adj.	憎恨的	酸甜的	微凉的				'heitful	可恨的|可恶的
hatred	3	5252	n.	憎恨	水闸	讲义				'heitrid	仇恨|憎恶|敌意
haughty	2	19401	adj.	傲慢的	矮小的	灰白的				'hɒ:ti	崇高的|骄傲的
haul	2	4191	n.	用力拖拉	冷却装置	移动硬盘				hɒ:l	强拉|拉|拖|拖拉|拖运|拖运距离|捕获量|改变主意|改变方向
haunt	2	5014	n.	常到的地方	售票窗口	移动硬盘				hɒ:nt	作祟|出没|出没于|常到|生息地|萦绕于
hawk	3	7924	n.	鹰	河床	沙漏				hɒ:k	像鹰一般地袭击|兜售|叫卖|咳出|咳嗽|捕捉|掠夺者|放鹰行猎|散播|清嗓|鹰派成员
hay	3	7184	n.	干草	插座	贝壳				hei	供给干草|制干草|晒干草
hazard	3	4876	n.	冒险	皮革	毛毯				'hæzәd	使冒危险|冒…的危险|危险|机会|相关危险|赌运气
hazardous	2	5358	adj.	危险的	酸甜的	生锈的				'hæzәdәs	冒险的|碰运气的
headache	3	4745	n.	头痛	石灰	卷轴				'hedeik	令人头痛之事
heading	3	9765	n.	标题	绿茶	车厢				'hediŋ	上标题|方向|起始字
headline	3	3293	n.	大标题	收音机	洗衣机				'hedlain	为…做标题|写标题|新闻摘要
headlong	2	18274	adj.	头向前的	带磁性的	折叠式的				'hedlɒŋ	仓猝而用力的|头向前地|猛然地|用力地|轻率的
headmaster	3	16726	n.	校长	窗帘	毛毯				'hed'mɑ:stә	监工
headquarters	3	2867	n.	总部	渔网	餐桌				hed'kwɒ:tәz	司令部|总署|总部人员|本部
heal	3	4371	v.	痊愈	眨眼	染红				hi:l	使和解|使复原|治愈
heap	3	7087	n.	堆	车票	座垫				hi:p	堆积|累积|装满|许多
hearth	2	10697	n.	炉床	玫瑰	玻璃				hɑ:θ	敞炉|火床|灶台|炉缸|炉膛|炉边|锻造炉
hearty	2	10166	adj.	诚恳的	加厚的	陡峭的				'hɑ:ti	丰盛的|健壮的|热烈的
heat	3	1009	n.	热	玫瑰	小船				hi:t	体温|使激动|加剧|加热|把…加热|激昂|热度|高潮
heater	2	8719	n.	加热器	温度计	垃圾桶				'hi:tә	加热工|灯丝
heating	3	6037	n.	加热	小船	鞋跟				'hi:tiŋ	供暖的|供暖系统|供热|加热的|暖气装置|暖气设备
heave	2	9170	n.	举	螺帽	鞋带				hi:v	使举起|使鼓起|凸起|喘息|抛|抛出|用力举起|起伏|鼓起
heaven	3	2626	n.	天堂	绿茶	皮革				'hevn	上帝|天空
heavily	3	2363	adv.	很重地	仓促地	悄悄地				'hevili	严重地|难以忍受地
hedge	3	6032	n.	树篱	课表	肩膀				hedʒ	两面下注以防…的损失|两面下注以防损失|偷偷摸摸的|套头交易|套期保值|妨碍|树篱的|用树篱围|筑树篱|躲闪|障碍
heel	3	3056	n.	脚后跟	收音机	马蹄铁				hi:l	倾侧|后部|尾随|用脚后跟传球|紧随|装以鞋跟|踵|追赶
height	3	2040	n.	高度	船票	肩膀				hait	海拔|顶点|高地
heighten	2	7990	v.	增高	收割	盘起				'haitn	加强|升高|变大|提高
heir	3	6177	n.	继承人	马蹄铁	洗衣机				єә	后嗣|嗣子
helicopter	3	3100	n.	直升机	马蹄铁	截面图				'helikɒptә	乘直升机|由直升机运送
hell	3	1456	n.	地狱	帆布	索道				hel	毁坏|狂饮|苦境|训斥|邪恶势力|阴间|飞驰
helmet	3	4303	n.	钢盔	台阶	绿茶				'helmit	盔|给…戴头盔|防护帽
helpful	3	3054	adj.	有帮助的	半透明的	带磁性的				'helpful	有用的|有益的
helpless	3	6550	adj.	无助的	直线的	干燥的				'helplis	无依无靠的|无能为力的
hemisphere	2	8591	n.	半球	车票	窗帘				'hemisfiә	地球的半面|大脑半球
hen	1	7934	n.	母鸡	灯笼	温度				hen	雌禽
hence	3	3639	adv.	因此	至今	斜着				hens	从此
henceforth	2	17401	adv.	自此以后	直截了当	横向地				hens'fɒ:θ	今后
herald	2	12546	n.	使者	台灯	食堂				'herәld	传令官|传达|先驱|宣布|欢呼|预报
herb	2	3573	n.	药草	河床	书签				hә:b	草|草本|草药|香草
herd	3	5174	n.	兽群	草原	食堂				hә:d	人群|使成群|放牧|牧人|群集|聚在一起
heritage	2	3175	n.	遗产	螺帽	铅笔				'heritidʒ	祖先遗留物|继承物|遗传性
hero	3	1912	n.	英雄	鼓槌	浓雾				'hiәrәu	男主角|超越常人者
heroic	3	6176	adj.	英勇的	浑浊的	沉重的				hi'rәuik	史诗|壮丽雄伟的|英勇行为|英雄式的|英雄诗
heroine	3	8342	n.	巾帼英雄	冷却装置	跨海大桥				'herәuin	二乙酰吗啡|二醋吗啡|女主角|海洛因|烈妇
hesitate	3	3924	v.	犹豫	打印	褪色				'heziteit	停顿|支吾|踌躇|迟疑
hide	3	1255	v.	隐藏	伸展	填满	hide the key			haid	兽皮|剥…的皮|藏|躲藏|躲藏处|迹象|遮避|隐瞒
hierarchy	2	5206	n.	等级制度	售票窗口	移动硬盘				'haiәrɑ:ki	僧侣统治|分层结构|分级结构|新闻组|新闻组分层|等级体系
highly	3	1320	adv.	高度地	分别地	悄悄地				'haili	大大地|非常|非常赞许地
highway	3	2583	n.	公路	铅笔	绿茶				'haiwei	大路|大道|捷径
hike	2	4456	n.	徒步旅行	冷却装置	跨海大桥				haik	上升|使高涨|拉起|提高|步行|涨价|远足
hillside	3	6756	n.	山坡	毛毯	年鉴				'hilsaid	山腹
hinder	2	8229	adj.	后面的	生锈的	无效的				'hindә	打扰|阻碍
hindrance	2	18548	n.	妨害	年鉴	书架				'hindrәns	阻碍物|障碍
hinge	2	8810	n.	铰链	水闸	月票				hindʒ	依…而转移|关键|枢纽|装铰链|靠铰链移动
hint	3	3909	n.	暗示	绿茶	车厢				hint	提示|示意
hip	2	2603	n.	臀部	铅笔	台灯				hip	使忧郁|喝彩声|忧郁|熟悉内情的|给造屋脊|蔷薇果
hire	3	1491	v.	雇用	计数	擦干	hire a driver			haiә	出租|受雇|租用|租金|雇请
hiss	2	7778	n.	嘘声	讲义	草原				his	发出嘘声|发嘶嘶声|发嘶嘶声表示|嘶嘶声
historian	2	2542	n.	历史学家	移动硬盘	跨海大桥				hi'stɒ:riәn	记事者
historic	2	2492	adj.	有历史意义的	可溶解的	不均匀的				hi'stɒrik	历史上著名的|有历史性的
historical	3	1472	adj.	历史的	潮湿的	油腻的				hi'stɒrikәl	历史上的|历史性的|史实的
history	3	350	n.	历史	肩膀	河床				'histәri	历史学|历史记录|发展过程|经历|过去|过去的事
hit	3	535	v.	击中	颤动	溶解	hit the target			hit	偶然碰上|冲撞|打|打中|打击|找到|瞬时打扰|碰撞|袭击|讽刺
hitherto	2	16041	adv.	迄今	逐步	悄声				.hiðә'tu:	至今
hoarse	2	14101	adj.	沙哑的	积雪的	发霉的				hɒ:s	嘶哑的|声嘶的
hoe	2	15567	n.	锄头	课表	年鉴				hәu	用锄耕地|锄
hoist	2	9437	n.	升高	书签	工资				hɒist	举起|升起|推动|起重机
hole	3	1213	n.	孔	车厢	渔网				hәul	凿洞|挖洞|掘坑|洞|漏洞|穴|进洞
hollow	3	7413	n.	洞	书签	灯泡				'hɒlәu	凹的|山谷|形成空洞|挖空|空的|空腹的|窟窿|虚伪的
holy	3	2375	adj.	神圣的	透明的	褶皱的				'hәuli	圣洁的|神圣的东西|至善的
homely	2	17381	adj.	家常的	偷懒的	寒冷的				'hәumli	平凡的|朴实无华的
homogeneous	2	11195	adj.	同种的	破旧的	发亮的				.hәumә'dʒi:niәs	同质的|均匀的|纯一的|齐性的
honest	1	2530	adj.	诚实的	干燥的	防水的				'ɒnist	可靠的|坦直的
honesty	3	6192	n.	诚实	鞋跟	电源				'ɒnisti	公正|正直
honey	1	2932	n.	蜂蜜	河床	船票				'hʌni	加蜜使甜|奉承|对…说甜言蜜语|爱人|甘美的|甜蜜|甜蜜的|蜂蜜似的|说甜言蜜语
honeymoon	3	8111	n.	蜜月	插座	河床				'hʌnimu:n	渡蜜月|蜜月假期
honour	3	32290	n.	荣誉	铅笔	索道				'ɒnә	信用|勋章|名誉|头衔|实践|尊敬|承兑|授予荣誉|阁下
honourable	3	33544	adj.	值得尊敬的	带磁性的	不均匀的				'ɒnәrәbl	体面的|正直的|荣耀的|荣誉的|高贵的
hook	3	3791	n.	钩	玫瑰	肩膀				huk	偷窃|引上钩|弯成钩状|挂…于钩上|钩住|钩状|钩紧|镰刀|陷阱
hop	2	5647	n.	单脚跳	截面图	马蹄铁				hɒp	加蛇麻子于|服麻醉药|舞会|跃过|跳上|跳跃|跳跃式传输|飞行
hopeful	3	5116	n.	有希望之人	跨海大桥	售票窗口				'hәupful	保持乐观的|怀抱希望的|有前途之人|有希望的
hopeless	3	7926	adj.	无希望的	半透明的	折叠式的				'hәuplis	不可救药的|绝望的
horizon	3	3113	n.	地平线	垃圾桶	马蹄铁				hә'raizәn	眼界|视地平
horizontal	3	6000	n.	水平线	指南针	调色板				.hɒri'zɒntәl	平坦的|横的|水平|水平位置|水平线的|水平面
horn	3	3653	n.	角	木椅	草稿				hɒ:n	号角|喇叭|用角触|角制的|角质|长角于
horrible	3	3750	adj.	可怕的	破旧的	积雪的				'hɒrәbl	极讨厌的|遭透的
horror	3	3318	n.	惊骇	闪电	铅笔				'hɒrә	恐怖|恐惧|惨状
horsepower	3	12375	n.	马力	青苔	电源				'hɒ:spauә
hose	2	6226	n.	水管	书签	闪电				hәuz	橡皮软管|用水管浇|长统袜
hospitality	2	8356	n.	款待	贝壳	水闸				.hɒspi'tæliti	亲切|殷勤
host	3	1840	n.	主人	青苔	草稿				hәust	主机|作…节目主持人|宿主机|当主人招待|旅馆老板|节目主持人
hostage	2	3972	n.	人质	河床	课表				'hɒstidʒ	抵押品
hostess	3	10323	n.	女主人	垃圾桶	马蹄铁				'hәustis	女房东|女老板
hostile	3	4163	adj.	敌人的	生锈的	密封的				'hɒstail	怀敌意的|敌对分子|敌对的
hound	2	9177	n.	猎犬	小船	螺帽				haund	使追逐|带猎犬狩猎|激励|追捕
household	3	1967	n.	家庭	温度	绿茶				'haushәuld	一家人|家常的|家庭的|家族|王室|王室的
housewife	3	8592	n.	主妇	皮革	书架				'hauswaif	家庭妇女
hover	2	5041	v.	盘旋	撕破	染红				'hʌvә	孵|徘徊|翱翔
however	1	284	adv.	然而	向前	非常				hau'evә	可是|无论如何|究竟怎样
howl	2	8380	n.	嗥叫	餐桌	河床				haul	号叫|吠声|呼啸|咆哮|对…吼叫|狂吠|狂喊着说
huddle	2	7190	n.	杂乱一团	移动硬盘	冷却装置				'hʌdl	乱堆|把…挤在一起|拥挤|挤作一团|混乱|草率了事|蜷曲|蜷缩
hug	2	3858	n.	紧抱	车厢	鼓槌				hʌg	使沾沾自喜|坚持|拥抱
huge	1	911	adj.	极大的	脆弱的	浑浊的				hju:dʒ	巨大的|无限的
hull	2	6683	n.	壳	树叶	年鉴				hʌl	去壳|皮|船体
hum	2	6823	n.	嗡嗡声	洗衣机	收音机				hʌm	发低哼声|哼|哼声|嗯|杂声|用哼声表示
human	1	399	n.	人类	渔网	书架				'hju:mәn	人|人性的|人类的|似人类的|有同情心的
humanitarian	2	5270	n.	人道主义者	冷却装置	跨海大桥				hju:.mæni'tєәriәn	人道主义的|凡人论的|博爱的|博爱者|基督凡人论者
humanity	2	3501	n.	人性	河床	水闸				hju:'mæniti	人类|博爱
humble	3	5970	adj.	低下的	寒冷的	灰白的				'hʌmbl	使…卑下|粗陋的|谦逊的|贬抑|降低…地位
humid	3	10699	adj.	潮湿的	脆弱的	直线的				'hju:mid	多湿气的|湿润的
humidity	2	8375	n.	湿气	夕阳	螺帽				hju:'miditi	湿度|潮湿
humiliation	2	7690	n.	耻辱	书签	列车				hju:.mili'eiʃәn	丢脸|谦卑
humor	1	3057	n.	幽默	岩浆	青苔				'hju:mә	心情|牵就|诙谐|迎合|顺应
humorous	3	9877	adj.	富幽默感的	折叠式的	半透明的				'hju:mәrәs	滑稽的|诙谐的
humour	3	3219	n.	幽默	水闸	问号				'hju:mә	体液|使满足|情绪|诙谐|迁就
hunger	3	4584	n.	饥饿	船票	电源				'hʌŋgә	使挨饿|挨饿|渴望|饥荒
hunt	3	3420	n.	狩猎	闪电	座垫				hʌnt	打猎|搜寻|搜索|猎区|猎食|追捕
hurl	2	7332	n.	用力的投掷	跨海大桥	移动硬盘				hә:l	丢下|发射|愤慨地说出|猛投|猛掷|用力投掷
hurrah	2	27116	n.	欢呼声	温度计	调色板				hu'rɑ:	万岁|以欢呼迎接|呼万岁|欢乐|欢呼|骚动
hurricane	2	4512	n.	飓风	书签	窗框				'hә:rikәn	暴风|暴风雨
hurt	3	1140	v.	伤害	盘起	弯腰				hә:t	伤心|创伤|刺痛|危害|损害
hush	2	13814	n.	肃静	灯泡	浓雾				hʌʃ	别作声|嘘|安静|沉默|缄默
hut	3	5321	n.	小屋	毛毯	窗框				hʌt	临时军营|住在茅舍|茅舍
hydraulic	2	10564	adj.	与水有关的	半透明的	可溶解的				hai'drɒ:lik	水力的|水压的
hydrocarbon	2	13630	n.	碳氢化合物	售票窗口	冷却装置				.haidrәu'kɑ:bәn	烃
hydrogen	3	5103	n.	氢	食堂	青苔				'haidrәdʒәn	氢H2
hymn	2	9164	n.	赞美诗	小提琴	洗衣机				him	唱赞美歌|圣歌
hypotheses	2		n.	假设	贝壳	课表					假定|假说|前提
hysteria	2	10247	n.	歇斯底里症	移动硬盘	冷却装置				his'tiәriә	不正常的兴奋|歇斯底里|癔病
hysterical	2	9244	adj.	歇斯底里的	半透明的	不均匀的				his'terikәl	异常兴奋的|癔病的
i.e.	3		adv.	也就是说	直截了当	分别地				'ai'i:	也就是
ice cream	1		n.	冰淇淋	马蹄铁	调色板		ice-cream		'aiskri:m	乳白色的|冰淇淋的
icy	2	6454	adj.	冰的	透明	干燥				'aisi	冰冷的|冷淡的|滑溜的
ideal	3	2815	n.	理想	灯笼	闪电				ai'diәl	典范|唯心论的|完美的|思想|最后目标|理想的|空想的|观念|观念的
idealism	2	11045	n.	唯心主义	冷却装置	售票窗口				ai'diәlizm	唯心论|理想主义|观念论
ideally	2	7858	adv.	完美地	悄悄地	意外地				ai'diәli	理想地
identical	3	3822	adj.	同一的	光滑的	积雪的				ai'dentikәl	同等的|完全相同的|恒等的
identification	3	3289	n.	识别	硬币	螺帽				ai.dentifi'keiʃәn	认同|认证|身份证明|鉴别|鉴别法|鉴定
identity	1	1322	n.	身份	岩浆	浓雾				ai'dentiti	一致|恒等式|标记|标识|特性|相同
ideology	2	3644	n.	思想体系	售票窗口	冷却装置				.aidi'ɒlәdʒi	意识形态|空论|观念学|观念形态
idiom	3	12698	n.	习语	玻璃	船票				'idiәm	惯用语法|成语|方言
idiot	2	5944	n.	白痴	渔网	河床				'idiәt	极蠢之人|痴子|白痴者
idle	3	8146	adj.	懒惰的	陡峭的	油腻的				'aidl	使空转|使闲散|停顿的|无所事事|无用的|浪费|空转|空闲时间|空闲的|虚度|闲散|闲散的
idleness	2	23589	n.	懒惰	课表	螺帽				'aidlnis	失业|空载|闲散
ignite	2	7393	v.	点燃	扭动	奔跑				ig'nait	使兴奋|使灼热
ignorance	2	5789	n.	无知	河床	螺帽				'ignәrәns	不知情|愚味|愚昧
ignorant	3	7357	adj.	无知识的	可溶解的	带磁性的				'ignәrәnt	不知情的|不知道的|愚昧的|无知的|由无知产生的
ignore	3	1375	v.	不理睬	做记录	打瞌睡				ig'nɒ:	忽略|忽视|驳回
illegal	3	2071	adj.	违法的	沉重的	弯曲的				i'li:gәl	不合规定的|犯规的|非法的
illiterate	2	12243	n.	文盲	窗框	台灯				i'litәrәt	没受教育的|目不识丁的
illness	1	2303	n.	疾病	餐桌	岩浆				'ilnis	恶意|病
illuminate	2	5388	v.	照明	绕行	订阅				i'lju:mineit	使灿烂|照亮|用灯装饰|说明|阐明
illusion	3	4317	n.	幻影	餐桌	玻璃				i'lju:ʒәn	幻想|错觉
illustration	3	4475	n.	例证	车票	灯笼				.ilә'streiʃәn	插图
image	3	555	n.	影像	年鉴	石灰				'imidʒ	作…的像|反映|图像|图象|形象|想象|翻版|肖像|象征
imaginary	3	6513	adj.	想像的	陡峭的	矮小的				i'mædʒinәri	假想的|虚构的
imagination	3	2892	n.	想像	沙漏	肩膀				i.mædʒi'neiʃәn	听觉|想像力
imaginative	2	7925	adj.	想像的	灰白的	狭窄的				i'mædʒinәtiv	虚构的
imagine	3	909	v.	想象	订阅	填满				i'mædʒin	想像|想像起来|猜测|设想
imitate	3	6150	v.	模仿	盘起	分装				'imiteit	仿造|冒充|效法
imitation	2	7375	n.	模仿	窗框	草稿				.imi'teiʃәn	仿制|仿制品|冒充|效法|赝品
immediate	3	2180	adj.	立即的	油腻的	透明的				i'mi:diәt	接近的|直接的
immediately	3	1142	adv.	立刻	分别	近来				i'mi:diәtli	直接地|立即
immense	3	5645	adj.	极广大的	带磁性的	折叠式的				i'mens	无边的|非常好的
immerse	2	8097	v.	沉浸	削弱	奔跑				i'mә:s	使陷入|浸
immigrant	3	2069	n.	移民	树叶	车灯				'imigrәnt	移入的|移民的
immigrate	3	13831	v.	使移居入境	倒车入库	追踪来源				'imigreit	移入
immigration	2	2431	n.	移民	石灰	样本				.imi'greiʃәn	移居
immortal	2	11365	n.	不朽人物	售票窗口	移动硬盘				i'mɒ:tәl	不死的|永远的|神仙|长久的
immune	2	4200	adj.	免疫的	斜向的	静止的				i'mju:n	不受影响的|免疫者|免除的
immunity	2	6941	n.	免疫	贝壳	温度				i'mju:niti	免疫性|免除
impair	2	7440	v.	损害	弯腰	打印				im'pєә	伤害|减少|削弱
impart	2	9673	v.	给予	搭建	延误				im'pɑ:t	传授|告知
impartial	2	12318	adj.	公平的	潮湿的	陡峭的				im'pɑ:ʃәl	不偏不倚的|不偏袒的|公正无私的
impatient	3	7451	adj.	不耐烦的	带磁性的	半透明的				im'peiʃәnt	急切的|着急的
imperative	2	8360	n.	命令	书架	车票				im'perәtiv	势在必行的|命令式的|强制的|必要的事|急需的|祈使语气|规则
imperial	2	5035	adj.	帝王的	昂贵的	酸甜的				im'piәriәl	壮丽的|宗主国的|特等品|至尊的
impetus	2	9359	n.	动力	餐桌	河床				'impitәs	冲动|动能|动量|推动力|起始
implication	3	2434	n.	牵连	船票	鼓槌				.impli'keiʃәn	含义|含蓄之意|推断|暗示
implicit	2	6734	adj.	暗示的	弯曲的	狭窄的				im'plisit	不讲明的|含蓄的|固有的|绝对的
implore	2	13717	v.	恳求	加热	点燃				im'plɒ:	哀求
import	3	4050	n.	进口货	截面图	洗衣机				im'pɒ:t	含…的意思|含义|引入|有关系|输入|进口|重要|重要性
importance	3	1573	n.	重要	餐桌	河床				im'pɒ:tәns	自大|重要地位|重要性
impose	3	2334	v.	征	加热	卸货				im'pәuz	以…欺骗|利用|把…强加于|施加影响|欺骗
impossible	3	1606	adj.	不可能的	折叠式的	可溶解的				im'pɒsәbl	令人无法忍受的|难以置信的
impoverish	2	26828	v.	使贫穷	打瞌睡	做记录				im'pɒvәriʃ	耗尽…的力气
impress	3	3055	n.	印象	草原	台灯				im'pres	传送|使有印象|印|印记|强征|影响|特征|给人印象|铭刻
impression	3	2537	n.	印象	讲义	石灰				im'preʃәn	印数|印模|印记|压迹|底色|影响|意念|效果|盖印
impressive	3	3258	adj.	威严的	脆弱的	直线的				im'presiv	给人深刻印象的
imprison	3	8465	v.	使下狱	打瞌睡	做记录				im'prizn	关押|关闭|拘禁|监禁|限制
improper	2	8245	adj.	不合适的	可溶解的	半透明的				im'prɒpә	不成体统的|不正确的|不适当的|不道德的|错误的
improvement	3	1936	n.	进步	水闸	渔网				im'pru:vmәnt	利用|好转|改善
impulse	2	4695	n.	冲动	螺帽	硬币				'impʌls	冲力|刺激|建议|推动|脉冲|驱使
impurity	2	17928	n.	杂质	年鉴	肩膀				im'pjuәriti	不洁|不纯
inaccessible	2	12956	adj.	难得到的	不均匀的	折叠式的				.inæk'sesәbl	难接近的|难达成的
inaccurate	2	8689	adj.	错误的	弯曲的	酸甜的				in'ækjurit	不准确的|不精确
inadequate	2	5006	adj.	不充分的	不均匀的	折叠式的				in'ædikwәt	不适当的
inasmuch	2	16991	adv.	因…之故	直截了当	意外地				.inәz'mʌtʃ	在…范围内
inaugurate	2	11908	v.	开始	填满	加热				i'nɒ:gjureit	举行…就职典礼
incandescent	2	16089	adj.	白热的	静止的	沉重的				.inkæn'desnt	灿烂的|白炽的|辉耀的|闪闪发光的
incapable	2	7779	adj.	无能力的	带磁性的	可溶解的				in'keipәbl	不能的|不能行的|耐不住的
incense	2	11969	n.	香	硬币	鼓槌				'inseins	使发怒|奉承|焚香|用香焚|香气
inch	3	8178	n.	英寸	鞋带	列车				intʃ	使缓慢地移动|小岛|慢慢前进|慢慢移动|身高
incident	3	1980	n.	事件	河床	硬币				'insidәnt	事变|入射的|外来的|小事|易于发生的|附带的
incidentally	2	8677	adv.	伴随地	悄悄地	意外地				.insi'dentәli	偶然|顺便
inclination	2	8270	n.	倾向	座垫	窗帘				.inkli'neiʃәn	倾斜度|倾角|点头|趋向
incline	3	12701	n.	倾斜	餐桌	夕阳				in'klain	使倾向于|使倾斜|倾向|斜坡|斜面|易于|爱好
inclusive	2	8272	adj.	包含的	陡峭的	平滑的				in'klu:siv	包括的
incompatible	2	10142	adj.	不相容的	不均匀的	折叠式的				.inkәm'pætәbl	不协调|不能并存的|矛盾的
incomplete	2	6938	adj.	不完全的	可溶解的	不均匀的				.inkәm'pli:t	不完善的|未完成的
incorrect	3	7280	adj.	不正确的	折叠式的	带磁性的				.inkә'rekt	不正确|不适当的|错误的
increase	3	660	n.	增加	夕阳	贝壳				in'kri:s	利益|加大|增进|繁殖
increasingly	3	1585	adv.	逐渐地	悄悄地	分别地				in'kri:siŋli	渐增地
incredible	2	3026	adj.	难以置信的	带磁性的	折叠式的				in'kredәbl
incur	2	8042	v.	招致	敲门	弯腰				in'kә:	担负|蒙受|遭遇
indeed	3	848	adv.	的确	悄然	常常				in'di:d	实在|甚至|真正地
indefinite	3	13974	adj.	模糊的	防水的	酸甜的				in'definit	不确定的|无限制的|无限的
indefinitely	2	8418	adv.	无期限地	直截了当	意外地
independence	3	2291	n.	独立	窗帘	青苔				.indi'pendәns	独立性|自主|自主性|自立
independent	3	1265	adj.	独立的	加厚的	发霉的				.indi'pendәnt	不受约束的|不须依赖的|无党派者|有主见的|独立自主者
index	3	2621	n.	索引	树叶	毛毯				'indeks	下标|做索引|变址|指出|指数|指标|指针|编入索引中|编索引|附标
India	3	1929	n.	印度	窗框	台灯				'indjә
Indian	3	1436	n.	印度人	温度计	收音机				'indiәn	印度的|印度群岛的|印第安人|印第安语|印第安语的
indication	3	3371	n.	指示	贝壳	硬币				.indi'keiʃәn	指征|暗示|象征|适应征
indicative	2	9866	adj.	指示的	加厚的	密封的				in'dikәtiv	指标的|表示…的|象征的
indifferent	3	8368	adj.	漠不关心的	半透明的	可溶解的				in'difәrәnt	中性的|中立的|无亲和力的|无作用的|无重要性的|淡漠的
indignant	3	14792	adj.	愤怒的	发亮的	褶皱的				in'dignәnt	愤慨的
indignation	2	12282	n.	愤怒	小船	鞋跟				.indig'neiʃәn	义愤|愤慨
indirect	3	6433	adj.	间接的	矮小的	昂贵的				.indi'rekt	不坦率的|非直截了当的
indiscriminately	2	18203	adv.	无差别	横向地	悄悄地				ˌɪndɪ'skrɪmɪnətlɪ	不分皂白|不分青红皂白地|任意地|滥
indispensable	3	8952	adj.	不可或缺的	半透明的	可溶解的				.indis'pensәbl	不可缺少之物|不可缺少的|绝对必要的|责无旁贷的
individual	3	762	n.	个人	草原	列车				.indi'vidʒuәl	个人的|个体|个别的|人|独特的
indoor	3	6107	adj.	户内的	狭窄的	陡峭的				'indɒ:	室内的
indoors	3	8145	adv.	在户内	偶然地	悄悄地				'in'dɒ:z
induce	2	5257	v.	引诱	校准	扭动				in'dju:s	归纳出|感应|招致|诱导
induction	2	10709	n.	归纳法	马蹄铁	截面图				in'dʌkʃәn	入门|就职|感应
indulge	2	6841	v.	纵情于	打瞌睡	做记录				in'dʌldʒ	使高兴|放任|沉溺|迁就
industrial	3	1913	adj.	工业的	沉重的	结实的				in'dʌstriәl	产业的|供工业用的|工业工人|工业股票|工业高度发展的
industrialize	3	23391	v.	使工业化	涂抹颜料	倒车入库				in'dʌstriәlaiz	实现工业化
industrious	2	18792	adj.	勤勉的	陡峭的	静止的				in'dʌstriәs	刻苦的
industry	3	551	n.	产业	灯笼	船票	the steel industry			'indәstri	企业|勤劳|实业|工业|有组织的劳动
inefficient	3	9644	adj.	无效率的	不均匀的	可溶解的				.ini'fiʃәnt	无效力的|无效的|无能的
inertia	2	12961	n.	惯性	小船	餐桌				i'nә:ʃә	惰性|迟钝
inevitably	2	4649	adv.	不可避免地	直截了当	横向地				in'evitәbli
inexpensive	3	5823	adj.	便宜的	灰白的	刺耳的				.inik'spensiv	不贵重的
infamous	1	7661	adj.	无耻的	热闹的	弯曲的				'infәmәs	不名誉的|声名狼藉的
infancy	2	10935	n.	幼年	车票	索道				'infәnsi	初期|婴儿期|幼儿期
infant	3	3037	n.	婴儿	岩浆	台灯				'infәnt	儿童|初学者|婴儿的|幼稚的
infect	3	5200	v.	传染	拆开	借阅				in'fekt	感染
infectious	2	7091	adj.	有传染性的	半透明的	带磁性的				in'fekʃәs	传染性的|易传染的
inference	2	9554	n.	推论	书签	列车				'infәrәns	推断|推理
inferior	3	7505	adj.	次等的	防水的	浑浊的				in'fiәriә	下方的|下标|下级的|次品|较差的|部下
inferiority	2	15138	n.	自卑	台灯	毛毯				in.fiәri'ɒriti	下位|下级|劣等|次等|次级
infinite	3	6860	n.	无限	船票	灯泡				'infinit	无穷的|无限的|极大的|神
infinitely	2	10970	adv.	无限地	分别地	意外地				'infinitli	庞大地|无数地
infinity	2	11224	n.	无限大	马蹄铁	垃圾桶				in'finiti	无穷|无限
inflate	2	8865	v.	使膨胀	做记录	打瞌睡				in'fleit	使充气|使得意|使通货膨胀|充气|膨胀
inflation	2	3197	n.	胀大	台阶	草原				in'fleiʃәn	充气吹胀|夸张|膨胀|通货膨胀
inflict	2	6479	v.	施以	减速	凝结				in'flikt	予以|使承受|加|加害|处
influence	3	1392	n.	影响力	调色板	指南针				'influәns	势力|影响|改变|权力
influential	3	4289	adj.	有影响的	折叠式的	半透明的				.infu'enʃәl	有势力的
inform	3	2177	v.	通知	填满	褪色				in'fɒ:m	使了解|使充满|告发|提供资料
infusion	2	10082	n.	注入	车灯	皮革				in'fju:ʒәn	泡制|注入物|浸泡|浸渍
ingenious	2	11520	adj.	灵敏的	矮小的	生锈的				in'dʒi:njәs	精巧的|聪明的
ingenuity	2	11595	n.	心灵手巧	冷却装置	跨海大桥				.indʒi'nju:iti	精巧|精巧设计
ingredient	3	2590	n.	成分	鼓槌	树叶				in'gri:diәnt	因素|拼料|组分|配合剂
inhabit	3	6052	v.	居住于	打瞌睡	做记录				in'hæbit	占据|栖息
inhabitant	3	5914	n.	居民	草稿	鞋跟				in'hæbitәnt	居住者
inherent	2	4924	adj.	固有的	微凉的	油腻的				in'hiәrәnt	与生俱来的|生来的
inherit	3	4471	v.	继承	绕行	跳跃				in'herit	接受遗产|遗传
inhibit	2	7404	v.	禁止	抛掷	排队				in'hibit	抑制|起抑制作用
initially	2	2715	adv.	最初	相继	先前				i'niʃәli	开头
initiate	2	3524	n.	入会	帆布	肩膀				i'niʃieit	传授基本知识给|开始|新加入的
initiative	3	2138	n.	主动行动	售票窗口	移动硬盘				i'niʃiәtiv	主动权|自发的|起始的|首创精神
inject	2	5597	v.	注射	分装	借阅				in'dʒekt	使入轨|注入
injection	3	5734	n.	注射	年鉴	食堂				in'dʒekʃәn	注入|注射剂
injure	3	3721	v.	伤害	催促	分装				'indʒә	使受冤屈|损伤|损害
injury	3	1553	n.	伤害	渔网	铅笔				'indʒәri	伤|侮辱|损伤
ink	3	5193	n.	墨水	索道	电源				iŋk	加墨水|墨汁|涂墨水于|签署
inland	2	11233	adj.	内陆的	弯曲的	发亮的				'inlәnd	内地|国内的
inlet	2	13676	n.	进口	车厢	月票				'inlet	供料口|入口|投料口|插入物
inn	3	6591	n.	旅馆	台灯	绿茶				in	住旅馆|客栈
innate	2	10178	adj.	先天的	无效的	狭窄的				i'neit	天生的|生来的
inner	3	2449	adj.	内部的	刺耳的	矮小的				'inә	内心的|内部
innocent	3	2775	adj.	无罪的	斜向的	蓬松的				'inәsәnt	不懂事的|天真的人|无知的|笨蛋
innovation	2	3657	n.	改革	玻璃	夕阳				.inәu'veiʃәn	创新|刷新
innumerable	2	12952	adj.	无数的	浑浊的	密封的				i'nju:mәrәbl	数不清的
inorganic	2	17501	adj.	无机的	褶皱的	破旧的				.inɒ:'gænik	无生物的|非自然形成的
input	3	4120	n.	输入	河床	窗帘				'input	输入电路
inquire	3	6687	v.	询问	遮挡	排队				in'kwaiә	查究|问明
inquiry	3	3367	n.	质询	书签	车厢				in'kwaiәri	探索|查询|询盘|询问|调查
insane	2	6471	adj.	患精神病的	带磁性的	不均匀的				in'sein	极愚蠢的|神经错乱的
insanity	2	9821	n.	疯狂	夕阳	毛毯				in'sæniti	愚顽|精神病|精神错乱
insect	3	3405	n.	昆虫	年鉴	鞋跟				'insekt	卑鄙的人
insert	3	4301	n.	插入物	马蹄铁	调色板				in'sә:t	把射入|插入|添写|附着
inside	3	964	n.	内部	车灯	皮革				'in'said	内幕|内脏|内部的|在…之内|在里面|户内的|秘密的
insidious	2	12333	adj.	隐伏的	脆弱的	斜向的				in'sidiәs	狡猾的|阴险的|隐袭的
insignificant	3	8884	adj.	无关紧要的	带磁性的	折叠式的				.insig'nifikәnt	无意义的|琐碎的
insist	3	1359	v.	坚持	减速	分装				in'sist	坚决主张|强调
insistent	2	11246	adj.	坚持的	平滑的	刺耳的				in'sistәnt	迫切的
inspection	3	3588	n.	检验	座垫	问号				in'spekʃәn	望诊|检查|监督|视察
inspector	2	3550	n.	检查员	温度计	截面图				in'spektә	巡视员
inspiration	2	4058	n.	灵感	草稿	食堂				.inspә'reiʃәn	吸|吸气|妙计|鼓舞人心的人或物
inspire	3	2299	v.	使感动	打瞌睡	做记录				in'spaiә	产生|使生灵感|启示|吸入|激发|赋予灵感|鼓舞
instability	2	6926	n.	不安定	调色板	指南针				.instә'biliti	不稳定|不稳定性
installation	3	4436	n.	安装	铅笔	索道				.instә'leiʃәn	就职|结构|装置|设立
installment	2	10234	n.	就职	餐桌	螺帽				in'stɒ:lmәnt	分期付款|装设
instance	3	2957	n.	建议	灯泡	帆布				'instәns	举例说明|例子|场合|引以为例|情况
instant	3	4453	n.	立即	毛毯	工资				'instәnt	即时的|瞬间|立即的|紧急的
instantaneous	2	14192	adj.	即时的	破旧的	浑浊的				.instәn'teinjәs	猝发的|瞬时的|瞬间的
instantly	3	4170	adv.	立即地	横向地	仓促地				'instәntli	即刻地
instinct	3	4239	n.	本能	河床	书架				'instiŋkt	充满着的|直觉
instinctively	2	9224	adv.	本能地	快速地	分别地					直觉地
institute	3	7980	n.	学会	玫瑰	鼓槌				'institju:t	任命|创立|制定|协会|学院|开始
institution	3	987	n.	机构	浓雾	电源				.insti'tju:ʃәn	制度|惯例|机关|设施
instruct	3	4243	v.	教	染红	打印				in'strʌkt	命令|托办|指导|指示|教育|通知
instruction	3	1563	n.	指令	问号	皮革				in'strʌkʃәn	命令|教导
instructor	2	3211	n.	教员	餐桌	鼓槌				in'strʌktә	指导者|讲师
instrument	3	1611	n.	工具	树叶	电源				'instrumәnt	仪器|手段
instrumental	2	5653	adj.	仪器的	直线的	遮光的				.instru'mentәl	可作为手段的|器具的|器械的
insufficient	3	7113	adj.	不够的	轻柔的	沉重的				.insә'fiʃәnt	不充分的|不充足的|不能胜任的|不足的
insulate	2	10264	v.	使绝缘	做记录	打瞌睡				'insjuleit	绝缘|隔离
insulator	2	24690	n.	绝缘体	温度计	调色板				'insjuleitә	从事绝缘工作的工人|绝缘器|绝缘子|隔离剂
insult	3	6568	n.	侮辱	草原	鼓槌				'insʌlt	损害|攻击|无礼
insurance	3	1197	n.	保险	车灯	温度				in'ʃurәns	保险业|保险费
insure	3	6180	v.	保险	分装	染红				in'ʃuә	投保|确保
intact	2	4626	adj.	原封不动的	折叠式的	可溶解的				in'tækt	完整的|尚未被人碰过的|无伤的
intake	2	6025	n.	入口	车灯	鼓槌				'inteik	吸入|吸入量|摄取量
integral	2	5882	n.	整体	帆布	餐桌				'intigrәl	固有的|整体的|整数|整数的|积分|积分的
integrity	2	3464	n.	正直	绿茶	食堂				in'tegriti	完整|完整性|廉正
intellect	2	8849	n.	智力	年鉴	书签				'intәlekt	出众的才华|才智|知识分子
intellectual	3	2857	n.	有知识者	冷却装置	售票窗口				.intә'lektʃuәl	凭理智做事者|智力的|用脑力的|知识分子|聪明的
intellectually	2	8883	adv.	智力上	意外地	仓促地					理智地|知性上
intelligence	3	1417	n.	智力	车票	温度				in'telidʒәns	信息|情报
intelligent	3	3709	adj.	聪明的	防水的	结实的				in'telidʒәnt	了解的|智能的
intelligible	2	17337	adj.	可理解的	可溶解的	带磁性的				in'telidʒәbl	易理解的|纯概念性的
intend	3	1536	v.	计划	校准	褪色				in'tend	想要|意思是|意旨|打算
intensify	2	5921	v.	加强	遮挡	擦亮				in'tensifai	强化
intensity	3	3300	n.	强烈	样本	玫瑰				in'tensәti	亮度|强度|紧张
intensive	3	4973	adj.	加强的	破旧的	弯曲的				in'tensiv	内涵的|加强器|集中的
intent	2	3961	n.	意图	小船	水闸				in'tent	专心的|决心的|含义|故意|热心的
intention	3	2517	n.	意图	车厢	沙漏				in'tenʃәn	含义|愈合|意向|目的
intentional	3	8744	adj.	故意的	斜向的	结实的				in'tenʃәnәl	与目的有关的|有意的
interact	2	4341	v.	互相影响	涂抹颜料	通风散热				.intәr'ækt	交互作用|幕间休息|幕间剧
interaction	3	2075	n.	交互作用	冷却装置	售票窗口				.intәr'ækʃәn	交感
interconnect	2	19393	v.	使互相连接	通风散热	剪断绳索				.intәkә'nekt
intercourse	2	7736	n.	交往	青苔	岩浆				'intәkɒ:s	交流|交际|往来
interest	3	416	n.	兴趣	月票	温度	an interest in music			'intrist	与…有关系|使感兴趣|利息|利益|势力|嗜好|爱好|趣味
interface	2	6182	n.	分界面	收音机	温度计				'intәfeis	接口|接触面|界面
interfere	3	4424	v.	妨碍	加热	凝结				.intә'fiә	冲突|干扰|干涉|抵触|碰腿|阻碍
interference	3	6409	n.	冲突	索道	窗框				.intә'fiәrәns	干扰|干涉
interim	2	6845	adj.	暂时的	静止的	加厚的				'intәrim	临时的|过渡时期|间歇的
interior	3	3476	n.	内部	草稿	月票				in'tiәriә	内地的|内政|内政的|内部的|心灵的
intermediate	3	6876	n.	中间物	调色板	截面图				.intә'mi:diәt	中级|中级的|中间的|调停者|起媒介作用
intermittent	2	12236	adj.	间歇的	潮湿的	积雪的				.intә'mitәnt	断断续续的|间断的
intern	1	8079	n.	实习生	收音机	温度计				in'tә:n	作实习医师|扣留|拘留|被拘留者
internal	3	1728	adj.	内部的	微凉的	昂贵的				in'tә:nәl	内在的|内的|国内的
international	3	500	adj.	国际的	发亮的	密封的				.intә'næʃәnәl	国别设定
internet	1	1467	n.	互联网	调色板	小提琴				'intәnet	互连网络|因特网|国际互连网|广域网|网际网络
interpretation	3	2380	n.	解释	浓雾	车灯				in.tә:pri'teiʃәn	插值|插值法|演出|翻译
interpreter	3	5628	n.	直译程序	移动硬盘	冷却装置				in'tә:pritә	口译者|注释器|解释者
interrupt	3	3407	v.	中断	缩短	扎紧				.intә'rʌpt	妨碍|打断|插嘴
interruption	3	8994	n.	打扰	河床	岩浆				.intә'rʌpʃәn	中断|中止|间断|阻断|障碍物
intersection	2	5760	n.	交集	毛毯	浓雾				.intә'sekʃәn	与|交叉点|十字路口|逻辑乘
interval	3	4646	n.	间隔	玻璃	年鉴				'intәvәl	时间间隔|距离|间歇|间隙
intervention	2	1926	n.	插入	河床	食堂				.intә'venʃәn	介入|干预|调停
interview	3	944	n.	面试	样本	玫瑰	a job interview			'intәvju:	对…进行面谈|接见|访问|面谈
intimate	3	4217	adj.	亲密的	发亮的	透明的				'intimәt	告诉|暗示|私人的|秘密的|至交|通知
intimidate	3	6635	v.	威胁	褪色	退还				in'timideit	使恐惧|恐吓
intonation	2	18321	n.	朗诵	灯泡	月票				.intәu'neiʃәn	唱|声调|语调
intricacy	2	14675	n.	纷乱	索道	皮革				'intrikәsi	复杂|错综
intricate	2	7255	adj.	复杂的	酸甜的	昂贵的				'intrikit	缠结的|错综的|难懂的
intrigue	2	7897	n.	阴谋	车厢	绿茶				in'tri:g	复杂的事|密谋|激起…的兴趣|用诡计取得|私通
intriguing	2	5894	adj.	吸引人的	半透明的	折叠式的				in'tri:giŋ	有趣的
intrinsic	2	7449	adj.	本质的	陡峭的	防水的				in'trinsik	内在的|内部的|原有的|真正的
introduce	3	1225	v.	介绍	搭建	收割				.intrә'dju:s	引入|引进|输入|采用
introduction	3	2904	n.	介绍	螺帽	贝壳				.intrә'dʌkʃәn	传入|初步|采用
intuition	2	8521	n.	直觉	食堂	工资				.intju:'iʃәn	直觉的知识
invade	3	4510	v.	侵入	绕行	订阅				in'veid	侵犯|侵略|侵袭|强入|拥入
invalid	2	17470	n.	病人	毛毯	课表				in'vælid	无效的|有病的|残废者
invaluable	2	10081	adj.	无价的	干燥的	遮光的				in'væljuәbl	价值无法衡量的
invariably	2	7099	adv.	不变化地	直截了当	横向地				in'vєәriәbli	始终如一地|恒定地
invasion	3	3295	n.	侵犯	课表	台灯				in'veiʒәn	侵入|侵害|侵袭|发病
invent	3	3398	v.	发明	抛掷	传染				in'vent	创作|虚构
invention	3	4773	n.	发明	车厢	月票				in'venʃәn	创作能力|虚构的故事
inventor	3	8188	n.	发明家	洗衣机	收音机				in'ventә	创造者|发明人
inventory	2	3967	n.	详细目录	移动硬盘	售票窗口				'invәntәri	列入详细目录|存货清单|清点存货
inverse	1	16580	adj.	倒转的	无效的	光滑的				in'vә:s	反向|反白|反色|反面|相反的
inversely	2	19930	adv.	相反地	横向地	偶然地					反对|反的
invert	2	15967	adj.	转化的	透明的	密封的				in'vә:t	使反转|使转化|使颠倒|倒置|反转|颠倒的事物
invest	3	2001	v.	投资	折返	翻译				in'vest	利用|授予|笼罩|花费
investigate	3	1802	v.	调查	猜测	打印				in'vestigeit	审查
investigation	3	1175	n.	调查	沙漏	月票				in.vesti'geiʃәn	审查|调查研究
investment	3	1040	n.	投资	列车	皮革				in'vestmәnt	包埋料|包埋法|围模料|围模法
invisible	3	3811	adj.	看不见的	可溶解的	折叠式的				in'vizәbl	无形的|未列在公开帐目的|表面上看不见的
invitation	3	4072	n.	邀请	木椅	温度				.invi'teiʃәn	吸引|引诱|招待|请柬
invite	3	1601	v.	邀请	种植	校准				in'vait	引起|招致|请求
invoice	2	15708	n.	发票	鞋跟	贝壳				'invɒis	发货单|开发票|记清单
involve	3	656	v.	涉及	加热	褪色	involve several teams			in'vɒlv	使陷于|包含|包围|包括|潜心于|牵涉|累及
inward	3	11176	adj.	内心的	沉重的	浑浊的				'inwәd	向内的|本来的
ion	2	10273	n.	离子	鼓槌	浓雾				'aiәn
iron	3	2280	n.	铁	窗帘	浓雾				'aiәn	坚强|烙铁|烫平|熨|熨斗|用铁包|铁器|镣铐
ironically	2	4808	adv.	冷嘲地	快速地	悄悄地					令人啼笑皆非地|挖苦地|讽刺地
irony	2	4338	n.	反语	木椅	书签				'aiәrәni	具有讽刺意味的事|讽刺
irregular	3	8410	n.	不规则物	移动硬盘	售票窗口				i'regjulә	不合法的|不合规格之物|不整齐的|不规则的
irregularity	2	12549	n.	不规则	收音机	垃圾桶				i.regju'læriti	不匀度|例外|违反规则的行为
irrespective	2	14501	adj.	不顾的	陡峭的	脆弱的				.iri'spektiv	无关的|没关系的
irrigation	2	6974	n.	灌溉	绿茶	船票				.iri'geiʃәn	冲洗|冲洗法
irritate	2	8466	v.	激怒	遮挡	擦干				'iriteit	使兴奋|使发怒|使发炎|引起不快
Islam	2	3097	n.	伊斯兰教	售票窗口	跨海大桥				'izlɑ:m
island	3	1512	n.	岛	车厢	窗框				'ailәnd	使成岛状|孤立|孤立地区|安全岛|岛屿
Italian	3	2637	n.	意大利人	售票窗口	跨海大桥				i'tæljәn	意大利的|意大利语|意大利语的
item	1	1031	n.	项目	小船	台阶				'aitәm	一则|条款|项
ivory	2	6654	n.	象牙	贝壳	草原				'aivәri	乳白色|乳白色的|象牙制的
jack	2	11765	n.	插座	渔网	浓雾				dʒæk	千斤顶|增加|扛举|抬起|提醒|提高|放弃|男人|雄的
jacket	3	2267	n.	夹克	电源	灯泡				'dʒækit	外套|护套|给…穿夹克|给…装护套
jail	3	2528	n.	监牢	课表	灯泡				dʒeil	下狱|拘留所|监狱|监禁
jam	3	5470	n.	果酱	餐桌	座垫				dʒæm	使堵塞|使塞满|压碎|困境|堵塞|拥塞之物|拥挤|挤进|混杂|轧住
jar	3	4262	n.	广口瓶	温度计	调色板				dʒɑ:	不一致|冲突|刺激|刺耳声|发刺耳声|震动|震惊
jaw	3	4087	n.	颚	鞋带	树叶				dʒɒ:	唠叨|教训|闲谈|颌
jazz	1	3848	n.	爵士乐	小提琴	指南针				dʒæz	使活泼|喧吵的|喧闹|奏爵士乐|游荡|演奏爵士乐|爵士乐的|跳爵士舞
jealous	3	6322	adj.	嫉妒的	发霉的	生锈的				'dʒelәs	戒备的|留心的|羡慕的
jealousy	2	8112	n.	妒忌	插座	温度				'dʒelәsi	嫉妒|猜忌|羡慕
jean	2	2705	n.	牛仔裤	截面图	温度计				dʒi:n	斜纹棉布|牛仔布
jeans	1	3421	n.	工装裤	马蹄铁	截面图				dʒi:nz	牛仔裤
jelly	2	9024	n.	果冻	车灯	温度				'dʒeli	成胶状|果冻甜食|结冻|胶状物
jeopardize	2	7976	v.	危害	着陆	擦亮				'dʒepәdaiz	使受危困|使陷危地
jerk	2	5703	v.	猛拉	旋转	削弱	jerk the rope			dʒә:k	急拉|急推|性情古怪的人|牛肉干|痉挛|肌肉抽搐
Jesus	2	1718	n.	耶稣	皮革	鞋带				'dʒi:zәs
jet	3	3144	n.	喷射流	截面图	调色板				dʒet	喷嘴|喷射|墨黑的|射出|煤玉|迸出|黑而发亮的
jewel	3	6074	n.	珠宝	帆布	玻璃				'dʒu:әl	贵重物|镶以宝石|镶珠宝的饰物|饰以珠宝
jewellery	2	34122	n.	宝石	索道	玻璃				'dʒu:әlri	受珍视的人|宝石饰物|宝贝|有价值的人|物|珠宝|贵重饰物
Jewish	3	1795	adj.	犹太人的	不均匀的	可溶解的				'dʒu:iʃ	犹太族的
jingle	2	14960	n.	叮当声	截面图	洗衣机				'dʒiŋgl	作叮当声|押韵
jog	2	8335	n.	轻推	车票	座垫				dʒɒg	慢跑|蹒跚行进|轻撞
joint	3	2218	n.	连接处	洗衣机	垃圾桶				dʒɒint	使有接头|共同的|关节|合办的|接合|联合的|贴合|连接|连接的|长节
joke	1	2246	n.	笑话	石灰	灯笼				dʒәuk	作弄|取笑|开玩笑|玩笑|笑柄
jolly	3	13154	adj.	愉快的	浑浊的	结实的				'dʒɒli	使高兴|取笑|宜人的|开玩笑|恭维|极为|非常|高兴的
journal	3	2780	n.	日记	鞋跟	车灯				'dʒә:nәl	日报|杂志|轴颈
journalist	3	2099	n.	新闻记者	移动硬盘	售票窗口				'dʒә:nәlist	从事新闻杂志业的人
joy	1	2816	n.	欢喜	沙漏	列车				dʒɒi	乐事|令人高兴|使快乐|高兴
joyful	3	11426	adj.	欢喜的	昂贵的	沉重的				'dʒɒiful	令人高兴的|高兴的
judge	3	1115	n.	法官	食堂	鞋带				dʒʌdʒ	下判断|作评价|判决|判断|审判官|审理|裁判员|裁定|鉴定|鉴定人
judgement	3	14669	n.	审判	车厢	小船				'dʒʌdʒmәnt	判决|判定|判断|审定|鉴定
jug	2	9618	n.	水壶	食堂	插座				dʒʌg	关押|放入壶中|模仿夜莺叫|模仿夜莺的叫声|炖|监牢
junction	2	13186	n.	连接	闪电	贝壳				'dʒʌŋkʃәn	交叉点|会合处|接处|接点界
jungle	3	4507	n.	丛林	青苔	沙漏				'dʒʌŋgl	弱肉强食的地方|杂乱的一堆
junior	3	2451	n.	年少者	温度计	小提琴				'dʒu:njә	下级的|后进的|地位较低者|大学三年级学生|年少的
junk	2	5130	n.	垃圾	问号	帆布				dʒʌŋk	乌七八糟的东西|清除|舢板
Jupiter	2	12719	n.	木星	课表	绿茶				'dʒu:pitә	朱庇物
jury	3	1650	n.	陪审团	温度计	洗衣机				'dʒuәri	应急的|评判委员会
justice	3	1481	n.	正义	窗框	岩浆				'dʒʌstis	公平|公正|司法|审判|正确
justification	2	5816	n.	辩护	讲义	电源				.dʒʌstifi'keiʃәn	证明正当|调整|释罪
keen	3	6508	adj.	锋利的	弯曲的	加厚的				ki:n	唱挽歌|强烈的|挽歌|敏捷的|敏锐的|渴望的|热心的|痛哭
keeper	3	7388	n.	监护人	指南针	洗衣机				'ki:pә	保持片|保管人|看守人|管理人
kernel	2	11338	n.	核心	索道	问号				'kә:nl	中心|内核|精髓
kettle	3	10726	n.	茶壶	青苔	问号				'ketl	罐|釜体釜|锅
keyboard	3	5541	n.	键盘	讲义	玫瑰				'ki:bɒ:d
kick	3	1815	n.	踢	硬币	车厢				kik	凹底|反冲|反抗|后座力
kid	1	312	n.	小孩	车灯	夕阳	a little kid			kid	哄骗|嘲弄|小山羊|小山羊皮制的|小山羊肉|欺骗
kidnap	2	6993	v.	绑架	缩短	盘起				'kidnæp	拐带|拐骗|诱拐
kidney	2	5152	n.	肾	贝壳	皮革				'kidni	个性
kill	1	425	v.	杀死	校准	敲门				kil	使终止|删除|否决|小河|抵消|杀|杀戮|消灭|破坏
kilogram	1	15873	n.	千克	河床	问号				'kilәgræm	公斤
kilometer	1	44199	n.	千米	树叶	河床				'kilәmi:tә	公里
kilowatt	2	26802	n.	千瓦	玫瑰	工资				'kilәwɒt
kin	2	7340	n.	亲戚	鞋带	河床				kin	同族|同类的|家族|性质类似的|有亲属关系的|血缘关系
kindle	2	16468	v.	点燃	分装	擦干				'kindl	使着火|发亮|引起|激动|照亮|着火
kindness	3	7682	n.	仁慈	皮革	岩浆				'kaindnis	亲切|和蔼
kinetic	2	15176	adj.	运动的	浑浊的	发霉的				kai'netik	动力学的|动力的|动的|活动的|运动引起的
king	1	2080	n.	国王	列车	样本				kiŋ	使…成为君主|君临|君主|统治
kingdom	3	4487	n.	王国	浓雾	贝壳				'kiŋdәm	界|领域
kiss	1	2302	n.	吻	浓雾	灯泡				kis	接吻
kit	2	4018	n.	装备	船票	座垫				kit	工具箱|成套工具|成套部件|成套零件
kite	3	9509	n.	风筝	浓雾	车灯				kait	使上升|使用空头支票|空头支票|筝帆|象风筝一样飞|轻快地移动|骗子|骗钱
knee	3	1488	n.	膝	玫瑰	书架				ni:	用膝盖碰|膝盖|膝行
kneel	3	4938	v.	跪下	卸货	凝结				ni:l
knight	2	27105	n.	骑士	鼓槌	卷轴				nait	授以爵位|爵士
knit	3	8436	v.	编织	传染	催促				nit	结合
knob	3	7863	n.	把手	木椅	月票				nɒb	使有球形突出物|旋钮|球形突出物|瘤|鼓起
knot	3	5079	n.	结	书签	水闸				nɒt	打结|纠缠|群|难题
knowledge	3	839	n.	知识	插座	鼓槌				'nɒlidʒ	学问|知道|认识
lab	3	2089	n.	实验室	马蹄铁	小提琴				læb	凝乳酶|研究室
label	3	2619	n.	标签	窗框	小船				'leibl	DOS外部命令|商标|标志|标注|称号|贴标签于
laboratory	3	3132	n.	实验室	洗衣机	垃圾桶				'læbrәtәri	化工厂|化验室|检验室|研究室
labour	3	16348	n.	劳动	绿茶	河床				'leibә	使厌烦|分娩|努力|劳工|工作|苦干|详细分析
lace	3	6642	n.	饰带	岩浆	木椅				leis	全穿孔|系带子|结带子|缎带|花边|鞋带|饰以花边
lack	1	1229	v.	缺乏	遮挡	校准	lack experience			læk	不足|无|短少|需要
ladder	3	4505	n.	梯	卷轴	皮革				'lædә	发迹的途径|成名|梯状物|袜子抽丝
lady	1	1517	n.	淑女	列车	台阶				'leidi	夫人|女士|贵妇
lag	3	8448	n.	落后	索道	台灯				læg	加上外套|囚犯|延迟|押往监狱|最后的|桶板|滞后|缓缓而行|落后于|蹒跚|迟延|防护套
lamb	3	5590	n.	小羊	沙漏	铅笔				læm	产羊羔|羔羊
lame	3	9982	adj.	跛足的	加厚的	轻柔的				leim	不完全的|不知内情的人|使成残废|使无用|僵痛的|变跛|金属薄板
lamentation	2	23933	n.	悲叹	船票	窗框				.læmәn'teiʃәn	哀悼
lamp	3	3936	n.	灯	卷轴	书签				læmp	照亮|逻辑模拟分析系统
landing	3	3688	n.	登陆	硬币	毛毯				'lændiŋ	上岸|码头|降落
landlady	3	17554	n.	女房东	指南针	调色板				'lændleidi	女地主
landlord	3	6724	n.	房东	岩浆	铅笔				'lændlɒ:d	业主|地主
landscape	2	1827	n.	风景	鞋跟	电源				'lændskeip	从事景观美化|山水|横向|美化…景观|风景画
lane	3	4136	n.	小路	皮革	卷轴				lein	单行道|巷|弄
lantern	3	8338	n.	灯笼	台阶	插座				'læntәn	提灯|航标灯|装上提灯
lap	3	3359	n.	膝盖	插座	玻璃				læp	一圈|下摆|使重叠|包围|围住|山坳|抱…在膝上|拍打|泼溅|舔|衣兜|轻拍|重叠|链接访问程序
largely	3	1679	adv.	大量地	偶然地	悄悄地				'lɑ:dʒli	大半地|很多地
laser	3	3896	n.	激光	浓雾	年鉴				'leizә	激光器
lately	3	4028	adv.	近来	远远	非常				'leitli	最近
latent	2	11997	adj.	潜伏性的	可溶解的	不均匀的				'leitnt	隐约指纹|隐藏的
later	3	295	adv.	稍后	斜着	早先				'leitә	以后|随后
lathe	2	21462	n.	车床	青苔	座垫				leið	用车床加工
Latin	3	2526	n.	拉丁人	调色板	洗衣机				'lætin	拉丁人的|拉丁语|拉丁语的
latitude	2	7992	n.	纬度	电源	灯笼				'lætitju:d	伟度|宽容度|范围
latter	3	2725	adj.	后者的	刺耳的	发霉的				'lætә	较后的|近来的
lattice	2	15066	n.	格子	夕阳	列车				'lætis	使成格子状|制做格子|格|格子状东西|组合格子
laughter	3	3397	n.	笑	书架	温度				'lɑ:ftә	大笑|笑声
launch	3	1743	v.	启动	订阅	缩短	launch a project			lɒ:ntʃ	下水|使下水|发动|发射|开始|投入|汽艇|起飞
laundry	3	4940	n.	洗衣店	垃圾桶	指南针				'lɒ:ndri	洗好的衣服|洗涤|洗衣作|洗衣房
lavatory	3	19680	n.	洗脸盆	温度计	指南针				'lævәtәri	厕所
law	3	287	n.	法律	青苔	温度	obey the law			lɒ:	司法界|定律|法则|法学|法律的制约|诉讼|起诉
lawn	3	2951	n.	草地	夕阳	月票				lɒ:n	上等细麻布|细筛|草坪
lawsuit	2	2660	n.	诉讼	车厢	螺帽				'lɒ:sju:t	诉讼案件
lawyer	3	816	n.	律师	船票	石灰				'lɒ:jә
lay	3	803	v.	放置	眨眼	减速				lei	下蛋|世俗的|产|位置|外行的|层|布置|平息|打赌|提出|的过去式|铺设|隐藏处
layer	3	2168	n.	层	水闸	贝壳				'leiә	产卵鸡|分层堆积|压植|放置者
layman	2	16061	n.	俗人	绿茶	肩膀				'leimәn	业外人|凡人|外行|门外汉
layoff	2	7801	n.	临时解雇	售票窗口	冷却装置				'leiɒf	操作停止|活动停止期间
layout	3	7478	n.	布局	树叶	座垫				'leiaut	版面|版面编排|规划图|陈列|页面布局
lazy	1	6238	adj.	懒惰的	弯曲的	狭窄的				'leizi	怠惰的|懒散|缓慢的
lead	1	318	v.	带领	传染	擦亮	lead the team			li:d. led	主角|加铅于|导线|导致|带头|带头的|引导|指挥|最重要的|榜样|用测深锤测深|用铅包|致使|被铅覆盖|超前量|铅|铅条|领导|领引
leader	3	463	n.	领导者	小提琴	截面图				'li:dә	前导字符|指挥|社论|领唱者|领袖
leadership	3	1304	n.	领导能力	售票窗口	冷却装置				'li:dәʃip	领导阶层
leading	3	2188	n.	领导	船票	窗框				'li:diŋ	主要的|在前的|指挥|神示|铅板|领导的
leaf	3	1559	n.	叶	铅笔	索道				li:f	在…上长叶|树叶|生叶|翻…的页|翻书页|花瓣|页
leaflet	2	13599	n.	小叶	车厢	青苔				'li:flit	传单
leak	3	5165	n.	漏洞	车灯	木椅				li:k	使渗漏|泄漏|漏|漏出|漏处
leakage	2	14382	n.	漏	工资	木椅				'li:kidʒ	泄漏|渗漏|漏出物|漏出量|漏失量|漏气|漏水|漏电
lean	3	1520	v.	倚靠	排队	填满	lean against a wall			li:n	使倾斜|依赖|倾斜|倾斜度|歉收的|瘦的|瘦肉|贫乏的
leap	3	3621	n.	跳跃	硬币	问号				li:p	使跃过|剧增|急变|突然经过|被越过之物|跃过
learned	3	10842	adj.	有学问的	可溶解的	不均匀的				'lә:nid	学术上的|的过去式和过去分词
learning	3	1455	n.	学问	小船	窗框				'lә:niŋ	学习|学识
lease	2	6035	n.	租约	岩浆	讲义				li:s	出租|租|租出|租得|租期
least	3	302	adj.	最少的	灰白的	发亮的	the least time			li:st	最小|最小的|最小限度|最少
leather	3	2943	n.	皮革	窗框	书签				'leðә	抽打|皮制品|皮制的|皮革的|覆以皮革|鞭苔|马镫的皮带
lecture	3	3526	n.	演讲	渔网	卷轴				'lektʃә	训诫|讲演|讲稿|说教|谴责
legacy	2	3189	n.	遗赠物	调色板	温度计				'legәsi	祖先传下来之物|遗产
legal	3	883	adj.	法律的	热闹的	光滑的				'li:gәl	合法的|法定权利|法定的
legend	3	3383	n.	传说	小船	青苔				'ledʒәnd	传奇文学|图例
legislation	3	2017	n.	立法	台灯	卷轴				.ledʒis'leiʃәn	法律|法规
legitimate	2	3195	adj.	合法的	遮光的	密封的				li'dʒitimәt	使合法|婚生的|正当的|立为嫡嗣|认为正当
leisure	3	6269	n.	空闲	木椅	温度				'li:ʒә	悠闲|有闲的|空闲的|闲暇
lemon	1	3179	n.	柠檬	玻璃	岩浆				'lemәn	柠檬树|柠檬色
length	3	1855	n.	长度	玫瑰	列车				leŋθ	一段|块长|字长|期间|记录长度|长
lengthen	2	11453	v.	加长	弯腰	溶解				'leŋθәn	使延长|变长
lens	3	3544	n.	透镜	书架	卷轴				lenz	晶状体|给…摄影|镜头|镜片
leopard	2	11916	n.	豹	月票	夕阳				'lepәd	美洲豹
less	1	477	adv.	较少	暂时	初次	spend less			les	小的|少的|最低成本估算与调度法|较小|较差
lessen	3	7650	v.	减少	退还	填满				'lesn	减轻|变小|缩小
lest	3	8827	conj.	以免	尽管	因而				lest	免得|唯恐
level	3	338	n.	水平	列车	台阶	a high level			'levl	使同等|变平|同高的|夷平|对准|平地|平坦的|弄平|拉平|水准|水平的|瞄准|级别|齐平的
lever	3	7487	n.	杠杆	船票	插座				'levә	似杠杆之工具|使用杠杆|撬开
leverage	1	6493	n.	杠杆作用	售票窗口	移动硬盘				'levәridʒ	杠杆效率|杠杆率|杠杆装置
liability	2	4121	n.	责任	月票	插座				laiә'biliti	义务|债务|倾向|负债
liable	3	8305	adj.	有义务的	可溶解的	半透明的				'laiәbl	可受处理的|应受罚的|应负责的|有…倾向的|有责任的
liar	3	6677	n.	说谎者	洗衣机	马蹄铁				'laiә
liberal	3	1993	n.	自由主义者	移动硬盘	售票窗口				'libәrәl	不拘泥的|宽大的|慷慨的|自由主义的
liberate	3	7492	v.	解放	敲门	传染				'libәreit	使自由|放出|释出|释放
liberation	3	6230	n.	释放	玫瑰	树叶				.libә'reiʃәn	发出|放出|解放
liberty	3	3835	n.	自由	讲义	草稿				'libәli	冒失|特权|自由区域|自由权|许可
librarian	3	7502	n.	图书馆员	售票窗口	跨海大桥				lai'brєәriәn	图书管理员|程序库生成程序|程序库管理程序
license	3	2872	n.	许可证	马蹄铁	垃圾桶	a driving license	licence		'laisns	执照|特许|认可|许可
lick	3	5936	n.	舔	插座	车厢				lik	卷过|少许|打|轻轻拍打|鞭打
lid	3	4658	n.	盖子	肩膀	座垫				lid	眼睑|给…盖盖子|限制
lieutenant	3	6051	n.	中尉	渔网	问号				lef'tenәnt	副官|助理人员
lifetime	3	2767	n.	一生	夕阳	青苔				'laiftaim	一生的|终生|终生的
lift	1	1343	v.	举起	延误	拆开	lift a box			lift	剽窃|升起|升高|帮助|提高|昂扬|消散|清偿|电梯|空运|耸立|鼓舞
lighten	3	8581	v.	照亮	伸展	缩短				'laitn	使轻松|减轻|发亮|变轻|打闪|点亮|闪出
lighter	2	8206	n.	点火者	截面图	小提琴				'laitә	以驳船搬运|打火机|点灯工人|驳船
lightly	3	3396	adv.	轻轻地	横向地	仓促地				'laitli	不费力地|少许
lightning	3	4562	n.	闪电	年鉴	螺帽				'laitniŋ	闪电的
likelihood	3	4596	n.	可能	玻璃	木椅				'laiklihud	可能性
likely	3	624	adj.	有可能的	折叠式的	带磁性的				'laikli	前途有望的|可能|合适的|或许
likeness	2	10244	n.	相象	车厢	绿茶				'laiknis	样子|相似物
likewise	3	4530	adv.	同样地	仓促地	快速地				'laikwaiz	也
lily	2	7313	n.	百合	列车	皮革				'lili	洁白的|百合花|纯洁的|纯白色的
limb	3	3643	n.	四肢	水闸	肩膀				lim	切断…之手足|枝干|翼|边缘
lime	3	5429	n.	石灰	车灯	座垫				laim	以石灰处理|撒石灰|粘鸟胶|粘鸟胶于|酸橙
limestone	2	9196	n.	石灰石	调色板	垃圾桶				'laimstәun	石灰岩
limit	3	1348	n.	界限	鞋跟	鼓槌				'limit	极限|边界|限制|限定|限度
limitation	3	3019	n.	限制	硬币	月票				.limi'teiʃәn	缺陷|限度|限界|限额
limited	3	1982	adj.	有限制的	带磁性的	半透明的				'limitid	有限的|有限责任的|特别快车
limp	2	9496	n.	跛行	温度	玻璃				limp	无力的|柔软的|软弱的
line	3	276	n.	线路	岩浆	石灰	a subway line			lain	作业线|使有线条|使起皱纹|划线于|列|加衬里|外形|家系|战线|排|排成一行|排队|电线|界线|线|绳|航线|路线|顺…排列
linear	2	5802	adj.	线的	耐热	透明				'liniә	直线的|线性|线状的
linen	3	6009	n.	亚麻布	截面图	调色板				'linin	亚麻制品|亚麻布制的|亚麻的|亚麻线
liner	3	7501	n.	班机	插座	绿茶				'lainә	划线者|垫带|套管|定期船|衬垫|衬里
linger	2	5721	v.	逗留	传染	拆开				'liŋgә	徘徊|消磨
linguistic	2	6695	adj.	语言的	含盐的	防水的				liŋ'^wistik	语言学的
lining	2	9435	n.	衬里	绿茶	青苔				'lainiŋ	内层|衬垫|衬套|衬层
link	3	1730	n.	连接	沙漏	玻璃	a network link			liŋk	挽住|火把|环|联合|连接起来|连结|连结物|链接|链路
lion	3	4305	n.	狮子	书签	铅笔				'laiәn	国际狮子会会员|狮子座
lip	3	1582	n.	唇	温度	夕阳				lip	以嘴唇碰|口头上的|口缘|唇状构造|大型互连网信息包|轻轻说出
lipstick	2	7372	n.	口红	鞋带	水闸				'lipstik	唇膏
liquid	3	4360	n.	液体	玫瑰	车灯				'likwid	明亮的|易变的|流体|流动的|流音|液体的|透明的
liquor	3	5711	n.	酒	帆布	草原				'likә	喝酒|汁|浸水|液体|溶液
list	3	761	n.	清单	讲义	车厢	a shopping list			list	列于表上|列出|列表|名单|布条|序列|数据清单|明细表|条纹|目录|装布条|记入名单内
listener	1	4560	n.	收听者	垃圾桶	指南针				'lisnә	听众
liter	3	11406	n.	公升	窗帘	讲义				'li:tә	升
literacy	2	5159	n.	读写能力	跨海大桥	冷却装置				'litәrәsi	精通文学|识字
literal	2	7706	adj.	逐字的	破旧的	矮小的				'litәrәl	印刷错误|句节|字母的|字面上的|字面量|文字|文字的|直接量
literally	2	2469	adv.	逐字地	悄悄地	快速地				'litәrәli	不夸张地|按照字面上地
literary	3	2700	adj.	文学的	沉重的	油腻的				'litәrәri	从事写作的|从事文学的|文艺的|精通文学的
literature	3	1549	n.	文学	贝壳	餐桌				'litәrәtʃә	商品介绍等文学|广告|文艺|著作
litter	2	8093	n.	垃圾	窗框	讲义				'litә	乱丢|乱丢垃圾|产仔|弄乱|担架|杂乱|轿|铺草
lively	3	5775	adj.	活泼的	热闹的	沉重的				'laivli	生动的|鲜明的
liver	3	4667	n.	肝脏	台灯	青苔				'livә	居民|生活者|肝
livestock	1	6173	n.	家畜	玻璃	硬币				'laivstɒk	牲畜
living	3	1329	n.	生活	树叶	皮革				'liviŋ	活的|现存的|生存|生计|逼真的
living-room	1		n.	起居室	小提琴	调色板
load	3	2901	n.	负荷	毛毯	座垫				lәud	上客|使担负|加载|工作量|担子|装入程序|装填|装料|装货|装载|装载量|负载|重担
loaf	3	6892	n.	一条面包	跨海大桥	售票窗口				lәuf	块|游手好闲|游荡|虚度光阴
loan	3	1699	n.	贷款	卷轴	硬币				lәun	供应货款|借|借出|借给
lobby	2	3736	n.	大厅	索道	浓雾				'lɒbi	休息室|游说|游说议员|游说议员者
locality	2	11068	n.	地方	玫瑰	车厢				lәu'kæliti	位置|地区|场所|所在
locate	3	1682	v.	找到	眨眼	催促	locate the station			'lәukeit	位于|定居|找出|设于
location	3	1433	n.	位置	样本	温度				lәu'keiʃәn	场所|特定区域
lock	1	2221	n.	锁	窗帘	年鉴				lɒk	一缕头发|刹住|刹车|啮合|拘禁|拴住|水闸|过闸|锁上|锁住|隐藏
locomotive	3	11729	n.	火车头	调色板	马蹄铁				.lәukә'mәutiv	机车|火车头的|移动的|运转的
locust	2	15256	n.	蝗虫	小船	玫瑰				'lәukәst	蚱蜢|蝉
lodge	3	6843	n.	小屋	插座	工资				lɒdʒ	临时住宿|倒伏|分会|存放|安顿|容纳|寄宿|把…射入|投宿|提出|支部|旅舍|门房
lodging	2	12958	n.	寄宿处	小提琴	收音机				'lɒdʒiŋ	住所|寄宿|提起
lofty	2	9596	adj.	高的	耐磨	透明				'lɒfti	傲慢的|崇高的|玄虚的|高级的
log	3	3423	n.	记录	温度	书架				lɒg	伐木|切|圆木|日志|航行|计程仪
logic	3	3469	n.	逻辑	座垫	餐桌				'lɒdʒik	推理|推理的方法|逻辑学|逻辑性
logical	3	4569	adj.	合乎逻辑的	折叠式的	不均匀的				'lɒdʒikәl	合理的|符合逻辑的|逻辑的
logistics	2	9920	n.	后勤学	收音机	垃圾桶				lәu'dʒistiks	后勤
lonely	3	4002	adj.	孤单的	结实的	浑浊的				'lәunli	孤寂的|荒凉的
longevity	2	8871	n.	长命	电源	玻璃				lɒn'dʒeviti	寿命|长寿
longing	2	8143	n.	渴望	硬币	工资				'lɒŋiŋ	憧憬|渴望的|热望|热望的
longitude	2	16823	n.	经度	车灯	木椅				'lɒndʒitju:d	经线
loop	3	4250	n.	环	电源	玫瑰				lu:p	以圈结|以环连结|使成环|圈|弯曲部分|循环|打环|翻筋斗
loose	3	2851	n.	发射	讲义	螺帽				lu:s	不牢固的|不精确的|变松|宽松的|宽的|开火|开船|放任|放枪|放纵|散漫的|松散地|松的|自由的|释放
loosely	2	6916	adv.	松弛地	快速地	悄悄地				'lu:sli	不紧|宽松地
loosen	3	6023	v.	放松	退还	缝补				lu:sn	变松|松开|松弛|解除
lord	3	31607	n.	统治者	收音机	马蹄铁				lɒ:d	上帝|作威作福|使成贵族|称王|阁下
lorry	3	24926	n.	卡车	座垫	木椅				'lɒri	货车|载重汽车
lose	3	283	v.	弄丢	凝结	褪色	lose a passport			lu:z	丢失|使失去|使沉溺于|使迷路|受损失|失败|损失|浪费|输去|迷失|遗失|错过
loss	3	788	n.	损失	夕阳	树叶				lɒs	伤亡|失败|损耗|输|遗失|错过
loud	1	3094	adj.	大声的	生锈的	直线的				laud	不断的|喧吵的|大声地|高声地
loudspeaker	3	12875	n.	扩音器	收音机	小提琴				'laud'spi:kә	喇叭|扬声器
lounge	2	5990	n.	闲逛	硬币	渔网				laundʒ	休闲室|躺|长沙发|闲混
lover	1	2781	n.	爱人	玻璃	车厢				'lʌvә	爱好者
lower	1	2052	adj.	低的	耐磨	干燥				'lәuә	下层的|下级的|减弱|放下|贬低|跌落|降下|降低
loyal	3	4770	adj.	忠诚的	密封的	刺耳的				'lɒiәl	忠实的|忠贞的
loyalty	3	4077	n.	忠贞	小船	螺帽				'lɒiәlti	忠实|忠心|忠诚
lubricate	3	19873	v.	使润滑	打瞌睡	做记录				'lu:brikeit	涂油|润滑
luck	1	2384	n.	运气	肩膀	鞋带				lʌk	侥幸|好运|幸运|靠好运成功
lucky	1	2126	adj.	幸运的	含盐的	直线的				'lʌki	侥幸的|吉祥的|好运的
luggage	3	7333	n.	行李	样本	螺帽				'lʌgidʒ	皮箱
lumber	3	6984	n.	木材	闪电	工资				'lʌmbә	乱堆|喧闹地向前走|废物|砍伐木材|破旧家俱|笨拙地移动|隆隆地移动|隆隆声
luminous	2	9593	adj.	发光的	无效的	静止的				'lu:minәs	明亮的
lump	3	6139	n.	块	台阶	贝壳				lʌmp	使成块状|很多|混在一起|瘤|笨人|结块|肿块
lunar	3	6871	adj.	阴历的	破旧的	静止的				'lu:nә	微亮的|月的|银的
luncheon	2	9818	n.	午宴	鼓槌	绿茶				'lʌntʃәn	午餐会
lung	3	3247	n.	肺	索道	玻璃				lʌŋ	空地|肺脏
luxurious	2	9064	adj.	豪华的	干燥的	微凉的				lʌg'zjuәriәs	奢侈的|放纵的
luxury	3	5575	n.	奢侈	铅笔	插座				'lʌkʃәri	奢侈的|豪华|豪华的
mad	3	2572	adj.	疯狂的	破旧的	静止的				mæd	发疯的|愚蠢的|狂怒|狂欢的|生气的
madam	1	16977	n.	女士	草原	肩膀				'mædәm	夫人
magazine	3	1001	n.	杂志	浓雾	温度				.mægә'zi:n	介质装卸程序|仓库|卡片箱|弹盒|胶卷盒
magic	3	3411	n.	魔术	水闸	温度				'mædʒik	不可思议的|有魔力的|魔术的|魔法
magician	2	9416	n.	魔术家	温度计	截面图				mә'dʒiʃәn	幻术家|术士
magistrate	2	11049	n.	长官	鞋跟	书架				'mædʒistreit	司法行政官|地方法官|推事|治安法官|法官
magnet	3	6272	n.	磁铁	硬币	木椅				'mægnit	有吸引力之人|有吸引力之物|磁体
magnetic	3	4830	adj.	有磁性的	可溶解的	折叠式的				mæg'netik	催眠术的|有吸引力的|磁的
magnetism	2	17795	n.	磁性	夕阳	草原				'mægnitizm	催眠术|吸引力|磁学
magnificent	3	5493	adj.	华丽的	灰白的	干燥的				mæg'nifisnt	宏伟的|高尚的
magnify	2	9568	v.	放大	缩短	褪色				'mægnifai	夸大|扩大|有放大能力|赞美
maid	3	6044	n.	少女	样本	灯泡				meid	女仆|未婚女子
maiden	2	14342	adj.	首次的	矮小的	酸甜的	the maiden flight			'meidn	初次的|处女|处女的|少女|年轻未婚女子|无经验的|未婚的
main	3	888	adj.	主要的	透明的	密封的				mein	主群组|主要部分|体力|全力的|力量|干线|重要的
mainland	3	6208	n.	大陆	玻璃	岩浆				'meinlәnd	本土
mainly	3	2805	adv.	主要地	横向地	快速地				'meinli	大抵
maintenance	3	3067	n.	维护	问号	闪电				'meintәnәns	保持|坚持|扶养|生活费用|维修
majesty	2	12516	n.	最高权威	移动硬盘	跨海大桥				'mædʒәsti	威严|庄严|王权|雄伟
major	3	444	adj.	主要的	酸甜的	生锈的	a major issue			'meidʒә	严重的|主修|主修课|主要|主要刻度|大部分的|成年人|成年的|较多的|陆军少校
majority	3	1085	n.	多数	岩浆	皮革				mә'dʒɒriti	多数逻辑|大半
makeup	2	3366	n.	组成	书架	样本				'meikʌp	化妆品|化装|性格|虚构|补考
male	1	1530	n.	男人	台灯	水闸				meil	有力的|男性的|雄性动物|雄性的
malice	2	13560	n.	恶意	鞋跟	树叶				'mælis	怨恨|蓄意|蓄意害人|预谋
malicious	2	13112	adj.	怀恶意的	半透明的	折叠式的				mә'liʃәs	恶毒的
mall	2	3050	n.	林荫路	指南针	温度计				mɔ:l
malpractice	2	9572	n.	不当治疗	售票窗口	跨海大桥				mæl'præktis	不端行为|医疗差错|渎职|疗法失当
mammal	2	6146	n.	哺乳动物	冷却装置	移动硬盘				mæmәl
manage	3	945	v.	管理	扎紧	奔跑	manage a team			'mænidʒ	处理|控制|经营|维持|达成|运用
management	3	906	n.	管理	窗框	座垫				'mænidʒmәnt	支配|管理处|经营
managerial	2	9846	adj.	管理的	潮湿的	陡峭的				.mænә'dʒiәriәl	管理上的|经营上的
manifest	2	5931	n.	载货单	洗衣机	收音机				'mænifest	出现|旅客名单|明白的|显然的|显示|表明|表现|证明|运货单
manipulate	2	4248	v.	操纵	绕行	翻译				mә'nipjuleit	假造|利用|巧妙地处理|操作
mankind	3	7282	n.	人类	讲义	课表				mæn'kaind	男性
manly	3	14055	adj.	象男人的	带磁性的	不均匀的				'mænli	强壮的|适于男人的
manner	3	1818	n.	样子	草原	鞋带				'mænә	方式|方法|样式|礼貌|风格
manoeuvre	2	41423	n.	调遣	年鉴	青苔				mә'nu:vә	操纵|演习|用策略|策略|调动
mansion	2	4761	n.	大厦	水闸	插座				'mænʃәn	宅邸
manual	3	4937	n.	手册	餐桌	年鉴				'mænjuәl	人工的|体力的|手动的|手工的|手的|指南
manufacture	3	5134	n.	产品	毛毯	食堂				.mænju'fæktʃә	假造|制造
manufacturer	3	2251	n.	制造业者	跨海大桥	冷却装置				.mænju'fæktʃәrә	制造人|制造厂|制造商|厂商
manuscript	2	5114	n.	手稿	夕阳	岩浆				'mænjuskript	原稿|底稿|手写的
maple	2	5571	n.	枫	食堂	河床				'meipl	枫木|淡棕色
marathon	2	6448	n.	马拉松	小提琴	指南针				'mærәθәn	耐力的考验
marble	3	4819	n.	大理石	洗衣机	温度计				'mɑ:bl	冷酷无情的|大理石的|有大理石花纹的|石弹|雕刻品
margin	3	3308	n.	页边的空白	冷却装置	跨海大桥				'mɑ:dʒin	余裕|保证金|加旁注于|加边于|差数|差额|界限|边缘|页边距
marginal	2	6094	adj.	边缘的	光滑的	灰白的				'mɑ:dʒinәl	最低限度的|有旁注的|缘的
marine	3	4916	n.	舰队	问号	草稿				mә'ri:n	水兵|海产的|海底的|海景画|海的|海运的|船舶的
maritime	2	9625	adj.	海的	耐热	透明				'mæritaim	沿海的|海上的|海事的|海员的
mark	1	1683	n.	标志	书架	工资				mɑ:k	传号|作记号|做标记于|分数|刻度|戳记|打分数|斑点|标准|标记|留意|痕迹|符号|表明|记号|记录|记得分|起跑线|靶子|马克
marriage	3	1011	n.	婚姻	电源	树叶				'mæridʒ	合并|婚礼|结婚
married	3	1610	adj.	已婚的	热闹的	发亮的				'mærid	夫妇的|婚姻的|有配偶的|结了婚的
marry	1	1333	v.	与…结婚	追踪来源	剪断绳索				'mæri	娶|嫁|结婚
Mars	2	7631	n.	火星	餐桌	课表				mɑ:z	战神|铁
marsh	2	6794	n.	沼泽	木椅	温度				mɑ:ʃ	沼泽的|湿地
marshal	2	10929	n.	元帅	插座	木椅				'mɑ:ʃәl	典礼官|各就各位|引领|执法官|排列|整理|统率|陆空军高级将官
martyr	2	8377	n.	烈士	水闸	索道				'mɑ:tә	使受苦|使成为烈士|受苦者|受难者
marvel	2	7805	n.	奇异事物	售票窗口	跨海大桥				'mɑ:vl	惊异|惊异于|罕见例子
marvellous	2	31078	adj.	奇异的	狭窄的	积雪的				'mɑ:vilәs	不可思议的|奇迹般的|妙极的|惊人的|神奇的|绝妙的
marvelous	1	6935	adj.	令人惊异的	带磁性的	可溶解的				'mɑ:vәlәs	不平常的|了不起的
Marxism	2	14142	n.	马克思主义	冷却装置	跨海大桥				'mɑ:ksizm	马克思主义的|马克思的
Marxist	3	10077	n.	马克思主义者	移动硬盘	跨海大桥				'mɑ:ksist	马克思主义的
masculine	2	7215	n.	阳性	窗帘	贝壳				'mæskjulin	有丈夫气的|男性|男性的|阳性的
masculinity	2	11274	n.	男子气	指南针	洗衣机				.mæskju'liniti	刚毅|大丈夫气概|男子本性|男性
mask	3	2893	n.	面具	车灯	沙漏				mæsk	使模糊|假面具|化装|参加化装舞会|屏蔽|戴面具|掩码|掩饰|石膏面模
mass	3	1989	n.	块	硬币	鞋带				mæs	使集合|大多数|大规模的|大量|弥撒|整个的|群众|群众的|聚集|质量|集中
massacre	2	6457	n.	大屠杀	调色板	小提琴				'mæsәkә	残杀
massive	3	1996	adj.	大而重的	不均匀的	可溶解的				'mæsiv	大块的|大量的|宏伟的|宽大的|整块的
mast	2	11745	n.	桅	问号	毛毯				mɑ:st	杆|桅杆|装桅杆于
master	3	1883	n.	大师	贝壳	工资	a master of ceramics			'mɑ:stә. 'mæstә	主人|主人的|主要的|征服|控制|母机|硕士|精通
masterpiece	3	7685	n.	杰作	螺帽	窗框				'mɑ:stәpi:s	名著
mastery	2	7593	n.	征服	月票	窗帘				'mɑ:stәri	优势|掌握|控制权|精通|统治权
mat	3	5639	n.	垫	硬币	鼓槌				mæt	丛|使无光泽|使缠结|无光泽的|粗糙的|纠缠在一起|衬边|铺席于…上
mate	3	4061	n.	配偶	草原	台阶				meit	使一致|使配对|助手|对手|将死|成配偶|紧密配合|结伴
material	3	641	n.	材料	鞋跟	书签				mә'tiәriәl	布料|物质的|物资|素材|肉体的|资料|重要的
materialism	3	12791	n.	唯物主义	移动硬盘	售票窗口				mә'tiәriәlizm
maternity	2	11382	n.	母性	车灯	河床				mә'tә:niti	产妇的|妇产科医院|怀孕
mathematical	3	6512	adj.	数学的	含盐的	沉重的				.mæθә'mætikl	数学上的|精确的
mathematics	3	4257	n.	数学	车票	卷轴				.mæθә'mætiks
maths	3	38684	n.	数学	玻璃	插座				mæθs
maturation	2	15645	n.	化脓	工资	月票				.mætʃu'reiʃәn	成熟
mature	3	5133	adj.	成熟的	油腻的	刺耳的				mә'tjuә	使成熟|充分考虑的|到期|到期的|成熟
maturity	2	6413	n.	成熟	肩膀	电源				mә'tjuәriti	到期|发育期|完备|成熟期
maximum	3	3603	n.	极点	窗框	鞋带				'mæksimәn	最大值|最大极限的|最大的|最大量|最高的|极大
mayor	3	2486	n.	市长	水闸	台灯				'mєә
meadow	3	5581	n.	草地	肩膀	夕阳				'medәu	牧场
meaningful	2	3769	adj.	意味深长的	带磁性的	半透明的				'mi:niŋful
means	3	1033	n.	方法	皮革	窗帘				mi:nz	工具|意谓|手段|收入|财产
meantime	3	4813	n.	间隔时间	冷却装置	移动硬盘				'mi:ntaim	其时|其间
meanwhile	3	1847	adv.	与此同时	直截了当	意外地				'mi:nhwail	于此时|其时|其间|同时
measurable	3	11403	adj.	可测量的	不均匀的	折叠式的				'meʒәrәbl	不久的|重要的
measurement	3	3227	n.	尺寸	石灰	皮革				'meʒәdmәnt	度量|度量单位
mechanic	3	4260	n.	机械工	马蹄铁	温度计				mi'kænik	手工的|技工
mechanical	3	3729	adj.	机械的	弯曲的	平滑的				mi'kænikәl	力学的|机械性的
mechanically	3	13921	adv.	机械	常常	至今				mi'kænikәli	力学|呆板|手工操作|技工|无意识|机械学|物理|用机械
mechanics	3		n.	力学	玻璃	食堂				mi'kæniks	机械学|结构
mechanism	2	2677	n.	机械	窗帘	毛毯				'mekәnizm	历程|技巧|机构|机理|结构
medal	3	3451	n.	奖牌	螺帽	台阶				'medl	勋章|授勋予
media	3	757	n.	媒体	草稿	肩膀				'mi:diә	媒质
mediate	2	7370	adj.	居间的	褶皱的	无效的				'mi:dieit	处于中间|斡旋|调停|调解|间接的
medical	3	646	adj.	医疗的	含盐的	密封的	medical care			'medikl	体格检查|内科的|医学的|医生|药的
medieval	2	5073	adj.	中古的	刺耳的	油腻的				.medi'i:vl	中世纪的
meditate	2	12380	v.	想	催促	抛掷				'mediteit	反省|沉思|考虑|计划
Mediterranean	3	7623	n.	地中海	洗衣机	指南针				.meditә'reiniәn	地中海民族|地中海民族的|地中海的
medium	3	3241	n.	媒体	河床	沙漏				'mi:diәm	中|中间的|半生熟的|媒介|方法
melancholy	2	13596	n.	忧郁	水闸	毛毯				'melәnkɒli	使人悲伤的|忧郁的|悲哀|愁思|愁思的
melody	2	5565	n.	曲子	列车	贝壳				'melәdi	曲调|美妙音乐
melon	3	9886	n.	瓜	帆布	鞋带				'melәn	三聚二氰亚胺|甜瓜|红利|赃物
melt	3	3460	n.	熔化	书签	皮革				melt	变软|消散|溶解|熔化物
membership	2	3085	n.	会员的资格	冷却装置	售票窗口				'membәʃip	会员数目|会员资格|会籍|全体会员|成员资格
memorial	3	4564	n.	纪念物	垃圾桶	马蹄铁				mi'mɒ:riәl	记忆的|记念的|请愿书
memory	3	891	n.	记忆	皮革	河床				'memәri	内存|回忆|存储|存储器|查看内存实用程序|纪念|记忆力
menace	2	9314	n.	威胁	样本	年鉴				'menis	威吓|胁迫
mental	3	1584	adj.	心智的	直线的	积雪的				'mentl	心理的|精神病患者|精神病的|颏的
merchandise	2	7045	n.	商品	毛毯	窗框				'mә:tʃәndaiz	买卖|交易|货物
merchant	3	4126	n.	商人	卷轴	沙漏				'mә:tʃәnt	商业的|商人的|店主
merciful	2	17622	adj.	仁慈的	防水的	浑浊的				'mә:siful	慈悲的
mercury	3	6937	n.	水银	卷轴	闪电				'mә:kjuri	使者|汞|汞H
mercy	3	5244	n.	仁慈	鼓槌	温度				'mә:si	决定权|宽恕|幸运|怜悯|慈悲|权宜处置权
mere	3	2925	n.	小湖	石灰	卷轴				miә	仅仅的|只不过的|池塘
merely	3	1988	adv.	只	悄声	向前				'miәli
merge	2	5365	v.	使合并	做记录	打瞌睡				mә:dʒ	使消失|合并|吞没|渐渐消失
merit	3	4501	n.	优点	小船	肩膀				'merit	价值|值得|功绩|功过|应受|真相
merry	3	7420	adj.	快乐的	浑浊的	静止的				'meri	嬉戏作乐的|愉快的
mesh	2	7709	n.	网孔	窗框	座垫				meʃ	以网捕捉|使缠住|啮合|圈套|相啮合|网丝|网状物|网眼|落网|陷阱
mess	3	3381	n.	食堂	样本	问号				mes	一份食品|乱七八糟|伙食|使就餐|使紊乱|困境|妨碍|将…弄糟|搞乱|混乱|用膳|陷入困境
message	3	807	n.	消息	草原	书签				'mesidʒ	信息|广告词|报信|报告|报文|教训|讯息|通报|通知|通讯|预言
messenger	3	6537	n.	报信者	温度计	截面图				'mesindʒә	使者|送信者|通信员
metabolic	2	10967	adj.	变化的	平滑的	加厚的				.metә'bɒlik	代谢的|变形的|新陈代谢的
metal	3	1574	n.	金属	铅笔	草稿				'metәl	以金属覆盖|合金|本质|质料|金属制品|金属制的
metallic	2	8513	adj.	金属的	狭窄的	生锈的				mi'tælik	产生金属的|含金属的
metallurgy	2	27077	n.	冶金学	小提琴	温度计				'metәlә:dʒi	冶金|冶金术
meteorite	2	12025	n.	陨星	温度	讲义				'mi:tiәrait	陨石|陨铁
method	3	998	n.	方法	书签	车厢				'meθәd	办法|条理|法|秩序
metre	3	2099	n.	公尺	列车	岩浆				'mi:tә	格律|米|韵律
metric	3	10163	adj.	公尺的	积雪的	微凉的				'metrik	公制的|测量的|米制的|计量的
metropolitan	2	4293	n.	大都市居民	跨海大桥	冷却装置				.metrә'pɒlitn	大都市的|宗主国的|宗主国的公民|都主教|都主教区的
microcomputer	3	22510	n.	微电脑	马蹄铁	垃圾桶				.maikrәu'kɒmpjutә	微型计算机|微机|微计算机
microphone	3	5577	n.	扩音器	温度计	洗衣机				'maikrәfәun	传声器|麦克风
microprocessor	2	12718	n.	微处理器	冷却装置	移动硬盘				.maikrәu'prәusesә	微处理机
microscope	3	8309	n.	显微镜	收音机	调色板				'maikrәuskәup
microscopic	2	9581	adj.	显微镜的	可溶解的	折叠式的				maikrә'skɔpik	微观的|极微小的|用显微镜可见的|细微的
microwave	2	5846	n.	微波	鞋带	温度				'maikrәuweiv
midday	3	9129	n.	正午	食堂	车厢				'middei	中午|正午的
midnight	3	3461	n.	午夜	列车	小船				'midnait	午夜的|半夜|半夜的|子夜
midst	3	4342	n.	中间	肩膀	车票				midst	在…中间
might	1	175	aux.	可能	想要	曾经	it might rain			mait	也许|力量|权力
mighty	2	5943	n.	有势力的人	移动硬盘	跨海大桥				'maiti	强大的|很|有力的|有势力的|极
migrant	2	5190	n.	候鸟	台阶	车厢				'maigrәnt	移居者
migrate	2	6504	v.	移动	猜测	订阅				'maigreit	移往|迁移程序|随季节而移居
mild	3	3819	adj.	温和的	刺耳的	加厚的				maild	淡味的|温柔的|缓和的|软性的|轻微的|轻的|适度的
mile	3	772	n.	英里	座垫	夕阳				mail	哩|很大距离
militant	2	7179	adj.	好战的	浑浊的	狭窄的				'militәnt
military	3	474	adj.	军事的	斜向的	透明的	military spending			'militәri	军人的|军队|适于战争的
milky	2	7173	adj.	乳状的	静止的	昂贵的				'milki	乳白色的|柔和的
mill	3	4439	n.	压榨机	垃圾桶	小提琴				mil	乱转|使乱转|制造厂|搅拌|碾磨|磨坊|磨细|被碾磨
millimetre	3	9848	n.	毫米	年鉴	鞋带				'milimi:tә	公厘
millionaire	2	6769	n.	百万富翁	移动硬盘	跨海大桥				.miljә'nєә	大富豪|大资本家|巨富
miner	3	5693	n.	矿工	书架	渔网				'mainә	坑道工兵|开矿机
mingle	2	8350	v.	混合	延误	校准				'miŋgl
miniature	2	6061	n.	缩图	草稿	青苔				'miniәtʃә	小画像|小规模的|纤小的
minimal	2	4313	adj.	最小的	酸甜的	脆弱的				'miniml	最低的|最小限度的|极微的
minimum	3	3633	adj.	最小的	灰白的	遮光的				'minimәm	最低的|最小值
minister	3	1910	n.	部长	草稿	鼓槌				'ministә	主持宗教仪式|公使|救助|服侍|牧师
ministry	3	4242	n.	部	河床	沙漏				'ministri	内阁|服务
minor	3	2610	n.	未成年人	冷却装置	跨海大桥				'mainә	二流的|副修|副修科目|未成年的|次要|较小的
minority	3	1633	n.	少数	台阶	车票				mai'nɒriti	少数民族|少数的|属于少数派的|未成年
mint	2	8674	n.	薄荷	温度	河床				mint	制造|巨额|造币厂|铸币|铸造
minus	3	8628	n.	负号	温度	皮革				'mainәs	不足|减|减的|缺|负差|负的|阴性的
miracle	3	3279	n.	奇迹	玫瑰	船票				'mirәkl	奇事
mirror	3	1853	n.	镜子	窗帘	木椅				'mirә	典范|写真|反映|映出
mischief	2	11810	n.	损害	铅笔	毛毯				'mistʃif	伤害|危害|恶作剧|淘气|灾祸
miser	2	27117	n.	守财奴	洗衣机	截面图				'maizә	吝啬鬼|锥钻头
miserable	3	5769	adj.	悲惨的	蓬松的	遮光的				'mizәrәbl	卑鄙的|痛苦的
misery	2	6088	n.	痛苦	闪电	螺帽				'mizәri	不幸|悲惨|穷困
misfortune	2	10322	n.	不幸	台灯	青苔				mis'fɒ:tʃәn	不幸事故|坏运气|灾祸
mislead	3	8670	v.	误导	退还	敲门				mis'li:d
missile	3	2367	n.	发射物	收音机	指南针				'misail	可发射的|导弹|火箭|飞弹
missing	3	3499	adj.	不见的	含盐的	油腻的				'misiŋ	失踪的|缺少的|行踪不明的|遗失的
mission	3	1095	n.	任务	帆布	木椅				'miʃәn	代表团|传教团|使命|向…传教|派遣
missionary	2	4911	n.	传教士	调色板	洗衣机				'miʃәnәri	传教士的|传教的|工作人员|负有任务者
mist	3	5967	n.	雾	座垫	鞋带				mist	下雾|使模糊|使蒙上雾|变模糊|朦胧不清|迷蒙
Mister	3	14999	n.	先生	石灰	河床				'mistә
mistress	3	7187	n.	主妇	鞋跟	台灯				'mistris	女主人|情妇
misunderstand	3	8287	v.	误解	拆开	旋转				.misʌndә'stænd	误会
mitten	2	16533	n.	连指手套	移动硬盘	冷却装置				'mitn	拳击手套
mix	1	1759	n.	混合物	截面图	小提琴				miks	交往|使混合|使结合|参与|弄混|混乱|混淆|相混合|糊涂
mixer	2	8987	n.	混合者	洗衣机	小提琴				'miksә	与人相处的人|交际家|搅拌器|搅拌机|混合器|混频器|音装置
mixture	3	2413	n.	混合	电源	河床				'mikstʃә	混合物|混淆
moan	3	7649	n.	呻吟	铅笔	灯泡				mәun	呻吟着说|悲叹|抱怨
mob	2	5707	n.	暴民	螺帽	小船				mɒb	围攻|大举包围|暴徒|民众|聚众生事|蜂拥进入
mobile	3	4686	adj.	移动的	油腻的	结实的				'mәubil	易变的|机动的|活动物体
mobility	2	5701	n.	可动性	马蹄铁	温度计				mәu'biliti	机动性|流动性|迁移率
mobilize	2	6235	v.	动员	奔跑	猜测				'mәubilaiz	使流通|调动
mock	2	7541	n.	嘲笑	草稿	书架				mɒk	伪造的|使失望|假的|嘲弄|戏弄|挫败|模仿|模拟的|欺骗|虚伪地
mode	3	2793	n.	模态	月票	草原				mәud	DOS外部命令|文体|方式|样式|状态|设定各种设备命令|调式|风尚
model	1	504	n.	模型	窗框	电源	a scale model			'mɒdәl	作模型用的|使模仿|做模型|做模特儿|塑造|模特儿|模范|模范的
moderate	3	3264	adj.	适度的	浑浊的	热闹的				'mɒdәrәt	中等的|主持会议|使缓和|减轻|变缓和|稳健的|节制|节制的
moderately	2	8132	adv.	适当地	仓促地	快速地				'mɒdәrәtli	中庸地|适度地
modest	3	3101	adj.	谦逊的	轻柔的	遮光的				'mɒdist	端庄的|羞怯的|适度的|适当的
modesty	2	11845	n.	谦逊	座垫	沙漏				'mɒdisti	羞怯|质朴
modification	2	5523	n.	修正	工资	插座				.mɒdifi'keiʃәn	修改|修饰
modify	3	3685	v.	修正	擦干	填满				'mɒdifai	修改|修饰|减轻|变更|缓和|被修改
modulate	2	16415	v.	调整	着陆	眨眼				'mɒdjuleit	使转调|控制|调制|转调
module	2	6287	n.	组件	问号	螺帽				'mɒdju:l	模块|模数
moist	3	6541	adj.	潮湿的	浑浊的	结实的				mɒist	含泪的|多雨的|感伤的|湿的
moisture	3	5447	n.	湿气	夕阳	鼓槌				'mɒistʃә	含水量|含湿量|水分|降雨
molecular	2	6323	adj.	分子的	含盐的	昂贵的				mә'lekjulә	由分子组成的
molecule	3	4785	n.	分子	帆布	书架				'mɒlikju:l	些微
momentary	2	12036	adj.	瞬间的	光滑的	脆弱的				'mәumәntәri	刹那间的
momentum	2	4335	n.	动力	河床	肩膀				mәu'mentәm	动量
monarch	2	8640	n.	帝王	贝壳	餐桌				'mɒnәk	元首|单原型|统治者
monetary	2	5077	adj.	货币的	发亮的	透明的				'mʌnitәri	金融的|金钱的
monk	2	5856	n.	修道士	小提琴	洗衣机				mʌŋk	僧侣|和尚
monkey	1	4558	n.	猴子	青苔	绿茶				'mʌŋki	嘲弄|打桩锤|淘气|猿|胡闹
monopoly	2	5686	n.	垄断	铅笔	座垫				mә'nɒpәli	专利品|专卖权|垄断独占|独占事业
monster	2	3565	n.	怪物	贝壳	树叶				'mɒnstә	巨物|恶人|畸胎
monstrous	2	10332	adj.	巨大的	发亮的	潮湿的				'mɒnstrәs	异形的|怪异的|畸形的|荒诞的
monthly	1	3520	n.	月刊	灯笼	座垫				'mʌnθli	每月一次的|每月的
monument	3	4066	n.	纪念碑	洗衣机	指南针				'mɒnjumәnt	石碑|纪念物
mood	3	2344	n.	心情	餐桌	贝壳				mu:d	基调|心境|气氛|生气
moor	2	17855	n.	荒野	书架	青苔				muә	停泊|摩尔人|旷野|系住
mop	2	12312	n.	拖把	草原	讲义				mɒp	做鬼脸|拭|擦|用拖把洗擦|维护操作协议|鬼脸
moral	3	1459	adj.	道德的	遮光的	褶皱的				'mɒrәl	品性端正的|品行|寓意|精神上的|道德
morality	2	5115	n.	道德	浓雾	水闸				mә'ræliti	品行|教训|道义
moreover	3	2282	adv.	而且	斜着	暂时				mɒ:'әuvә	此外
mortal	3	9517	n.	生物	卷轴	温度				'mɒ:tәl	不免一死的|临终的|人类|人类的
mortgage	2	3215	n.	抵押	工资	青苔				'mɒ:gidʒ	以…作担保|把…许给|抵押借款|约束性义务
Moslem	2	18804	n.	穆斯林	洗衣机	温度计				'mɒzlәm	伊斯兰教的|穆斯林的
mosque	2	5801	n.	清真寺	垃圾桶	温度计				mɒsk
mosquito	3	5667	n.	蚊子	草稿	河床				mә'ski:tәu	蚊
moss	2	8708	n.	苔藓	书签	鞋带				mɒs	使长满苔藓|泥沼
mostly	3	1324	adv.	主要地	悄悄地	分别地				'mәustli	主要|大概|大部份|大部分
motel	3	5251	n.	汽车旅馆	售票窗口	移动硬盘				mәu'tel
motion	3	1822	n.	移动	车厢	玻璃				'mәuʃәn	动作|意向|手势|打手势|提议|请求
motivate	3	3534	v.	给与动机	倒车入库	通风散热				'mәutiveit	促动|刺激|提高…的学习欲望|激励|激发
motive	3	3578	n.	动机	车票	草稿				'mәutiv	主题|基调|成为动机的|目的|运动的
motor	3	3138	n.	马达	船票	水闸				'mәutә	乘汽车|以汽车载运|原动力|发动机|发动机的|发动的|推动|汽车|汽车的|马达的|驾车
motorway	2	30553	n.	高速公路	跨海大桥	售票窗口				'mәutәwei
mould	3	24169	n.	模子	列车	食堂				mәuld	发霉|形成|松软沃土|模制品|浇铸|用泥土覆盖|霉
mount	3	2987	n.	乘骑用马	移动硬盘	跨海大桥				maunt	上演|乘马|使上马|制作…的标本|增长|安放|安装|山|框|爬上|衬纸|装上|装裱|设置
mountainous	2	12342	adj.	多山的	陡峭的	狭窄的				'mauntinәs	如山的|巨大的
mourn	3	6768	v.	哀悼	订阅	填满				mɒ:n	忧伤|服丧
mouse	3	3305	n.	老鼠	贝壳	水闸				maus	捕鼠|探出|窥探|胆小羞怯的人|鼠标
mouthful	3	13176	n.	一口	玫瑰	绿茶				'mauθful	满口
movement	3	707	n.	运动	问号	帆布				'mu:vmәnt	乐章|倾向|动作|变化|活动|移动|运转
movie	1	576	n.	电影	车票	问号				'mu:vi
mud	3	3610	n.	泥	鼓槌	硬币				mʌd	弄脏|诽谤
muddy	3	6484	adj.	泥泞的	干燥的	油腻的				'mʌdi	使污浊|使沾上泥污|模糊的|浑浊的
mug	3	6098	n.	有柄大杯	移动硬盘	冷却装置				mʌg	拼命用功|攻击|给…拍照|脸|苦读|苦读者
multiple	3	1948	adj.	多个的	褶皱的	沉重的	multiple routes			'mʌltipl	倍数|多功能的|多样的|并联|许多的
multiplication	2	16434	n.	乘法	工资	肩膀				.mʌltipli'keiʃәn	乘法运算|倍增|增加|增殖
multiply	3	6148	v.	繁殖	延误	催促				'mʌltiplai	乘|增加
multitude	2	8435	n.	多数	玫瑰	贝壳				'mʌltitju:d	群众
municipal	2	4666	adj.	市政的	密封的	脆弱的				mju:'nisipl	内政的|市的|自治区的
murder	3	1381	n.	谋杀	河床	木椅				'mә:dә	损毁|犯杀人罪|破坏
murderer	3	5423	n.	凶手	沙漏	工资				'mә:dәrә	杀人者|谋害者|谋杀犯
murmur	2	6039	n.	低语	灯笼	螺帽				'mә:mә	低声的怨言|低声而言|低声说
muscle	3	1713	n.	肌肉	玫瑰	闪电				'mʌsl	肌|臂力
muscular	2	6864	adj.	强壮的	防水的	密封的				'mʌskjulә	有力的|肌的|肌肉发达的
muse	2	8874	n.	沉思	玫瑰	草稿				mju:z	冥想|若有所思地凝望或说
museum	3	1723	n.	博物馆	垃圾桶	小提琴				mju:'ziәm
mushroom	3	4256	n.	蘑菇形物	移动硬盘	售票窗口				'mʌʃrum	暴发户|蘑菇|蘑菇形的|迅速增加|迅速生长|迅速生长的|采蘑菇
musical	3	2097	n.	音乐片	调色板	指南针				'mju:zikl	喜爱音乐的|声音美妙的|音乐的|音乐舞台剧
musician	3	2936	n.	音乐家	垃圾桶	马蹄铁				mju:'ziʃәn	乐师|作曲家
mustard	2	6095	n.	芥末	鞋带	木椅				'mʌstәd	强烈的兴趣|芥子|芥属植物|芥菜
mute	3	10937	n.	哑子	草原	台灯				mju:t	减弱…的声音|哑的|哑音字母|弱音器|排泄|无声的|沉默的
mutter	3	4837	n.	喃喃低语	移动硬盘	跨海大桥				'mʌtә	作低沉声|出怨言|喃喃自语|抱怨地说
mutton	3	22179	n.	羊肉	绿茶	卷轴				'mʌtn
mutual	3	2799	adj.	相互的	含盐的	沉重的				'mju:tʃuәl	共有的
mysterious	3	4093	adj.	神秘的	破旧的	生锈的				mis'tiәriәs	不可思议的|难解的
mystery	3	2332	n.	秘密	年鉴	课表				'mistәri	奥秘|神秘
myth	2	3076	n.	神话	灯笼	车厢				miθ	虚构的事|虚构的人
nail	3	3556	n.	钉子	鼓槌	年鉴				neil	使固定|截住|指甲|揭露|用钉钉牢
naive	2	6114	adj.	天真的	积雪的	斜向的				nɑ:'i:v	幼稚的|纯真的
naked	3	3185	adj.	裸体的	浑浊的	刺耳的				'neikid	无保护的|无装饰的|裸露的|赤贫的
namely	3	5524	adv.	即	悄然	近来				'neimli	就是|换句话说
nap	3	7438	n.	小睡	木椅	车厢				næp	使拉毛|孤注一掷|打盹度过|疏忽|稍睡|细毛|预测…为获胜马
napkin	2	7155	n.	餐巾	书架	灯笼				'næpkin	尿布|餐巾纸
narration	2	10868	n.	叙述	木椅	树叶				nә'reiʃәn	原告陈述者事实|叙述文|故事|陈诉
narrative	2	3097	n.	叙述	年鉴	窗框				'nærәtiv	叙事的|叙述的|故事|故事体的
narrow	3	2007	n.	狭窄部分	跨海大桥	移动硬盘				'nærәu	仔细的|使变狭窄|勉强的|变窄|手紧的|有限的|狭窄的|狭隘的|隘路
nasty	3	4476	adj.	污秽的	斜向的	潮湿的				'nɑ:sti	下流的|险恶的
nation	3	412	n.	国家	贝壳	列车				'neiʃәn	民族
national	3	231	adj.	全国性的	带磁性的	半透明的	a national survey			'næʃәnәl	国家的|国民的|国立的|民族的
nationality	3	7751	n.	国籍	河床	卷轴				.næʃә'nælәti	国家|国民|民族|民族性
native	3	1403	n.	本地人	小提琴	截面图				'neitiv	与生俱来的|土产|当地人|本国的|自然的
natural	3	715	adj.	自然的	静止的	弯曲的	natural light			'nætʃәrәl	原始的|天然的|本能的|正常的|物质的|白痴|自然数的|自然界的
naturally	3	2795	adv.	自然地	快速地	分别地				'nætʃәrәli	以自然力|天生地
nature	3	696	n.	自然	草稿	玫瑰	the beauty of nature			'neitʃә	大自然|性格|性能|性质|本性
naughty	3	12639	adj.	顽皮的	热闹的	弯曲的				'nɒ:ti	下流的|不适当的|没规矩的
naval	3	4941	adj.	海军的	防水的	含盐的				'neivl	军舰的|有舰队的|船的
nave	2	15915	n.	中殿	水闸	灯泡				neiv	中央广场|轮毂
navigation	3	8237	n.	航行	铅笔	硬币				.nævi'geiʃәn	导航|航海|航空|航船
navy	3	5950	n.	海军	餐桌	岩浆				'neivi	海军人员|海军军力|烟蒂
nearby	3	2423	adj.	附近的	脆弱的	生锈的				'niәbai	在…附近|在附近|近旁地|近旁的
neat	3	4683	adj.	整洁的	干燥的	蓬松的				ni:t	匀称的|巧妙的|牛|简洁的
necessarily	3	1957	adv.	必然地	快速地	意外地				'nesisәrili	必要地|必须地
necessitate	2	10233	v.	迫使	绕行	缝补				ni'sesiteit	使成为必需|需要
necessity	3	3951	n.	需要	木椅	台阶				ni'sesәti	必然|必然性|必要|必要性|必需品
neck	3	1521	n.	脖子	鞋带	车票				nek	割颈|拥吻|拥抱|收缩|衣领|颈
necklace	3	6583	n.	项链	年鉴	索道				'neklis
needle	3	3804	n.	针	鞋带	渔网				'ni:dl	尖|探针|用针缝|缝纫
needless	3	9297	adj.	不需要的	带磁性的	不均匀的				'ni:dlis	不必要的
negative	3	1470	adj.	负面的	狭窄的	遮光的	a negative effect			'negәtiv	否定|否定的|否定语|底片|消极的|负值|负数|负的|阴性的
neglect	3	5063	n.	疏忽	列车	岩浆				ni'glekt	不顾|忽略|忽视|漏做
negligible	2	12050	adj.	可以忽略的	不均匀的	半透明的				'neglidʒәbl	不足取的|可不计的|可忽视的|无用的
negotiation	2	2259	n.	谈判	问号	窗框				ni.gәuʃi'eiʃәn	交涉|协商|磋商
negro	3	16070	n.	黑人	车厢	岩浆				'ni:grәu	黑人的
neighborhood	1	1134	n.	街区	青苔	插座				'neibәhud	邻近|附近
neighbour	3	1847	n.	邻居	水闸	石灰				'neibә	与…结邻|世人|邻人|邻国|邻座|邻接|邻接的|邻接的东西|邻近|邻近的
neighbourhood	3	25261	n.	邻接	鼓槌	车灯				'neibәhud	周围|四邻|地区|街坊|街道|邻域|邻居关系|邻近|附近一带
neighbouring	2	31857	adj.	邻近的	破旧的	轻柔的				'neibәriŋ	接壤的|附近的
nephew	3	6362	n.	侄子	小船	问号				'nefju:	外甥
nerve	3	3083	n.	精神	石灰	书架				nә:v	勇气|叶脉|神经|鼓起勇气
nervous	3	2393	adj.	神经紧张的	带磁性的	折叠式的				'nә:vәs	不安的|神经的|神经质的|神经过敏的
nest	3	4131	n.	巢	沙漏	课表				nest	为…设窝|休息所|使套叠|嵌套|找鸟巢|窝|筑巢|隐匿处
net	3	2884	n.	网	窗框	帆布				net	净价|净利|净的|净赚|得到|撒网|最终的|用网捕|编网|网状物|网络|网络分析程序|罗网
network	3	882	n.	网络	小船	讲义				'netwә:k	广播网|网状物
neuron	2	10575	n.	神经原	调色板	洗衣机				'njuәrɔn	神经元|神经细胞|轴索
neutron	2	10155	n.	中子	月票	台阶				'nju:trɒn
nevertheless	3	2582	adv.	然而	悄声	近来				.nevәðә'les	虽然如此
newly	3	2791	adv.	重新	相继	早先				'nju:li	最近
nickel	2	7847	n.	镍	插座	鞋跟				'nikl	五分镍币|镀镍于|镍币
nickname	2	6090	n.	绰号	年鉴	草稿				'nikneim	叫错名字|昵称|给…取绰号
niece	3	7475	n.	侄女	台灯	书架				ni:s	甥女
nightmare	2	3586	n.	梦魇	树叶	车灯				'naitmєә	可怕的事物|恶梦
nineteen	1	7818	num.	十九	第六	两百				.nain'ti:n	十九个
nitrogen	3	5881	n.	氮	岩浆	列车				'naitrәdʒәn	氮N2
noble	3	5553	n.	贵族	书架	船票				'nәubl	贵族的|辉煌的|高尚的|高贵的
nod	3	1557	v.	点头	敲门	抛掷				nɒd	打盹|晃动|点|点头表示
noisy	3	6565	adj.	嘈杂的	寒冷的	偷懒的				'nɒizi	喧闹的|噪声的
nominal	2	10783	adj.	名义上的	不均匀的	半透明的				'nɒminl	名字的|名词性词|有名无实的|稍许的
nominate	2	4958	v.	提名	减速	扭动				'nɒmineit	任命|命名|指定|推荐|提名…为候选人
nonetheless	2	3298	conj.	然而	同时	假如				,nʌnðә'les	不过|仍然|尽管|尽管如此
nonsense	3	5969	n.	无意义的事	跨海大桥	售票窗口				'nɒnsәns	荒唐|荒谬言行
norm	2	3387	n.	基准	窗帘	台阶				nɒ:m	准则|定额|平均数|标准|模范
normal	3	1217	adj.	正常的	斜向的	脆弱的				'nɒ:ml	师范的|常态|普通|标准|标准的|正常|正态的|正规的
normalization	2	16091	n.	常态化	马蹄铁	小提琴				.nɒ:mәlai'zeiʃәn	归一化|正常化|正态化|正火|正火处理|正规化
normally	3	2588	adv.	正规地	横向地	意外地				'nɒ:mәli	合规则|正常地
northeast	3	4122	n.	东北	课表	浓雾				.nɒ:θ'i:st	东北的|向东北|向东北的|来自东北|来自东北的
northern	3	1556	adj.	北部的	发霉的	密封的				'nɒ:ðәn	北方人|北方的|向北的|自北方来的
northward	2	14152	n.	北方	卷轴	车票				'nɒ:θwәd	北|向北|向北的
northwards	2	43874	adv.	向北方	仓促地	快速地				'nɔ:θwәdz
northwest	3	3403	n.	西北	温度	帆布				.nɒ:θ'west	向西北|在西北的|来自西北的|西北方|西北的
notable	2	5293	n.	著名人士	售票窗口	冷却装置				'nәutәbl	值得注意之事物|值得注意的|显著的
notation	2	10133	n.	记号	月票	灯笼				nәu'teiʃәn	注释|符号表示法|记数法
notebook	3	4427	n.	笔记本	小提琴	收音机				'nәutbuk	手册|期票簿
noted	2	10860	adj.	著名的	酸甜的	干燥的				'nәutid	扬名的|显著的
noticeable	3	8488	adj.	显而易见的	折叠式的	带磁性的				'nәutisәbl	值得注意的|显著的
notification	2	11740	n.	通知	浓雾	水闸				.nәutifi'keiʃәn	告示|通告|通知书
notify	3	6111	v.	通知	着陆	遮挡				'nәutifai	报告|通告
notorious	2	6155	adj.	声名狼藉的	带磁性的	半透明的				nәu'tɒ:riәs	众人皆知的|臭名昭著的
notwithstanding	2	10393	adv.	虽然	初次	远远				.nɒtwiθ'stændiŋ	尽管
nought	2	38124	n.	没有	食堂	船票				nɒ:t	无|零
noun	3	13780	n.	名词	渔网	工资				naun
nourish	2	10239	v.	滋养	伸展	颤动				'nә:riʃ	使健壮|怀有
nourishment	2	14745	n.	滋养品	指南针	马蹄铁				'nә:riʃmәnt	养料|营养|营养品
novel	3	1647	n.	小说	毛毯	闪电				'nɒvl	异常的|新奇的|长篇故事
novelty	2	7961	n.	新奇	车厢	沙漏				'nɒvәlti	新奇的事物|新鲜
nowadays	3	6788	n.	现在	窗帘	草稿				'nauәdeiz	当今|时下|现今|现时
nowhere	3	2924	adv.	无处	悄然	格外				'nәuhwєә	到处都无
nuclear	3	1176	adj.	核能的	刺耳的	遮光的	a nuclear power plant			'nju:kliә	中心的|原子能的|核子的|核的
nucleus	3	6944	n.	核心	小船	书签				'nju:kliәs	原子核|核子|核心程序|起点
nuisance	3	8738	n.	讨厌的东西	售票窗口	跨海大桥				'nju:sns	损害|讨厌|讨厌的人
numerical	2	10114	adj.	数字的	热闹的	干燥的				nju:'merikl	以数字表示的|擅长于计数的|数值的|用数字表示的
numerous	3	2275	adj.	很多的	昂贵的	蓬松的				'nju:mәrәs	多数的|数目众多的|甚多的
nun	2	5688	n.	修女	车厢	电源				nʌn	尼姑
nursery	3	5632	n.	托儿所	截面图	收音机				'nә:sәri	婴儿室|温床|苗圃
nurture	2	5533	n.	养育	食堂	草原				'nә:tʃә	供给营养物|培育|教养|营养物
nut	3	3188	n.	坚果	贝壳	肩膀				nʌt	NNW服务器实用程序|核心|螺帽
nutrient	2	4849	adj.	营养的	浑浊的	发亮的				'nju:triәnt	滋养物|滋养的|营养物
nutrition	2	5563	n.	营养	鞋跟	树叶				nju:'triʃәn	营养品|营养学
nylon	3	8449	n.	尼龙	车灯	书架				'nailɒn	聚酰胺纤维
oak	2	4423	n.	橡树	帆布	餐桌				әuk	橡木|橡木制的
oar	2	14498	n.	桨	岩浆	台灯				ɒ:	划动|划桨|搅棒|桨手
oath	2	6353	n.	誓约	河床	毛毯				әuθ	咒骂|宣誓|誓言
obedience	2	9926	n.	服从	小船	沙漏				ә'bi:djәns	忠实|遵从|顺从
obedient	2	14489	adj.	服从的	脆弱的	沉重的				ә'bi:djәnt	孝顺的|忠顺的|顺从的
obese	2	10333	adj.	肥胖的	灰白的	蓬松的				әu'bi:s
obey	3	5672	v.	服从	颤动	染红				ә'bei	遵从|顺从
object	3	1153	n.	物体	样本	浓雾	a moving object			'ɒbdʒekt	反对|客体|宾语|对象|抱反感|提出…来反对|目标|目的
objection	3	4737	n.	异议	水闸	台阶				әb'dʒekʃәn	不喜欢|反对|妨碍|抗议|拒绝之理由|缺点|缺陷
obligation	3	2988	n.	义务	书签	沙漏				.ɒbli'geiʃәn	债务|契约|待付款|恩惠|约束|责任
oblige	3	6685	v.	强制	种植	弯腰				ә'blaidʒ	使感激|帮忙|施恩惠|施恩惠于
obscene	2	9798	adj.	淫秽的	寒冷的	加厚的				ɒb'si:n	可憎的|污秽的|海洋的|猥亵的|讨人厌的
obscure	3	5853	adj.	模糊的	静止的	破旧的				әb'skjuә	使变暗|使变模糊|使难解|偏僻的|微贱的|无名的|昏暗的|晦涩的|隐藏|难解的
observation	3	2105	n.	观察	皮革	草原				.ɒbzә:'veiʃәn	注意|观察力|观测
observe	3	1294	v.	观察	缝补	填满	observe a change			әb'zә:v	庆祝|注意|注意到|觉察到|评论|遵守
observer	3	2456	n.	观察者	洗衣机	垃圾桶				әb'zә:vә	监场员|观察员|遵守者
obsession	2	5558	n.	困扰	浓雾	工资				әb'seʃәn	困扰人的情绪|强迫观念
obstinate	2	21852	adj.	倔强的	寒冷的	平滑的				'ɒbstinit	不让步的|顽固的
obvious	3	1689	adj.	明显的	轻柔的	斜向的				'ɒbviәs	平淡无奇的|明白的|显然的
obviously	3	1278	adv.	显而易见地	直截了当	横向地				'ɔbviәsli	明显地
occasion	3	2262	n.	场合	小船	窗框				ә'keiʒәn	引起|惹起|时机|机会|理由|诱因
occasional	3	3511	adj.	偶然的	沉重的	寒冷的				ә'keiʒәnl	临时的|特殊场合的
occasionally	3	2485	adv.	有时候	仓促地	横向地				ә'keiʒәnli	偶而
occupation	3	3334	n.	职业	草原	台阶				.ɒkju'peiʃәn	占有|占有期|占用|占领|占领军
occur	3	756	v.	发生	卸货	减速				ә'kә:	存在|被想到
occurrence	3	6221	n.	发生	温度	列车				ә'kʌrәns	事件|出现
ocean	1	1842	n.	海洋	石灰	列车				'әuʃәn	一大片|广阔|海|许多
Oceania	3	42429	n.	大洋洲	小提琴	温度计				.әuʃi'æniә
odd	3	2738	adj.	奇数的	矮小的	透明的				ɒd	光数据数字转换器|剩余的|古怪的|各种各样的|奇数|奇校验|奇特的事物|少量的|怪人|零散的
odor	2	5311	n.	气味	食堂	餐桌				'әudә	名声|意味|香味
odour	3	6254	n.	气味	小船	木椅				'әudә	名誉|味道|声誉|臭气|迹象|香气
offence	2	22003	n.	犯罪	铅笔	窗框				ә'fens	冒犯|攻击|犯法|罪过|过错|违反
offend	3	5207	v.	犯罪	延误	收割				ә'fend	冒犯|进攻|违反
offensive	2	3168	adj.	令人不快的	带磁性的	不均匀的				ә'fensiv	侮辱的|冒犯的|攻击性的|攻击的|进攻的
officer	3	671	n.	警官	玫瑰	问号	a police officer			'ɒfisә	主管|公务员|军官|官员|指挥
official	3	526	adj.	官方的	含盐的	静止的	the official website			ә'fiʃәl	公务员|公务的|官员|正式的|职员
offset	2	6179	n.	抵消	草原	书架				'ɒ:fset	偏移量|弥补|把…并列|支管|旁系|用胶印法印|胶印|装支管
offspring	2	6511	n.	子孙	温度	座垫				'ɒ:fspriŋ	产物|后代|后裔|后辈
ohm	2	29200	n.	欧姆	贝壳	温度				әum
oil	1	546	n.	油	贝壳	河床	a bottle of oil			ɒil	使融化成油状|加油于|加燃油|油画颜料|涂油于|石油|融化
okay	1	1642	adj.	好	耐磨	干燥				әj'kei	可以|同意|好吗|对|很好|批准|签认|行|认可
olive	2	6160	n.	橄榄	食堂	列车				'ɒliv	橄榄枝|橄榄树|橄榄色|橄榄色的|黄绿色的|黄褐色的
oneself	1	7598	pron.	自己	两者	各位				wʌn'self	亲自
onion	3	2567	n.	洋葱	车厢	浓雾				'ʌnjәn	因洋葱使掉泪
onto	1	926	prep.	到…上	沿着	位于上方	step onto the stage			'ɒntu:	在…之上
onward	2	12108	adj.	向前的	微凉的	无效的				'ɒnwәd	前进|前进的|向前|在先
onwards	2	23422	adv.	向前	宁愿	迟早				'ɔnwә:dz	在前面
opaque	2	9310	n.	不透明物	跨海大桥	冷却装置				әu'peik	不传导的|不传热的|不透明的|白底|阴暗的
opening	3	1940	n.	开端	草稿	玻璃				'әupәniŋ	口子|开始|开始的|揭幕|穴
opera	3	3851	n.	歌剧	窗框	索道				'ɒpәrә
operation	3	826	n.	操作	问号	餐桌	train operation			.ɒpә'reiʃәn	业务|作用|动作|手术|运算
operational	3	6134	adj.	操作的	轻柔的	遮光的				.ɒpә'reiʃәnl	业务上的|可起作用的|操作上的|运作的
operator	3	3210	n.	操作员	小提琴	调色板				'ɒpәreitә	算子|经纪人|行家|运算符
opinion	3	1124	n.	意见	夕阳	台阶				ә'pinjәn	主张|评价
opium	2	11885	n.	鸦片	样本	灯泡				'әupjәm	阿片
opponent	3	2181	n.	对手	闪电	样本				ә'pәunәnt	反对的|反对者|对面的|敌对的|敌手
opportunity	3	625	n.	机会	电源	工资				.ɒpә'tju:niti	时机
oppose	3	1945	v.	反对	染红	缩短				ә'pәuz	以…对抗|抗争
opposite	3	2222	adj.	相对的	褶皱的	含盐的				'ɒpәzit	对立面|对面|对面的|相反的
oppress	3	13013	v.	压迫	计数	跳跃				ә'pres	使烦恼|压抑
optical	3	5497	adj.	眼睛的	脆弱的	发霉的				'ɒptikl	光学上的|光学的|视觉的
optics	1	9313	n.	光学	车灯	渔网				'ɒptiks
optimal	2	7002	adj.	最佳的	直线的	陡峭的				'ɒptimәl	最优的|最理想的
optimism	2	5401	n.	乐观主义	跨海大桥	售票窗口				'ɒptimizm	乐天|乐观
optimistic	3	4141	adj.	乐观的	昂贵的	密封的				.ɒpti'mistik	乐天的|乐观主义的
optimum	2	11020	n.	最适条件	跨海大桥	售票窗口				'ɒptimәm	最优的|最佳效果|最适宜的
optional	3	5692	adj.	可选择的	折叠式的	带磁性的				'ɒpʃәnl	选购的|随意的
oral	3	3875	n.	口试	渔网	鞋跟				'ɒ:rәl	口头的|口述的|口部的
orbit	3	4178	n.	轨道	工资	电源				'ɒ:bit	常轨|盘旋|眼眶|绕…轨道而行|进入轨道
orchard	2	7259	n.	果园	灯笼	沙漏				'ɒ:tʃәd	果树林
orchestra	3	5347	n.	管弦乐队	移动硬盘	售票窗口				'ɒ:kistrә	乐队演奏处
orderly	3	7744	adj.	有秩序的	折叠式的	半透明的				'ɒ:dәli	传令兵|依次地|值班的|勤务兵|护理员|整齐的|清道夫|顺序地
ordinarily	2	9387	adv.	通常	斜着	早先				'ɒ:dinәrili	一般地|普通
ore	3	10340	n.	矿石	鼓槌	台灯				ɒ:	矿
organ	3	3394	n.	风琴	草稿	帆布				'ɒ:gәn	元件|器官|机关|机构
organic	3	3070	adj.	器官的	浑浊的	直线的				ɒ:'gænik	器质的|有机的|有生命的|根本的|组织的
organism	3	4375	n.	生物	硬币	年鉴				'ɒ:gәnizm	有机体|机体|社会组织
organization	3	595	n.	组织	绿茶	书签				.ɒ:gәnai'zeiʃәn	体制|团体|机化|机构|结构
organize	3	1643	v.	组织	订阅	点燃				'ɒ:gәnaiz	有机化|组织起来|给予生机
orient	3	6514	n.	东方	鼓槌	卷轴				'ɒ:riәnt	东方的|东方诸国|使朝东|使适应|向东|确定方向
oriental	3	8982	n.	东方人	收音机	小提琴				.ɒ:ri'entl	东方的|东方诸国的|亚洲人|亚洲的
orientation	2	3196	n.	定方位	马蹄铁	垃圾桶				.ɒ:rien'teiʃәn	向东方|方向|适应
original	3	1135	adj.	最初的	刺耳的	平滑的				ә'ridʒәnl	原作|原始的|原物|有创意的
originate	3	5287	v.	创始	擦干	削弱				ә'ridʒineit	发明|发源|发生|发自|发起|起航
ornament	3	7737	n.	装饰	问号	样本				'ɒ:nәmәnt	修饰|教堂用品|点缀品
ornamental	2	12466	n.	装饰物	垃圾桶	收音机				.ɒ:nә'mentl	装饰性的|装饰的|观赏植物|观赏用的
orphan	3	7521	n.	孤儿	灯笼	卷轴				'ɒ:fәn	使成孤儿|孤儿的|弧体|无双亲的
orthodox	2	5340	adj.	正统的	破旧的	发霉的				'ɒ:θәdɒks	传统的|惯常的
otherwise	3	1527	adv.	否则	格外	独自				'ʌðәwaiz	不同地|别的方式
ought	3	1755	aux.	应该	正在	曾经				ɒ:t	大概|责任
ounce	3	8670	n.	盎司	水闸	绿茶				auns	少量|英两|雪豹
outbreak	2	5343	n.	爆发	沙漏	渔网				'autbreik	暴动|暴发
outcome	3	1747	n.	结果	台阶	夕阳				'autkʌm	出口
outcry	2	11550	n.	尖叫	石灰	鞋带				'autkrai	倒彩|叫得比…响|喊价|喊叫|强烈抗议
outdoor	3	3614	adj.	户外的	加厚的	遮光的				'autdɒ:	屋外的|露天的
outdoors	3	7559	n.	户外	鞋跟	绿茶				'aut'dɒ:z	在户外|在野外|野外活动
outer	3	3698	adj.	外部的	轻柔的	热闹的				'autә	在外的|外侧的|外面的|远离中心的
outermost	2	21876	adj.	最外面的	带磁性的	折叠式的				'autәmәust	最远离中心的
outlaw	2	9400	n.	罪犯	草原	课表				'autlɒ:	使…失去法律保护|取缔|宣告非法|将…逐出社会|被剥夺法律保护的人
outlet	3	4624	n.	出口	帆布	月票				'autlet	发泄方法|市场
outline	3	4429	n.	大纲	工资	台阶				'autlain	分级|描画轮廓|描述要点|概要|轮廓
outlook	3	5863	n.	观点	课表	贝壳				'autluk	了望|前途|展望|景色
output	3	4085	n.	输出	木椅	鞋带				'autput	产品|产量
outrage	2	5684	n.	暴行	鼓槌	树叶				'autreidʒ	侮辱|凌辱|愤怒|虐待|触犯
outset	3	7964	n.	着手	夕阳	螺帽				'autset	开头|最初
outskirt	3		n.	近郊	硬币	食堂				'autskә:t	外围|边缘|郊外
outstanding	3	4000	adj.	杰出的	狭窄的	浑浊的				.aut'stændiŋ	未偿付|未偿付的|未决定的|未解决的|突出的
outward	3	8599	adj.	向外的	干燥的	脆弱的				'autwәd	向外|在外|外服的|表面|表面的
outwards	3	29133	adv.	向外地	悄悄地	快速地				'autwәdz
oval	3	6604	n.	椭圆形	温度计	小提琴				'әuvәl	卵形的|椭圆形的
oven	3	2920	n.	烤箱	玻璃	索道				'ʌvәn	子宫|灶|烘箱
overcoat	3	12679	n.	外套大衣	冷却装置	跨海大桥				'әuvәkәut
overcome	3	2707	v.	战胜	打印	绕行				.әuvә'kʌm	克服|得胜|胜过
overdue	1	10973	adj.	过期的	干燥的	灰白的				'әuvә'dju:	早就成熟的|未兑的|过期未付的|迟到的
overestimate	2	12942	v.	评价过高	追踪来源	涂抹颜料				.әuvәr'estimeit	估计过高|过高估价
overflow	2	9278	n.	溢值	玫瑰	车灯				.әuvә'flәu	上溢|充溢|泛滥|溢出|超值
overhang	2	16004	n.	突出部份	冷却装置	售票窗口				.әuvә'hæŋ	悬于…之上|悬垂|悬垂部份|逼近
overhead	3	5527	n.	经常开支	跨海大桥	售票窗口				'әuvәhed	从头到脚全部没入地|在头上的|在头顶上|在空中|在高处|天花板|总开销|普通用费|额外开销|高架的
overhear	2	8536	v.	无意中听到	剪断绳索	通风散热				.әuvә'hiә	偷听
overlap	2	8870	n.	重叠	草原	台阶				.әuvә'læp	与…同时发生|迭盖|部分的同时发生|重复
overload	2	14339	v.	超载	溶解	分装				.әuvә'lәud	负荷过多|超过负荷|过载
overlook	3	3139	v.	俯瞰	绕行	传染				.әuvә'luk	俯瞰到的景色|没注意到|眺望|远眺
overnight	3	4742	n.	前一天晚上	冷却装置	售票窗口				'әuvәnait	一夜的逗留|前夜的|在前一夜|整夜|昨晚一晚上|晚上的|通宵的
overseas	3	4955	adj.	海外的	干燥的	狭窄的				'әuvә'si:z	国外的|在国外|在海外
overt	2	9229	adj.	明显的	直线的	弯曲的				'әuvә:t	公开的|公然的|蓄意的
overtake	3	8889	v.	赶上	拆开	加热				.әuvә'teik	代替|压倒|突然降临于
overthrow	2	8555	n.	推翻	餐桌	列车				.әuvә'θrәu	倾覆|打倒|瓦解
overtime	3	8317	n.	超时	鞋跟	车厢				'әuvәtaim	使超过时间|加班|加班地|加班的|延长时间|超时的
overwhelm	2	4804	v.	淹没	搭建	擦亮				.әuvә'hwelm	使不知所措|倾覆|制服|压倒|受打击|打翻|覆盖
overwhelming	2	3571	adj.	压倒性的	不均匀的	半透明的				.әuvә'hwelmiŋ	无法抵抗的
owe	3	2979	v.	亏欠	撕破	绕行				әu	应给予|归功于|怀有|感恩|欠钱|负…债
owing	1	12267	adj.	未付的	轻柔的	浑浊的				'әuiŋ	亏欠的|受惠的|应付的|归因于…的|欠着的
owl	3	5953	n.	猫头鹰	马蹄铁	调色板				aul	走私
owner	3	1021	n.	拥有者	调色板	小提琴				'әunә	业主|所有人|所有者|物主
ownership	3	3585	n.	所有权	垃圾桶	截面图				'әunәʃip	所有制|物主身份
ox	3	11804	n.	牛	河床	灯笼				ɒks
oxide	2	9787	n.	氧化物	截面图	马蹄铁				'ɒksaid
oxidize	2	21890	v.	使氧化	做记录	打瞌睡				'ɒksidaiz	使生锈|氧化
oxygen	1	3839	n.	氧	讲义	闪电				'ɒksәdʒәn	氧O2
oyster	2	6305	n.	牡蛎	书架	灯笼				'ɒistә	沉默者|蚝
P.M.	1		abbr.	下午	公元	厘米					午后
pace	3	2533	n.	速度	绿茶	索道				peis	步法|步调|用步测|缓慢走|踱步|踱步于
pacific	3	26607	n.	太平洋	小提琴	收音机				pә'sifik	太平洋沿岸的|太平洋的|安静的|平息的|爱好和平的
pack	1	2273	n.	包裹	木椅	鞋跟				pæk	一伙|一副|包装|包装货物|压紧|压缩|塞满|挑选|挤|捆扎|群集|背包|被包装
package	3	1685	n.	包裹	食堂	索道				'pækidʒ	一揽子的|包|包装|包装用物|套装软件|打包|程序包|软件包
packet	3	6240	n.	小包	车厢	河床				'pækit	一批信件|信息包|分组|分组报文|大量|打包|数据分组|装进小包
pad	3	3664	n.	填补	食堂	皮革				pæd	包装配|印色盒|夸大|拆卸|步行|焊接点|衬垫|走|路
pail	3	14177	n.	桶	列车	鞋带				peil	提桶
pain	3	937	n.	痛苦	窗帘	石灰				pein	作痛|使痛苦|疼|疼痛|辛苦
painful	3	3034	adj.	痛苦的	破旧的	生锈的				'peinful	令人烦恼的|困难的|疼痛的
paint	1	1555	v.	刷漆	颤动	打印	paint a wall			peint	描绘|油漆|涂漆|点缀|画|绘|绘画|绘画作品|装饰|颜料
painter	1	3322	n.	画家	树叶	温度				'peintә	喷漆匠|油漆匠
painting	3	1056	n.	画	讲义	问号				'peintiŋ	油漆|涂漆|绘画
pal	2	5020	n.	朋友	螺帽	肩膀				pæl	交友|伙伴|同志|同谋|结伴
pale	3	2935	n.	栅栏	食堂	铅笔				peil	使变苍白|使失色|变暗|变苍白|失色|无力的|暗淡的|用栅栏围|界线|苍白的|范围
palm	3	2991	n.	手掌	列车	餐桌				pɑ:m	与…握手|棕榈|胜利|藏…于掌中
pamphlet	2	8959	n.	小册子	洗衣机	调色板				'pæmflit	活页文选
pan	3	2479	n.	平锅	石灰	绿茶				pæn	上下左右移动|拍摄全景|摇镜头|浅盘|淘洗|淘金|盆地|硬土层
panda	1	14691	n.	大熊猫	截面图	指南针				'pændә	小熊猫
pane	3	10912	n.	窗玻璃	垃圾桶	调色板				pein	嵌窗玻璃于|方格|方框|窗格
panel	3	1607	n.	小组	索道	草原	an expert panel			'pænl	专题讨论小组|仪表板|全体陪审员|嵌板|嵌镶板
panic	2	4310	n.	恐慌	车灯	索道				'pænik	使惊慌|使狂热|恐慌的|惊慌|惊慌的|没有理由的
pant	3	2690	n.	喘息	树叶	卷轴				pænt	悸动|气喘吁吁地说|渴望
panther	2	14654	n.	豹	温度	渔网				'pænθә	美洲豹|黑豹
pantry	2	10360	n.	餐具室	指南针	调色板				'pæntri	食品室
pants	3	7747	n.	裤子	铅笔	工资				pænts	女式运动短裤|短衬裤|长裤
parachute	2	9674	n.	降落伞	温度计	垃圾桶				'pærәʃu:t	跳伞
parade	3	3907	n.	游行	青苔	书架				pә'reid	列队行进|炫耀|阅兵
paradise	3	6816	n.	天堂	肩膀	夕阳				'pærәdais	乐园|伊甸园
paradox	2	6775	n.	悖论	鼓槌	帆布				'pærәdɒks	似非而是的论点|佯谬|怪人怪事|自相矛盾的话
paradoxically	2	10558	adv.	反论	至今	始终					似非而可能是|自相矛盾|荒谬
paragraph	3	5897	n.	段落	讲义	台阶				'pærәgrɑ:f	写短讯|分段落|将…分段|短评
parallel	3	5840	n.	平行	草稿	工资				'pærәlel	与…平行|与…相似|使平行|对比|平行的|并联|并行|相似的|相匹敌之物|相比
paralyse	2	9462	v.	使麻痹	打瞌睡	做记录				'pærәlais	使无力|使气馁|使瘫痪|终止
paralysis	2	9996	n.	麻痹	铅笔	鼓槌				pә'rælisis	停顿|瘫痪
paralyze	2	7146	v.	使瘫痪	做记录	打瞌睡				'pærәlaiz	使麻痹
parameter	2	5398	n.	参变数	洗衣机	小提琴				pә'ræmitә	参变量|参数|参量
parcel	3	7729	n.	包裹	样本	窗帘				'pɑ:sl	分配|局部地|打包|片|部分|部分的
parliament	3	5169	n.	国会	帆布	插座				'pɑ:lәmәnt	会议|议会|议院
parlor	1	6423	n.	客厅	船票	绿茶				'pɑ:lә	会客室|客厅的|小店
part	1	178	n.	部分	课表	浓雾	part of the plan			pɑ:t	分开|分手|分离|分配|区别|局部|局部的|断绝|断裂|有些|等分|职责|要素|角色|部位|部分地|部分的|零件
partial	3	4546	adj.	部分的	密封的	透明的				'pɑ:ʃәl	偏爱的|偏袒的|分音
partially	3	4379	adv.	部分地	悄悄地	偶然地				'pɑ:ʃәli	一部分地|不公平地
participant	2	1103	n.	参加者	垃圾桶	指南针				pɑ:'tisipәnt	参与的|参与者|参加的|有份的
particle	3	3683	n.	颗粒	温度	帆布				'pɑ:tikl	极小量|粒子|质点
particular	3	948	adj.	特定的	光滑的	密封的	a particular route			pә'tikjulә	一项|个别项目|挑剔的|特别的|独有的|详尽的|详细说明
particularly	3	781	adv.	特别	常常	立刻				pә'tikjjlәli	尤其|格外|细致地|详细地
partition	2	9717	n.	分割	小船	车票				pɑ:'tiʃәn	分区|划分|区分|瓜分|财产分割|隔墙|隔开|隔离物
partly	3	2824	adv.	部分地	意外地	快速地				'pɑ:tli	在一定程度上
partner	3	1048	n.	合伙人	指南针	温度计				'pɑ:tnә	与…合伙|伙伴|伴侣|做伙伴|当助手|组成一对|股东
passenger	3	2080	n.	乘客	温度	样本				'pæsindʒә	旅客
passion	3	2283	n.	激情	灯笼	草稿				'pæʃәn	强烈感情|热爱|耶稣受难|酷爱
passive	3	5680	adj.	消极的	刺耳的	密封的				'pæsiv	冷漠的|无源的|被动的|顺从的
paste	3	7619	n.	面团	贝壳	鞋带				peist	张贴|浆糊|狠狠地打|用拳重击|用浆糊粘|粘贴|糊状物|面食
pastime	3	11138	n.	消遣	帆布	沙漏				'pæstaim	娱乐|游戏
pasture	2	6330	n.	牧场	鞋带	灯泡				'pæstʃә	吃草|放牧|牧草|草地
pat	3	4539	n.	轻拍	窗框	河床				pæt	人为的|合适的|坚定的|恰好|恰好的|正好|毫不迟疑|熟练的|熟记地|适时
patch	3	3316	n.	片	食堂	浓雾				pætʃ	修补|傻瓜|平息|拼凑|掩饰|斑|碎片|补缀
patent	2	4405	n.	专利权	调色板	马蹄铁				'pætnt. 'peitnt	专利品|专利的|取得…的专利权|执照|新奇的|显著的|特许的|素质|许可证|请准专利
path	3	1336	n.	路径	温度	窗帘				pɑ:θ	DOS内部命令|小路|路线|轨道|途径|道路
pathetic	2	7927	adj.	悲哀的	积雪的	沉重的				pә'θetik	可怜的|差劲的|感伤的|感情的
patience	3	4177	n.	耐性	河床	书签				'peiʃәns	忍耐
patriot	2	10621	n.	爱国者	调色板	小提琴				'peitriәt	爱国主义者
patriotic	2	7633	adj.	爱国的	灰白的	光滑的				.peitri'ɒtik	有爱国心的
patrol	2	4183	n.	巡逻	车灯	浓雾				pә'trәul	侦察队|巡视|巡逻员
patron	2	4665	n.	赞助人	垃圾桶	小提琴				'peitrәn	保护人|庇护人|顾客
pattern	3	1017	n.	模式	鞋跟	渔网	a regular pattern			'pætәn	以图案装饰|仿造|典型|图案|式样|形成图案|样品|格调|模仿|模范
pause	3	2777	n.	暂停	帆布	鼓槌				pɒ:z	DOS内部命令|中止|休止符|停顿|踌躇|间歇
pave	3	7086	v.	铺设	弯腰	搭建				peiv	为…铺路|安排|铺满
pavement	3	6540	n.	路面	窗框	岩浆				'peivmәnt	人行道|铺路材料|铺面路
paw	3	8033	n.	爪	座垫	岩浆				pɒ:	以蹄扒地|向…乱抓|拼命抓|用爪子抓|笨拙地使用|费力地前进
payment	3	2106	n.	付款	青苔	玻璃				'peimәnt	偿还|惩罚|报应|支付|支付款额|支付的款项|缴纳
payoff	2	7645	n.	发工资	马蹄铁	垃圾桶				'peiɒf	产生结果的|决定因素|决定性的|分赃|报应|报酬|支付的|盈利|结果|贿赂|高潮
pea	3	5226	n.	豌豆	绿茶	河床				pi:	似豌豆的东西
peace	1	933	n.	和平	渔网	鼓槌				pi:s	不作声|和睦|和约|安宁|安静下来|治安|静寂
peaceful	3	3655	adj.	平静的	酸甜的	含盐的				'pi:sful	和平时期的|和平的|喜爱安静的|爱好和平的
peach	3	5531	n.	桃子	窗帘	餐桌				pi:tʃ	告发|告密|极好的事物|桃树|桃色|检举|美人儿
peacock	2	15411	n.	孔雀	台灯	沙漏				'pi:kɒk	好炫耀的人|炫耀|神气活现地行走
peak	3	2364	n.	山峰	石灰	温度				pi:k	使竖起|使达到最高点|到达最高点|变憔悴|尖峰|山顶|巅|帽舌|最大值的|最高的|消瘦|逐渐缩小|顶点
pear	3	6857	n.	梨子	温度	窗框				pєә	梨木|梨树
pearl	3	45772	n.	珍珠	书签	课表				pә:l	使成珠状|成珠子状|杰出者|珍贵之物|珠灰色|用珍珠做|用珍珠镶|采珍珠
peasant	3	4680	n.	农夫	船票	问号				'peznt	乡下人
pebble	3	11162	n.	小圆石	洗衣机	收音机				'pebl	小石|小鹅卵石|水晶透镜|碎石花纹
peck	2	14442	n.	配克	草稿	电源				pek	凿成|勉强吃|取数|吹毛求疵|啄|啄痕|啄食|扔|琢|许多
peculiar	3	5505	adj.	奇特的	酸甜的	防水的				pi'kju:ljә	特别的|特有财产|特权|特殊的|罕见的
peculiarity	2	16495	n.	特质	讲义	小船				pi.kju:li'æriti	怪癖|特性
pedal	2	7777	n.	踏板	台灯	绿茶				'pedl	用脚踏动|脚的|脚踏的|脚蹬子|踩踏板|骑车
pedestrian	2	7573	n.	行人	浓雾	食堂				pә'destriәn	人行的|呆板的|平淡无奇的|徒步的|步行者|通俗的
pedlar	2	23386	n.	传播者	小提琴	洗衣机				'pedlә	商贩|小贩|沿街叫卖的小贩|货郎
peel	3	3920	n.	皮	岩浆	样本				pi:l	削…皮|剥去…的壳|剥落|外壳|脱去衣服|脱皮|蜕皮
peep	3	16608	n.	一瞥	座垫	台灯				pi:p	不完全的景象|使隐约显现|偷看|出现|初现|吱吱叫|吱吱声|嘀咕抱怨声|汽车喇叭声|窥视
peer	2	2424	n.	同等的人	售票窗口	移动硬盘				piә	与…同等|凝视|匹敌|封为贵族|窥视|贵族|费力地看|隐现
penalty	2	2680	n.	处罚	讲义	闪电				'penәlti	不利结果|刑罚|妨碍|报应|罚款|罚球|罚金|违约金
pendulum	2	12582	n.	钟摆	灯泡	贝壳				'pendʒәlәm	摆|摇摆不定的事态|摇锤
penetrate	3	5392	v.	穿透	猜测	翻译				'penitreit	了解|使充溢|刺入|刺穿|打进|洞察|渗透|看穿
penetration	2	10864	n.	穿透	石灰	绿茶				.peni'treiʃәn	侵入|洞察|渗入|渗透|识穿
peninsula	3	9009	n.	半岛	浓雾	帆布				pi'ninsjulә	伊比利亚半岛|突出的地方
penny	3	4306	n.	便士	贝壳	台灯				'peni	一分|小钱|点滴
pension	3	3785	n.	养老金	垃圾桶	指南针				'penʃәn	发给退休金|年金|抚恤金|津贴|用津贴拉拢|膳宿学校|膳宿费|退休金
pepper	3	1923	n.	胡椒粉	收音机	温度计				'pepә	胡椒|花椒|辣椒
percent	3	2802	n.	百分比	温度计	调色板				pә'sent	百分数|百分率|部分
percentage	3	1787	n.	百分比	指南针	温度计				pә'sentidʒ	可能性|比率|部分
perception	2	1866	n.	知觉	插座	螺帽				pә'sepʃәn	感觉|获取|领悟力
perch	2	6081	n.	栖木	小船	夕阳				pә:tʃ	位于|就位|暂歇|杆|栖息|河鲈|高位
perfection	2	6505	n.	完美	帆布	台灯				pә'fekʃәn	完成|完整性|极端
perfectly	3	2435	adv.	完全地	快速地	悄悄地				'pә:fiktli	完整地|无瑕疵地
performance	3	675	n.	表现	玫瑰	车灯	team performance			pә'fɒ:mәns	工作情况|性能|成绩|施行|演出|绩效|行为
perfume	3	6592	n.	香水	问号	草原				'pә:fju:m	使充满香气|气氛|洒香水于|美名|薰香|香气
perhaps	3	435	adv.	也许	悄然	立刻				pә'hæps	大概
peril	2	7617	n.	危险	窗帘	车灯				'peril	冒…之险|冒险|危及|置…于险境|险因|险境
perimeter	2	6584	n.	周长	年鉴	书架				pә'rimitә	周|周界|周界线|周边|视野计|边缘
period	3	617	n.	时期	贝壳	硬币				'piәriәd	句点|周期|学时|就是这么回事|就是这话|当时特有的|节|节段|过去某段时期的
periodic	2	7702	adj.	周期的	发亮的	含盐的				.piәri'ɒdik	周期性的|定期的|循环的|用完整句的|间歇的|高碘的
periodical	2	12986	n.	期刊	螺帽	铅笔				.piәri'ɒdikl	周期的|定期出版的|定期的|期刊的|间歇
peripheral	2	8353	adj.	周边的	油腻的	静止的				pә'rifәrәl	周围的|圆周的|外周的|无关紧要的|末梢的|肤浅的
perish	2	9475	v.	毁灭	跳跃	奔跑				'periʃ	丧生|使丧生|使麻木|凋谢|死亡|毁坏|耗尽|腐烂|颓丧
permanent	3	2464	adj.	永久的	遮光的	热闹的				'pә:mәnәnt	不变的|固定的|持久的|烫发
permanently	3	5676	adv.	永久	立刻	斜着					不变|持久|永久性的
permeate	2	9622	v.	弥漫	卸货	着陆				'pә:mieit	充满|影响|感染|散布|渗透|透入
permissible	2	12774	adj.	可允许的	折叠式的	带磁性的				pә'misәbl	允许|可容许程度的|容许
permission	3	3233	n.	许可	窗框	讲义				pә'miʃәn	允许|认可
perpendicular	2	13882	n.	垂直线	调色板	温度计				.pә:pәn'dikjulә	刚正|垂直的|垂直的位置|垂规|直立|直立的|陡峭的
perpetual	2	8766	adj.	永久的	发亮的	干燥的				pә'petʃuәl	不断的|四季开花的|持续的|无期限的|永远的|没完没了的|终身的
perplex	2	15354	v.	使困惑	打瞌睡	做记录				pә'pleks	使为难|使复杂化|使纠缠不清|困惑
persecute	2	12900	v.	迫害	弯腰	催促				'pә:sikju:t	同…捣乱|困扰|烦扰|虐待
persevere	2	13798	v.	坚持	抛掷	翻译				.pә:si'viә	不屈不挠|固执己见|孜孜不倦
persistence	2	7491	n.	固执	贝壳	窗框				pә'sistәns	坚持不懈|存留|持久|持续
persistent	2	5269	adj.	固执的	密封的	积雪的				pә'sistәnt	作用持久的|坚持的|持续的
personal	3	580	adj.	个人的	酸甜的	积雪的				'pә:snl	亲自的|人的|人称的|有人性的|涉及隐私的|私人的|自身的|身体的
personality	3	2076	n.	个性	台阶	讲义				.pә:sә'næliti	人格|名人|特有特性
personnel	3	2425	n.	人员	窗框	螺帽				.pә:sә'nel	人事|人事科|人事部门|全体人员|职工
perspiration	2	14005	n.	汗	台阶	窗框				.pә:spә'reiʃәn	出汗|努力|流汗
persuade	3	3265	v.	劝	卸货	遮挡				pә'sweid	使相信|劝服|恳求|敦促|被说服|说服
persuasion	2	9532	n.	说服	硬币	灯笼				pә'sweiʒәn	信念|派别|说服力
pertinent	2	9895	adj.	相关的	密封的	脆弱的				'pә:tinәnt	中肯的|切题的|恰当的|有关的
pessimistic	3	9792	adj.	悲观的	褶皱的	防水的				.pesi'mistik	厌世的|悲观主义的
pest	2	6842	n.	害虫	车厢	浓雾				pest	令人讨厌之物|有害之物|瘟疫|鼠疫
pet	3	3278	n.	宠物	沙漏	窗帘				pet	不悦|养着观赏的|发脾气|受宠爱的人|宠坏的孩子|宠爱|宠爱的|抚摸|拥抱|格外的|溺爱|爱抚|特别珍爱的|生气|表示亲昵的
petition	2	5959	n.	请愿	草原	台阶				pi'tiʃәn	恳求|正式请求|申请|祈求|祷文|诉状|陈情书
petrol	3	22027	n.	汽油	小船	车厢				'petrәl	挥发油|石油
petroleum	3	8098	n.	石油	鼓槌	岩浆				pә'trәuliәm
petty	2	6435	adj.	琐碎的	斜向的	油腻的				'peti	委琐的|小气的|小规模的|小额的|微小的
phase	3	2244	n.	时期	车厢	书签				feiz	位相|使一致|使定相|使调整相位|实行|局面|方面|相|逐步执行|阶段
philanthropic	2	15267	adj.	慈善的	矮小的	发亮的				fi'lænθrәpic	乐善好施的|仁慈的|博爱的|慈善事业的
philanthropy	2	13533	n.	慈善	河床	卷轴				fi'lænθrәpi	仁慈|博爱|慈善事业|慈善机构
philosopher	3	5141	n.	哲学家	温度计	截面图				fi'lɒsәfә	哲人|哲学研究者|思想开创人|达观的人
philosophy	3	2252	n.	哲学	树叶	石灰				fi'lɒsәfi	人生观|哲学思想|哲理|基本原理|沉着|见解|达观
phone	1	557	n.	电话	车灯	窗框	a mobile phone			fәun	受话器|打电话|打电话给|耳机
photoelectric	2	31967	adj.	光电的	发亮的	结实的				.fәutәui'lektrik	灯光摄影装置的
photograph	3	1481	n.	相片	问号	讲义				'fәutәgrɑ:f	摄影|照片|照相|逼真的描绘
photographic	3	6248	adj.	照相的	发霉的	潮湿的				.fәutә'græfik	摄影用的|详细记录的|逼真的|酷似的
photography	2	3986	n.	摄影	台灯	岩浆				fә'tɒgrәfi	摄影术|照相术
phrase	3	2589	n.	惯用语	温度计	指南针				freiz	乐句|成语|把分成短句|措词|用短语表达|短语|词组
physically	2	3243	adv.	按自然规律	直截了当	悄悄地				'fizikli	完全地|实际上|真正地|身体上地
physician	3	2041	n.	医师	渔网	索道				fi'ziʃәn	主治医师|内科医师|解除痛苦者
physicist	3	5568	n.	物理学家	售票窗口	冷却装置				'fizisist	机械唯物论者|自然科学家|菲西克氏手术
physics	3	3417	n.	物理学	截面图	指南针				'fiziks	物理|物理现象|物理过程
physiological	2	8058	adj.	生理学的	可溶解的	折叠式的				.fiziә'lɒdʒikl	生理学上的|生理机能的|生理的
pickle	2	10048	n.	盐卤	玻璃	鞋带				'pikl	困境|泡|泡菜|腌制|腌汁|葬送|讨厌鬼|酸洗
picnic	1	5619	n.	野餐	渔网	温度				'piknik	去野餐|愉快的经历|远足
pie	1	3323	n.	馅饼	餐桌	鞋跟				pai	喜鹊|总额|杂乱|财富|贪污受贿|饼图
pier	2	7841	n.	码头	课表	书签				piә	基牙|支框|桥基|桥墩|防波堤
pierce	3	6839	v.	刺穿	着陆	排队				piәs	刺入|响彻|打眼于|洞悉|深深地打动|照进|穿入|穿透|进入|透入
pig	1	3488	n.	猪	硬币	岩浆				pig	猪一样的人|猪肉|生小猪|象猪般地生活|贪婪的人
pigeon	3	7986	n.	鸽子	工资	卷轴				'pidʒin	年轻女子|易上当受骗的人
pile	3	3003	n.	堆	贝壳	问号				pail	堆于|堆叠|堆积|堆起|大厦|大堆|大量|建筑群|打桩于|挤|桥桩|猛烈攻击|用桩支撑|电池|痔疮|积累|累积|软毛
pilgrim	2	9037	n.	旅行者	洗衣机	收音机				'pilgrim	朝圣|朝圣者|香客
pill	3	3425	n.	药丸	插座	肩膀				pil	做成药丸|屈辱|弹丸|形成丸状|抢劫|挫败|服药丸|胡说
pillar	3	6521	n.	柱子	书签	鼓槌				'pilә	台柱|柱|栋梁|脚|重要的支持者
pillow	3	4017	n.	枕头	台阶	木椅				'pilәu	作…的枕头|垫|枕于|枕状岩|靠在枕上|靠垫
pilot	3	1772	n.	飞行员	截面图	小提琴				'pailәt	向导|导向器|引导|引导的|控制的|航船者|试点的|试用|领导人|领航|领航员|驾驶|驾驶仪
pin	3	4347	n.	大头针	截面图	马蹄铁				pin	使不能动|别针|压住|品|图钉|将…用针别住|归罪于|插头|栓|牵制|管脚|针|针的|钉住|销子|销子的|闩的
pinch	3	7741	n.	捏	窗帘	河床				pintʃ	使困苦|使萎缩|修剪|勒索|匮乏|夹痛|少量|少量加入|引起苦恼|拧|指控|挤压|掐|撮|收缩|紧急关头|节制|节省|苦恼|逮捕
pine	3	3158	n.	松树	年鉴	窗帘				pain	怀念|憔悴|松木|消瘦|渴望|痛苦|邮件程序
pineapple	2	9086	n.	凤梨	灯笼	电源				'pain.æpl	失业救济金|波萝|菠萝
pink	3	2488	n.	粉红色	截面图	垃圾桶				piŋk	使变粉红色|使面红耳赤|典范|刺|刺痛|化身|变粉红色|头面人物|射伤|扎|有点下流的|极度|比较激进的|石竹科的|石竹花|粉红的|精致的|脸色发红的
pint	3	3977	n.	品脱	浓雾	灯泡				paint	量磅
pious	2	12776	adj.	虔诚的	生锈的	弯曲的				'paiәs	不可能实现的|可嘉的|尽责的|敬神的
pipe	3	2980	n.	管	台阶	毛毯				paip	以管输送|吹哨子|吹奏|吹笛|吹长哨发令|声带|导管|尖叫|尖声唱|尖细的声音|烟斗|笛|管乐器|管状器官|管道|输送管
pipeline	3	5181	n.	管道	食堂	讲义				'paiplain	传递途径|管线|管路
pirate	2	7206	n.	海盗	温度	沙漏				'paiәrәt	从事劫掠|侵犯专利权者|做海盗|掠夺|盗印|盗印者|翻印
pistol	3	4943	n.	手枪	样本	沙漏				'pistl	以手枪杀死|信号枪
piston	2	13303	n.	活塞	餐桌	食堂				'pistәn	活塞阀键
pit	3	3857	n.	深坑	木椅	草原				pit	使凹下|使有麻点|使留疤痕|使相斗|使竞争|凹陷|去…之核|地窖|果核|深渊|矿井|窖藏|绝境|起凹点|陷阱
pitch	3	3157	n.	程度	鼓槌	年鉴				pitʃ	为…定调|倾斜|前倾|向前倾跌|向前跌|坠落|坡度|孔距|定位于|扎营|投|投掷|掷|搭帐篷|摊位|树脂|沥青|猛然摔倒|用沥青涂|竭力推销|节距|螺距|音高|顶点
plague	2	6638	n.	瘟疫	窗框	岩浆				pleig	使得灾祸|使苦恼|天罚|折磨|灾祸|麻烦
plain	3	3549	n.	平原	鞋带	肩膀				plein	不好看的|十足的|平坦的|平常的|无格式|明白的|显然地|普通的|朴实无华的东西|朴素的|清晰的|清楚地|简单的|草原
planet	3	1592	n.	行星	电源	插座				'plænit	命运星辰|杰出的人|重大影响的事
plantation	3	5736	n.	种植园	马蹄铁	温度计				plæn'teiʃәn	大农场|新开垦地|栽植|植树造林
plaster	3	8240	n.	石膏	沙漏	年鉴				'plæstә	使平服|减轻|安慰用品|彻底击败|掩饰|敷以膏药|涂以灰泥|灰泥|粘贴|膏药
plastic	3	1523	n.	塑料	小船	毛毯				'plæstik	可塑体|可塑性物质|塑料的|塑造的|易受影响的|有创造力的|有可塑性的|造型的
plateau	2	8339	n.	高地	毛毯	闪电				plæ'tәu	坪|平顶|稳定水平|高原
platform	3	2806	n.	站台	灯泡	船票				'plætfɒ:m	平台|月台|讲台|论坛
plausible	2	7125	adj.	貌似真实的	不均匀的	可溶解的				'plɒ:zibl	似乎有理的|花言巧语的|说得煞有其事的|貌似合理的
player	3	513	n.	球员	木椅	肩膀	a football player			'pleiә	上场队员|交易者|游戏者|演员|竞赛者
playground	3	5793	n.	运动场	调色板	小提琴				'pleigraund	度假胜地|操场|活动场所
plea	2	4894	n.	恳求	车灯	毛毯				pli:	托词|抗辩|申诉案件|答辩|诉讼|请愿|辩解
plead	2	3525	v.	辩护	跳跃	染红				pli:d	为…辩护|恳求|托称|提出…借口
pleasant	3	3772	adj.	愉快的	无效的	静止的				'pleznt	亲切的|可爱的|活泼的
pledge	2	5198	n.	诺言	插座	玻璃				pledʒ	举杯祝…健康|使发誓|保人|保证|信物|典当|抵押|祝愿|誓言|许诺
plentiful	3	9587	adj.	许多的	浑浊的	积雪的				'plentiful	丰富的|丰饶的
plenty	3	2044	n.	充分	台阶	草原				'plenti	丰富|丰富的|很多|很多的|足够的
plot	3	2967	n.	小块土地	冷却装置	售票窗口				plɒt	划分|图|地区图|密谋|情节|策划|绘制|绘图|阴谋
plough	3	28832	n.	犁	窗框	样本				plau	开路|犁过的地|用犁耕田|耕
pluck	3	6870	n.	勇气	渔网	贝壳				plʌk	动物内脏|扯|拉|拔|拽|摘|猛拉|采
plug	3	5586	n.	塞子	硬币	鞋带				plʌg	塞住|接插头|插入|插头|栓|被塞住
plump	2	9362	adj.	圆胖的	矮小的	平滑的				plʌmp	丰满的|使丰满|使鼓起|变丰满|扑通落下|投票赞成|支持|沉重地|直截了当地|直接下落的|直率的|突然地|突然放下|鼓起
plunder	2	15954	n.	抢夺	帆布	船票				'plʌndә	战利品|抢劫|掠夺|掠夺品
plunge	3	4610	n.	钻进	鼓槌	石灰				plʌndʒ	下降|使投入|使插入|使遭受|使陷入|开始从事|投入|投身于|猛跌|盲目投资|落下|跳水|跳水池|跳进|陷入
plural	3	18732	n.	复数	讲义	草稿				'pluәrәl	两个以上的|复数的
plus	1	2066	prep.	加上	经过	紧靠				plʌs	加|加号|增益|外加|正号|正差|正数|正的|附加的|附加额
plutocrat	2	34288	n.	富豪	螺帽	鼓槌				'plu:tәkræt	财阀
pneumatic	2	18301	adj.	充气的	狭窄的	加厚的				nju:'mætik	充气轮胎|有气胎的|气动的|灵魂的|空气的
pocket	3	1620	n.	口袋	铅笔	窗帘				'pɒkit	击…入袋|压缩的|容器|小型的|抑制|搁置|私吞|袖珍的|装…在口袋里|金钱上的|钱|钱袋|隐藏
poem	3	2494	n.	诗	食堂	电源				'pәuim	诗般美的事物
poet	3	2923	n.	诗人	小船	毛毯				'pәuit
poetry	3	2959	n.	诗	河床	窗帘				'pәuitri	诗歌艺术|韵文
point	3	211	n.	要点	玫瑰	贝壳	the main point			pɒint	分数|加标点于|地点|小数点|尖端|弄尖|强调|得分|指|指出|指向|标点|点|特点|瞄准|穴位|表明
poison	3	5542	n.	毒药	温度	车厢				'pɒizn	下毒|使中毒|放毒|有毒害的事物|毒|毒害|毒杀|毒物
poisonous	3	10074	adj.	有毒的	脆弱的	生锈的				'pɒizәnәs	恶毒的|讨厌的
poke	3	4702	n.	刺	草稿	绿茶				pәuk	伸出|存数|戳|拨弄|捅|搜索|行动散慢|袋子
polar	2	6795	adj.	两极的	狭窄的	发霉的				'pәulә	极地的|极性的|极线|极面|正好相反的
polarity	2	18404	n.	极性	工资	列车				pәu'læriti	截然相反|极性现象
Pole	3	2789	n.	波兰人	调色板	指南针				pәul	撑篙|杆|极点|用竿支撑|电极|相反的极端|磁极|竿
police	1	468	n.	警察	温度	肩膀				pә'li:s	治安|管辖|维持治安|警察当局
policy	3	388	n.	政策	窗框	帆布				'pɒlisi	保险单|凭单|方针|策略
Polish	3	5749	adj.	波兰的	蓬松的	无效的	a Polish writer			'pɒliʃ	上光剂|优雅|使完美|光泽|变得光亮|擦亮|擦去|波兰人
political	3	277	adj.	政治的	灰白的	矮小的				pә'litikl	从事政治的|党派政治的|政党的|政治上的
politician	3	1783	n.	政客	鞋带	水闸				.pɒli'tiʃәn	从事党派政治的人|政治家
politics	3	951	n.	政治	硬币	温度				'pɒlitiks	政治学|政治活动|政纲|政见
poll	3	1623	n.	民意调查	移动硬盘	冷却装置				pәul	一组人中的一个|修过枝的|剪树枝|剪过毛的|头颈和后脑部|对…进行民意测验|投票|投票数|民意测验|获得…票|轮询|选举投票|鹦鹉
pollute	3	9208	v.	污染	翻译	奔跑				pә'lu:t	弄脏|玷污
pollution	3	2913	n.	污染	书架	岩浆				pә'lu:ʃәn	玷污
polymer	2	10292	n.	聚合物	垃圾桶	指南针				'pɒlimә	多聚体|大分子|聚合体|高分子
pond	3	3626	n.	池塘	问号	船票				pɒnd	筑成池塘
ponder	2	5982	v.	沉思	种植	弯腰				'pɒndә	考虑
pool	3	1565	n.	泳池	岩浆	书签	a swimming pool			pu:l	共享|合伙经营|水塘|汇合成塘|汇聚成|池|淤积|石油层|联营|采掘
pop	3	2545	n.	砰然声	小提琴	截面图				pɒp	使发出爆裂声|出现点|发出爆裂声|含气饮料|射击|开枪打|枪击|流行的|流行音乐|热门的|瞪大|砰地|突然|突然伸出|突然出现|通俗的|通俗艺术|邮局协议
pope	2	5413	n.	罗马教皇	跨海大桥	移动硬盘				pәup	主教
popular	3	924	adj.	受欢迎的	可溶解的	半透明的	a popular song			'pɒpjulә	人民的|大众的|普及的|流行的|通俗的
popularity	2	3974	n.	名声	月票	浓雾				.pɒpju'læriti	受大众欢迎|流行
population	3	642	n.	人口	夕阳	玻璃				.pɒpju'leiʃәn	人口数|总体|群体
porcelain	2	8181	n.	瓷器	车灯	月票				'pɒ:slin	瓷|瓷制的
porch	3	3042	n.	门廊	书签	草原				pɒ:tʃ	走廊
pore	2	11559	n.	毛孔	台阶	树叶				pɒ:	专心阅读|使注视得|小孔|气孔|沉思|注视|细想|钻研
porridge	3	18724	n.	粥	座垫	餐桌				'pɒ:ridʒ	糊
port	3	2717	n.	港口	卷轴	船票				pɒ:t	埠|姿势|左舷|左转舵|意义|持|炮眼|移植|端口|舱门|避风港
portable	3	5441	adj.	可携带的	带磁性的	折叠式的				'pɒ:tәbl	可搬运的|可移动的|可移植的
porter	3	11418	n.	大楼管理员	移动硬盘	跨海大桥				'pɒ:tә	侍者|搬运工人|搬运车|服务员|门房
portion	3	2178	n.	部分	餐桌	闪电				'pɒ:ʃәn	一份|分配|命运|嫁妆|给…嫁妆
portrait	3	2655	n.	肖像	插座	硬币				'pɒ:treit	人像|半身像|描写|竖排格式|纵向
portray	2	3263	v.	描绘	订阅	绕行				pɒ:'trei	描写|描绘…的肖像
Portuguese	3	10285	n.	葡萄牙人	跨海大桥	冷却装置				.pɒ:tju'gi:z	葡萄牙人的|葡萄牙的|葡萄牙语|葡萄牙语的
pose	3	2230	n.	姿势	渔网	螺帽				pәuz	伪装|使摆好姿势|假装|姿态|提出|摆姿势|装模作样|造成
position	3	512	n.	位置	鞋跟	石灰	check the position			pә'ziʃәn	决定…的位置|地位|姿势|安置|形势|状态|立场|职位|身分|阵地
positive	3	1049	adj.	肯定的	昂贵的	刺耳的				'pɒzitiv	有把握的|正的|积极的|阳性的
positively	2	5186	adv.	明确地	横向地	快速地					无疑地|真正地|确实地|肯定地
possess	3	2842	v.	持有	扭动	撕破				pә'zes	克制|具有|占有|拥有|支配|迷住
possession	3	3593	n.	拥有	列车	电源				pә'zeʃәn	占有|所有|持有|着迷|自制|财产|领土|领地
possibility	3	1195	n.	可能性	垃圾桶	指南针				.pɒsә'biliti	不确定权|可能发生的事|可能的事
possibly	3	1696	adv.	可能	立刻	非常				'pɒsәbli	也许
postage	3	13293	n.	邮资	沙漏	卷轴				'pәustidʒ	邮费
postal	2	7070	adj.	邮政的	防水的	光滑的				'pәustl	邮局的
poster	2	3834	n.	海报	问号	鞋带				'pәustә	招贴|驿马
postman	3	20141	n.	邮递员	垃圾桶	收音机				'pәustmәn	理财法庭的高级律师
postpone	3	6545	v.	延迟	减速	褪色				pәust'pәun	使延期|延缓|延缓发作|搁延|缓办
postulate	2	13028	n.	假定	玫瑰	餐桌				'pɒstjuleit	基本条件|要求
pot	3	2235	n.	盆	窗帘	螺帽				pɒt	在锅中煮|坩埚|壶|奖杯|罐|装入盆中|随手射击
potential	3	1260	n.	潜力	车票	硬币	great potential			pә'tenʃәl	位|势|可能性|可能的|有潜力的|潜在性|潜在的|潜能
poultry	2	7625	n.	家禽	闪电	河床				'pәultri
pound	3	1306	n.	磅	样本	温度	weigh one pound			paund	关入栏内|兽栏|强烈打击|拘留所|捣烂|监禁|苦干|英镑|连续重击|重击|鱼塘
pour	3	1898	v.	倒入	颤动	伸展	pour the water			pɒ:	下大雨|倒|倾吐|倾泻|注|流出|灌|蜂涌而来|诉说|骤雨
poverty	3	2333	n.	贫穷	硬币	书架				'pɒvәti	缺乏|贫乏|贫困
powder	3	3260	n.	粉	沙漏	木椅				'paudә	使成粉末|变成粉末|搽粉|搽粉于|撒粉|火药|粉末
power	1	271	n.	电力	河床	石灰	a power outage			'pauә	DOS外部命令|乘幂|乘方|体力|使…有力量|供以动力|力|力量|功率|动力|势力|幂|强国|强度|权力|激励
powerful	3	1159	adj.	有力的	遮光的	酸甜的				'pauәful	强力的|强大的|有权力的
practicable	3	23062	adj.	可实行的	不均匀的	折叠式的				'præktikәbl	可做的|可用的
practical	3	2281	adj.	实际的	脆弱的	潮湿的				'præktikl	事实上的|实用性的|实际上的|接近…的|现实的
practically	3	3901	adv.	几乎	初次	立刻				'præktikli	事实上|差不多
practise	3	23578	v.	实践	点燃	着陆				'præktis	从事|实习|实行|练习
prairie	2	6846	n.	大草原	指南针	垃圾桶				'prєәri	草甸
praise	3	3719	n.	赞美	帆布	硬币				preiz	崇拜|称赞|表扬|赞扬
pray	3	2399	v.	祈祷	填满	奔跑				prei	恳求|请
prayer	3	2098	n.	祈祷	螺帽	电源				prєә. 'preiә	恳求|祈祷者|祷辞
preach	2	4814	v.	传道	扎紧	扭动				pri:tʃ	宣讲|布道|讲道|说教|鼓吹
precaution	3	7088	n.	预防	树叶	硬币				pri'kɒ:ʃәn	留心|警戒|预先警告
precede	2	5604	v.	在…之前	通风散热	剪断绳索				.pri:'si:d	优于|在前面|较…优先
precedent	2	5624	n.	先例	铅笔	灯笼				'presidәnt	前例|在先的|在前的
preceding	3	7079	adj.	在前的	昂贵的	直线的				.pri:'si:diŋ	前面的|在先的
precious	3	3989	adj.	宝贵的	微凉的	油腻的				'preʃәs	珍爱的|珍贵的|过于精致的
precipitate	2	10236	n.	沉淀物	截面图	洗衣机				pri'sipiteit	使沉淀|使陷入|促成|凝结物|猛地落下|猛地落下的|猛抛|突然的|结果|轻率的
precision	3	5466	n.	精密	毛毯	工资				pri'siʒәn	精密的|精度|精确|精确度|精确的
preclude	2	8092	v.	预先排除	涂抹颜料	追踪来源				pri'klu:d	妨碍|排除|消除|阻止|预防
predecessor	2	5256	n.	前任	月票	卷轴				.predi'sesә	先辈|初牙|前身|前辈|祖先
predestine	2	43440	v.	预定	卸货	排队				pri:'destin	注定
prediction	2	3608	n.	预言	窗帘	车灯				pri'dikʃәn	预报|预测
predominant	2	11628	adj.	占优势的	带磁性的	半透明的				pri'dɒminәnt	主要的|卓越的|占主导地位的|支配其他的
predominantly	2	5942	adv.	主要地	分别地	偶然地					大多数地|显著地|突出地
predominate	2	13934	v.	掌握	打印	奔跑				pri'dɒmineit	占主导地位|占优势|控制|支配
preface	3	13278	n.	序	书架	台灯				'prefis	以…开始|作序|写前言|前言|给…作序|绪言
prefer	3	1716	v.	宁可	颤动	擦亮				pri'fә:	优先偿还|提出|给予优先权|较喜欢
preferable	3	10561	adj.	更可取的	不均匀的	半透明的				'prefәrәbl	更合意的|更好的
preference	3	3022	n.	偏爱	窗帘	岩浆				'prefәrәns	优先|喜爱物|首选项
pregnancy	2	3328	n.	怀孕	样本	车票				'preɡnәnsi	丰富|多产|意义深长
pregnant	2	2629	adj.	怀孕的	透明的	热闹的				'pregnәnt	充满的|妊娠的|思想丰富的|成果丰硕的|有孕的
prejudice	3	5235	n.	偏见	贝壳	鞋带				'predʒudis	使存偏见|使有成见|侵害|成见
premature	2	6883	adj.	早产的	褶皱的	光滑的				.premә'tjuә	不成熟的|早产儿|过早发生的事物|过早的
premier	3	7616	n.	总理	台阶	肩膀				'pri:mjә	最初的|首位的|首相
premise	2	4556	n.	前提	木椅	皮革				'premis	上述各项|作为…的前提|作出前提|引出|房屋连地基|预先提出
premium	2	4801	n.	额外补贴	移动硬盘	跨海大桥				'pri:miәm	保险费|奖赏|奖金
preparation	3	2513	n.	准备	水闸	石灰				.prepә'reiʃәn	制剂|预习|预备
prepare	3	774	v.	准备	染红	分装				pri'pєә	使在思想上有准备|制造|筹备|调制|预备
preposition	3	27652	n.	前置词	温度计	马蹄铁				.prepә'ziʃәn	介词
prerequisite	2	11079	adj.	先决条件的	半透明的	可溶解的				pri:'rekwizit	先决条件|必备条件|必要的
prescribe	3	5375	v.	规定	搭建	减速				pris'kraib	嘱咐|开处方|指定
prescription	2	3311	n.	处方	肩膀	窗框				pri'skripʃәn	命令|指定|药方
presence	3	1264	n.	在场	车票	座垫				'prezns	仪态|出席|出现|存在|面前|风度
presentation	2	2898	n.	赠与	螺帽	车厢				.prezәn'teiʃәn	介绍|描述|简报
presently	3	7442	adv.	目前	格外	悄然				'prezntli	不久
preservation	2	5229	n.	保存	温度	草原				.prezә'veiʃәn	保护|保藏|防腐
preset	2	23400	v.	事先调整	涂抹颜料	剪断绳索				pri:'set	边框形式|预调装置
preside	2	6781	v.	统辖	褪色	弯腰				pri'zaid	主持|当主人|指挥|负责
presidency	2	3432	n.	总统职权	售票窗口	冷却装置				'prezidәnsi	总裁职位
president	3	303	n.	总统	样本	石灰	elect a president			'prezidәnt	主持人|主管人|总经理|总裁|校长|董事长|院长
press	3	1178	v.	按压	敲门	眨眼	press a button			pres	人群|催促|催逼|出版社|印刷机|压|压力|压榨|受压|奋力前进|强迫征募|报刊|拥挤|按|推进|揿|新闻舆论|紧抱|紧迫|记者|逼迫|重压
pressure	3	765	n.	压力	鞋跟	月票				'preʃә	使增压|压|压强|压迫|密封|强制|按|榨|迫使
prestige	2	6691	n.	声望	卷轴	闪电				pre'sti:ʒ	商誉|声誉|威信|威望
presumably	3	4288	adv.	推测上	偶然地	意外地				pri'zu:mәbli	大概
pretend	3	2905	v.	假装	溶解	翻译				pri'tend	伪称|自命|自称
pretext	2	13441	n.	借口	浓雾	绿茶				'pri:tekst	以…为借口|托词
pretty	3	797	adj.	漂亮的	干燥的	遮光的				'priti	优美的|恰当的|机灵的|狡猾的|相当|颇
prevail	3	4741	v.	获胜	校准	订阅				pri'veil	流行|盛行
prevailing	2	6777	adj.	盛行很广的	折叠式的	可溶解的				pri'veiliŋ	主要的|优势的|占优势的|普遍的|盛行的|通行的
prevalence	2	7455	n.	普遍	温度	皮革				'prevәlәns	广泛|流行|盛行
prevalent	2	6987	adj.	普遍的	热闹的	平滑的				'prevәlәnt	流行的
prevention	2	3960	n.	阻止	工资	温度				pri'venʃәn	妨碍|预防
previously	3	2313	adv.	先	近来	斜着				'pri:vju:sli	以前|先前|先前地|前|在…以前|在先|在前|过急|过早
prey	2	5502	n.	被掠食者	跨海大桥	移动硬盘				prei	捕食|牺牲者
prick	2	13277	v.	刺	抛掷	排队				prik	一刺|使竖起|刺痛|戳|扎|竖起|竖起的
pride	3	2801	n.	骄傲	问号	卷轴				praid	以…自豪|勇气|精华|自尊心|自豪
priest	3	2293	n.	祭司	树叶	闪电				pri:st	僧侣|泰斗|牧师|神父|神质人员
primarily	3	2134	adv.	主要地	横向地	快速地				'praimәrili	首先地
primary	3	1504	adj.	首要的	直线的	透明的				'praimәri	一次的|主要的|初期的|初等量|原始的|原色|基本的|最主要者|根本的
primate	2	11355	n.	大主教	调色板	小提琴				'praimit	灵长目动物|灵长类
prime	3	1667	adj.	主要的	偷懒的	防水的	a prime example			praim	全盛期|初期|加油启动|填装|最佳部分|最初的|根本的|灌注
primitive	3	5798	n.	原始人	调色板	收音机				'primitiv	上古的|原始的|原语|图元|基元|早期艺术家
prince	3	4782	n.	王子	草原	鼓槌				prins	亲王|国君|有权势的大人物|诸侯|贵族
princess	3	6039	n.	公主	浓雾	树叶				'prinsis	女巨头|王妃
principally	2	10478	adv.	主要地	快速地	悄悄地				'prinsәpәli	大部分
principle	3	1341	n.	原则	餐桌	肩膀				'prinsipl	主义|原理
print	1	2207	n.	打印	毛毯	绿茶				print	DOS外部命令|印刷|印刷业|印刷字体|印刷物|印章|印花布|图片|在打印机上打印文件|版|用印刷体写|留印记于|痕迹|铭记
printer	2	5875	n.	印刷工	截面图	温度计				'printә	打印机
prism	2	13056	n.	棱镜	草原	灯泡				'prizm	棱柱
prison	3	1282	n.	监狱	年鉴	鞋跟				'prizn	拘留所|监禁
prisoner	3	2419	n.	囚犯	窗帘	夕阳				'priznә	战俘|扣押犯|犯人
privacy	2	3060	n.	隐私	草原	讲义				'praivәsi	个人保密权|秘密|隐居
private	3	672	adj.	私人的	透明的	生锈的				'praivit	士兵|私立的|秘密的|阴部|隐士|隐蔽的
privilege	3	3612	n.	特权	玻璃	灯泡				'privilidʒ	基本权利|特免|特别恩典|给与…特权
prize	3	3686	n.	奖赏	船票	青苔				praiz	估价|奖品|奖金|得奖的|战利品|捕获|撬|撬动|珍视
probable	3	6767	adj.	很可能的	带磁性的	折叠式的				'prɒbәbl	可信的|大概的|很可能的事情|很有希望的候选人
probably	3	398	adv.	很可能	悄悄地	横向地				'prɒbәbli	大概|或许
probe	2	5178	n.	探索	螺帽	鞋带				prәub	探测器|探针|用探针探测|调查
proceed	3	2697	v.	继续进行	涂抹颜料	通风散热				prәu'si:d	发出|开始|所得|收入|收益|起诉|进行
proceeding	2	2107	n.	进行	讲义	水闸				prәu'si:diŋ	事项|会议论文集|程序|行动|诉讼程序
procession	3	7639	n.	队伍	问号	餐桌				prә'seʃәn	列队行进|涌出|连续
proclaim	3	4454	v.	宣布	擦亮	计数				prә'kleim	公告|公布|宣告|宣言|表明|赞扬
produce	3	542	v.	生产	溶解	染红	produce steel			prә'dju:s	产生|出示|制造|后代|提出|物产|生产品
producer	2	1845	n.	生产者	洗衣机	截面图				prә'dju:sә	制作人|制作者|制气炉|发生器|发生炉
product	3	569	n.	产品	水闸	餐桌				'prɒdʌkt	乘积|生产物|结果
production	3	959	n.	制造	问号	样本				prә'dʌkʃәn	产物|产生|生产|生成
productive	3	3966	adj.	能生产的	可溶解的	半透明的				prә'dʌktiv	产出性的|产生性的|多产的|有生产价值的
productivity	2	4158	n.	生产力	温度计	洗衣机				.prәudʌk'tiviti	生产率|生产能力
profession	3	2886	n.	职业	肩膀	插座				prә'feʃәn	声明|工种|表白
professional	3	1094	adj.	专业的	褶皱的	脆弱的	professional advice			prә'feʃәnl	专业人才|职业的
professor	3	825	n.	教授	硬币	皮革				prә'fesә
proficiency	2	10195	n.	精通	鞋跟	河床				prә'fiʃәns	熟练|精练
proficient	2	12137	n.	高手	草原	座垫				prә'fiʃәnt	专家|熟练的|精通的
profile	2	2676	n.	侧面	餐桌	台阶				'prәufail	传略|写…的传略|剖面图法|剖面法|描绘…轮廓|提问档|轮廓
profit	3	1704	n.	利润	灯笼	木椅				'prɒfit	利益|有益|有益于|获利|赚钱|赢利
profitable	3	5352	adj.	有利润的	折叠式的	可溶解的				'prɒfitәbl	合算的|有利的|有利益的|赚钱的
profound	2	3735	adj.	极深的	结实的	褶皱的				prә'faund	深刻的|深厚的|渊博的
program	3	194	n.	程序	草原	玫瑰	run a program			'prәugræm	大纲|安排节目|拟…计划|纲要|编程序|节目|节目单|规划|计划
progress	3	1508	n.	进步	帆布	车灯				'prәugres	前进|发展|进行
progressive	3	4228	n.	改革论者	冷却装置	跨海大桥				prә'gresiv	前进的|累进的|进步的|进步论者
prohibit	3	3990	v.	禁止	校准	颤动				prә'hibit	阻止
prohibition	2	6807	n.	禁令	台阶	车灯				.prәuhi'biʃәn	禁止
project	3	534	n.	项目	河床	插座	a new project			'prɒdʒekt	事业|使凸出|凸出|发射|投掷|放映|计划|设计
projecting	2	16613	adj.	突出的	脆弱的	直线的				prә'dʒektiŋ	伸出的
projector	2	10289	n.	计划人	洗衣机	垃圾桶				prә'dʒektә	发射器|发起人|幻灯|幻灯机|投影仪|探照灯|放映机|映画器|规划人
prolong	2	9450	v.	延长	打印	拆开				prәu'lɒŋ	冷凝管|拖延|拖长
prominence	2	8419	n.	突起	铅笔	座垫				'prɒminәns	凸|凸出|显著|突出|突出物|隆凸
prominent	3	2897	adj.	卓越的	发亮的	密封的				'prɒminәnt	凸出的|显著的|突出的
promise	3	1438	n.	诺言	月票	讲义				'prɒmis	允诺|有前途|有指望|约定|约定的事情|预示
promising	3	3844	adj.	有希望的	可溶解的	不均匀的				'prɒmisiŋ	前途有望的
promotion	2	3786	n.	晋级	肩膀	样本				prәu'mәuʃәn	促进|创建|增进|推广|推销
prompt	3	3114	n.	激励	书架	岩浆				prɒmpt	DOS内部命令|付款期限|准时地|提示|提示符|提词|提词员的|提醒物|敏捷的|立刻的|迅速的|鼓动
promptly	2	6666	adv.	敏捷地	意外地	偶然地				'prɒmptli	迅速地
prone	2	6224	adj.	俯伏的	生锈的	防水的				prәun	伏的|俯的|旋前的|有…倾向的|面向下的
pronoun	3	16856	n.	代词	食堂	列车				'prәunaun
pronounce	3	5332	v.	发音	盘起	抛掷				prә'nauns	宣告|断言
pronunciation	3	15375	n.	发音	帆布	车票				prәu.nʌnsi'eiʃәn	读法
proof	3	2865	n.	证据	卷轴	草原				pru:f	不能透入的|使不被穿透|审稿|校对|检验|考验|耐…的|证明|证明用的|试验|防…的
propaganda	2	5838	n.	宣传	河床	食堂				.prɒpә'gændә	宣传活动
propagate	2	11865	v.	繁殖	缝补	撕破				'prɒpәgeit	传播|传送|蔓延
propagation	2	15569	n.	增殖	渔网	窗框				.prɒpә'geiʃәn	传播|宣传|持续培养|繁殖
propel	2	6618	v.	推进	退还	卸货				prәu'pel	驱使
propeller	2	12524	n.	螺旋桨	马蹄铁	截面图				prә'pelә	推进器|搅拌叶片
proper	3	2058	adj.	适当的	沉重的	平滑的				'prɒpә	专属的|固有的|完全地|彻底地|高尚的
properly	3	2880	adv.	适当地	分别地	仓促地				'prɒpәli	相当地
property	3	993	n.	财产	绿茶	年鉴				'prɒpәti	属性|性质|所有权
prophecy	2	9417	n.	预言	窗框	台灯				'prɒfәsi	预言能力
prophet	2	7514	n.	预言者	洗衣机	小提琴				'prɒfit	先知|提倡者
proportional	3	10513	adj.	比例的	浑浊的	昂贵的				prә'pɒ:ʃәnl	比例项|相称的
proposal	3	1625	n.	提议	渔网	浓雾				prә'pәuzl	投标|提案|求婚|申请|计划
propose	3	1694	v.	计划	擦亮	敲门				prә'pәuz	建议|打算|提议|求|求婚
proposition	2	5428	n.	建议	鞋带	玻璃				.prɒpә'ziʃәn	主张|向…提出猥亵的要求|向…提议|命题
propulsion	2	10762	n.	推进	玻璃	绿茶				prә'pʌlʃәn	前冲|慌张步态|推进力
prose	2	7468	n.	散文	鼓槌	插座				prәuz	写散文|平凡的|散文的
prospective	2	5420	adj.	预期的	轻柔的	狭窄的				prәs'pektiv	将来的|未来的
prosperity	3	5082	n.	繁荣	窗框	木椅				prɒs'periti	成功|茂盛
prosperous	3	7343	adj.	成功的	灰白的	发亮的				'prɒspәrәs	幸运的|昌盛的|繁盛的|繁荣的
protect	3	749	v.	保护	拆开	延误				prә'tekt	庇护|警戒|防卫
protection	3	1315	n.	保护	闪电	贝壳				prә'tekʃәn	贸易保护制度|防卫
protective	3	4114	adj.	给予保护的	带磁性的	折叠式的				prә'tektiv	保护剂|保护物|保护的|油绸|防护的
protein	3	2523	n.	蛋白质	垃圾桶	马蹄铁				'prәuti:in	蛋白质的
protend	2		v.	伸出	计数	校准				prәu'tend	伸展
protest	3	2835	n.	抗议	灯笼	月票				prә'test	反对|抗议书|断言
proton	2	12172	n.	质子	河床	样本				'prәutɒn
prototype	2	6270	n.	原型	鞋带	窗框				'prәutәtaip	样机
proud	3	1983	adj.	骄傲的	透明的	加厚的				praud	壮丽的|自大的|自豪的|辉煌的
prove	3	866	v.	证明	减速	填满				pru:v	勘探|显示|查验|检验|证明是
proverb	2	12937	n.	谚语	玫瑰	浓雾				'prɒvә:b	使众所周知|格言|用谚语表达|箴言
provided	3	3842	conj.	倘若	一旦	除非				prә'vaidid	以…为条件
province	3	3228	n.	省	草原	铅笔				'prɒvins	地方|职权|领域
provision	3	2612	n.	钱和设备	售票窗口	冷却装置				prә'viʒәn	供应品|供给…食物及必需品|准备|条款|规定
provocative	2	7222	adj.	激发感情的	折叠式的	带磁性的				prә'vɒkәtiv	兴奋剂|刺激物|刺激的|挑拨物|挑拨的
provoke	2	4821	v.	激怒	借阅	跳跃				prә'vәuk	刺激|惹起|煽动|诱导
provost	2	19065	n.	教务长	马蹄铁	指南针				'prɒvәst	牧师|监狱看守|监督员|监督者|负责官员
proximity	2	6588	n.	接近	书架	树叶				prɒk'simiti	亲近
prudent	2	8823	adj.	审慎的	静止的	沉重的				'pru:dnt	三思而后行的|精明的|节俭的
psychological	3	2361	adj.	心理学的	带磁性的	不均匀的				.saikә'lɒdʒikәl	心灵的|心理上的|精神上的
psychology	2	2972	n.	心理学	收音机	调色板				sai'kɒlәdʒi	心理状态
public	3	333	adj.	公共的	刺耳的	弯曲的	public transport			'pʌblik	公众|公众的|公用的|公立的|民众
publication	3	2459	n.	出版物	马蹄铁	截面图				.pʌbli'keiʃәn	公布|出版|发布
publicity	2	4540	n.	名声	索道	树叶				pʌb'lisiti	公开场合|宣传|广告
publish	3	1116	v.	出版	催促	退还				'pʌbliʃ	公布|公开|发行|发表|宣传
pudding	3	8518	n.	布丁	船票	台灯				'pudiŋ
puff	3	8283	n.	一阵喷烟	冷却装置	售票窗口				pʌf	充气|吹捧|喘息|喘气|喷出|张开|肿块|膨胀|骄傲
pulley	2	15800	n.	滑车	课表	灯泡				'puli	滑轮
pulse	3	4331	n.	脉冲	小船	台阶				pʌls	使跳动|情绪|意向|拍子|用脉冲调制|脉搏|脉跳|豆类|跳动
pump	3	3444	n.	抽水机	马蹄铁	洗衣机				pʌmp	上下运动|使疲惫|倾注|打气|打气筒|抽吸|抽水|泵|用唧筒抽水|盘问
pumpkin	2	6149	n.	南瓜	食堂	车票				'pʌmpkin
punch	3	4348	n.	打洞器	洗衣机	垃圾桶				pʌntʃ	以拳重击|冲压|冲压机|冲床|开洞|潘趣酒|用拳猛击|钻孔机
punctual	3	25334	adj.	准时的	寒冷的	发亮的				'pәŋktʃuәl	不误期的|中肯的|准时|守时的|点状的
punish	3	3862	v.	处罚	种植	缝补				'pʌniʃ	严厉对待|惩罚
punishment	3	3110	n.	处罚	渔网	书架				'pʌniʃmәnt	刑罚|惩罚|罚
puppet	3	7250	n.	傀儡	问号	草原				'pʌpit	受他人操纵的人|木偶
puppy	2	6801	n.	小狗	鼓槌	座垫				'pʌpi	小动物|自负的年轻人
pure	3	2416	adj.	纯的	透明	耐热				pjuә	完美的|抽象的|无瑕的|清白的|的|纯净的|纯洁的
purely	3	5120	adv.	纯粹地	横向地	悄悄地				'pjuәli	清白地|贞洁地
purify	3	13440	v.	变纯净	打瞌睡	做记录				'pjuәrifai	使纯净|净化|提纯|精炼
purity	3	8748	n.	纯净	车厢	工资				'pjuәrәti	纯度|纯正|纯粹
purple	3	3894	n.	紫色	闪电	列车				'pә:pl	华而不实的|帝位|帝王的|成紫色|紫色的
purpose	3	1014	n.	目的	绿茶	年鉴				'pә:pәs	企图|决心|意向|意欲|效果|用途|计划|论题
purse	3	4358	n.	钱包	青苔	问号				pә:s	募捐款|囊状物|小钱袋|皱起|缩拢|金钱
pursue	3	1785	v.	追赶	敲门	加热				pә'sju:	从事|实行|继续|追求|追踪|追随
pursuit	3	3873	n.	追踪	草稿	车票				pә'sju:t	娱乐|职业|追捕|追求|追赶
puzzle	3	4255	n.	难题	铅笔	草原				'pʌzl	使为难|使困惑|苦思|迷惑
pyjamas	2	9126	n.	睡衣裤	马蹄铁	小提琴				pә'dʒɑ:mәs	宽松裤
qualification	2	6828	n.	资格	座垫	列车				.kwɒlifi'keiʃәn	条件|限制|限定
qualify	3	3049	v.	取得资格	剪断绳索	涂抹颜料				'kwɒlifai	使合格|使有资格|准予|有资格|限制|限定
qualitative	2	7101	adj.	性质的	矮小的	狭窄的				'kwɒlitәtiv	定性的|质的
quality	3	764	n.	质量	座垫	书架	water quality			'kwɒlәti	优质的|品质|才能|特性
quantify	2	9701	v.	定量	凝结	填满				'kwɒntifai	测量|用数量表示
quantitative	2	7662	adj.	数量的	浑浊的	灰白的				'kwɒntitәtiv	定量的
quantity	3	4057	n.	量	贝壳	木椅				'kwɒntәti	总量|数量
quarrel	3	11177	n.	吵架	玻璃	船票				'kwɒrәl	争论|反目|怨言|挑剔|方头凿
quart	3	23170	n.	夸脱	车灯	毛毯				kwɒ:t
quarterly	3	11417	adj.	季度的	酸甜的	静止的				'kwɔ:tәli	季刊|按季|按季度的|每三个月|每季一次|每季的
quartz	2	16587	n.	石英	皮革	玻璃				kwɒ:ts
queen	3	43081	n.	王后	草原	船票				'kwi:n	做女王|女王|立为女王
queer	3	11708	n.	怪人	台灯	螺帽				kwiә	不舒服的|可疑的|同性恋者|奇怪的|搞糟
quench	2	19110	v.	熄灭	拆开	扭动				kwentʃ	使冷却|将…淬火|平息|结束
quest	2	4067	n.	探索	木椅	书架				kwest	寻找|寻求|找|调查|追寻猎物
questionable	2	6242	adj.	可疑的	酸甜的	偷懒的				'kwestʃәnәbl	不可靠的|有问题的
questionnaire	2	3606	n.	调查表	垃圾桶	指南针				kwestʃә'nєә	问卷
queue	3	15489	n.	辫子	浓雾	绿茶				kju:	一队人|使排队|将…梳成辫子|排队|队列
quicken	3	11424	v.	加快	撕破	翻译				'kwikәn	使复活|使有生气|变活跃|激发|进入胎动期|鼓舞
quilt	3	6124	n.	棉被	贝壳	灯泡				kwilt	东拼西凑地编|加软衬料后缝制|缝被子
quit	3	2522	v.	离开	着陆	填满				kwit	使解除|停止|放弃|结束|辞职|退出
quiver	2	11515	n.	震动	皮革	沙漏				'kwivә	使颤动|振动|敏捷的|箭袋|颤抖
quiz	3	8784	n.	考查	硬币	船票				kwiz	恶作剧|戏弄|智力测验|课堂测验
quotation	3	8858	n.	引用语	收音机	小提琴				kwәu'teiʃәn	报价|牌价|语录
quote	3	2255	n.	引用	书架	渔网				kwәut	举证|引述|报
rabbit	3	4373	n.	兔子	贝壳	索道				'ræbit	猎兔|让…见鬼去
race	3	716	n.	比赛	鞋跟	书签	a cycling race			reis	与…赛跑|人种|人类|使猛转|使疾走|同道|姜根|急流|疾走|种族|竞争|竞赛|赛跑|追赶
racial	3	2243	adj.	人种的	加厚的	脆弱的				'reiʃәl	种族的
rack	3	4151	n.	架	窗框	水闸				ræk	使痛苦|倾斜|压榨|变形|在架上制作|小步跑|把…放在架上|折磨|拷问|搁物架|机架|榨取|猛烈撕拉|痛苦|行云团|行李架|随风飘|饲草架|齿条
racket	3	9912	n.	球拍	车灯	窗框				'rækit	喧闹|杂乱无章|用球拍打
radar	3	4780	n.	雷达	夕阳	岩浆				'reidә	无线电探测器|雷达图
radial	2	16392	adj.	光线的	发亮的	热闹的				'reidiәl	光线|光线状的|半径的|射线|径向的|放射状的
radiant	2	9731	adj.	发光的	陡峭的	密封的				'reidiәnt	容光焕发的|放射的|明亮的|辐射物|辐射的
radiate	3	8496	v.	放射	扭动	加热				'reidieit	传播|发光|广播|散发|有射线的|流露|辐射|辐射状的
radiation	3	3652	n.	辐射	灯泡	肩膀				.reidi'eiʃәn	放射
radiator	2	13342	n.	暖气装置	移动硬盘	售票窗口				'reidieitә	散热器|辐射体
radical	3	2929	n.	激进分子	移动硬盘	跨海大桥				'rædikl	基本的|基础|根|根式|根本的|根的|激进的|词根
radioactive	3	7890	adj.	放射性的	折叠式的	带磁性的				.reidiәu'æktiv	放射的|有放射能的
radioactivity	3	20084	n.	放射性	收音机	马蹄铁				.reidiәuæk'tiviti
radish	3	14920	n.	小萝卜	洗衣机	垃圾桶				'rædiʃ
radium	3	30174	n.	镭	座垫	食堂				'reidiәm	镭R
radius	3	9413	n.	半径	鼓槌	鞋带				'reidiәs	范围|辐射光线
rag	3	6662	n.	碎布	青苔	讲义				ræg	喧闹|少量|戏弄|抹布|揶揄|破旧衣服|碎屑|碎片|责骂
rage	3	3984	n.	愤怒	小船	座垫				reidʒ	大怒|情绪激动|流行|狂吹|狂暴
raid	3	5096	n.	袭击	毛毯	渔网				reid	奇袭|廉价磁盘冗余阵列|搜捕|突袭
rail	3	3373	n.	横杆	沙漏	渔网				reil	以横木围栏|围栏|扶手|抱怨|栏杆|秧鸡|给…铺铁轨|责骂|铁轨
railroad	3	3649	n.	铁路	皮革	车厢				'reilrәud	在铁路工作|用铁路运输|铁路公司|铺设铁路
rainbow	3	7427	n.	彩虹	书架	窗帘				'reinbәu	五彩缤纷的
rainforest	2	11383	n.	雨林	螺帽	台阶				'rein'fɔrist
rainy	3	7477	adj.	下雨的	无效的	微凉的				'reini	多雨的
raisin	2	8989	n.	葡萄干	小提琴	截面图				'reizn
rake	3	8861	n.	耙子	鞋跟	车票				reik	倾斜|掠过|搜索|斜度|浪子|耙|钱耙
rally	2	4619	n.	重振旗鼓	移动硬盘	售票窗口				'ræli	嘲笑|团结|恢复精神|挖苦|群众集会|跌停回升|重整旗鼓|集合
ramble	2	16774	n.	漫步	餐桌	灯笼				'ræmbl	漫游|漫谈|蔓延|闲逛于|随笔
ranch	2	4036	n.	大牧场	截面图	洗衣机				ræntʃ. rɑ:ntʃ	经营牧场
random	2	3619	n.	随意	台灯	石灰				'rændәm	任意的|胡乱地|胡乱的|随便的|随机|随机的
rank	3	2647	n.	等级	硬币	河床				ræŋk	列为|列队|十足的|归类于|恶臭的|把…分等|排|排列|横列|秩|粗俗的|茂密丛生的|队伍|阶级
rap	2	5303	n.	轻敲	灯笼	电源				ræp	交谈|使着迷|厉声说出|发敲击声|叱责|同情|常驻汇编程序|抢走|拍击|敲击|无价值的东西|责骂|资源分配处理器|随机存取程序
rapid	3	3029	adj.	迅速的	斜向的	含盐的				'ræpid	急促的|急流|陡的|飞快的
rapidity	2	23076	n.	迅速	夕阳	毛毯				rә'piditi	急速|速度
rapidly	3	2527	adv.	飞快地	横向地	分别地				'ræpidli	赶紧地|迅速地
rapture	2	16318	n.	兴高采烈	跨海大桥	移动硬盘				'ræptʃә	使狂喜|欢天喜地|狂喜|着迷
rare	3	1872	adj.	稀罕的	褶皱的	结实的				rєә	半熟的|珍奇的|稀薄的|罕有的|非常|非常好的
rarely	3	2271	adv.	很少地	快速地	悄悄地				'rєәli	罕有地
rascal	2	20319	n.	流氓	书签	窗框				'ræskl	坏蛋|恶棍|无赖|淘气鬼
rash	2	8937	adj.	轻率的	狭窄的	弯曲的				ræʃ	匆忙的|皮疹|鲁莽的
rat	3	3558	n.	鼠	鞋带	闪电				ræt	卑鄙的人|变节|变节者|弄蓬松|捕鼠|破坏者
rate	3	457	n.	比率	问号	车厢	the birth rate			reit	价格|估价|率|等级|被评价|认为|责骂|费用|速度|鉴定等级
rather	3	860	adv.	相当	分别	至今	rather difficult			'ræðә	宁可|稍微
rating	2	1819	n.	评分	鞋带	窗帘				'reitiŋ	等级|等级评定|责骂|额定功率
ratio	3	3088	n.	比	车灯	木椅				'reiʃәu	比例|比率
rattle	2	5452	v.	使嘎嘎响	涂抹颜料	剪断绳索				'rætl	喋喋不休|喋喋不休地说|喋喋不休的话|拨浪鼓|格格响|格格声
raw	3	2783	n.	擦伤处	小提琴	收音机				rɒ:	不成熟的|写后读|刺痛的|半成品|擦伤|擦掉皮的|未加工的|生疏的|生的|阴冷的
ray	3	4432	n.	光线	电源	螺帽				rei	光辉|射出光线|射线|放射|放射光线|显出|浮现|闪烁
razor	3	7444	n.	剃刀	温度	绿茶				'reizә	剃
reach	3	422	v.	到达	撕破	遮挡	reach the station			ri:tʃ	传到|伸出|伸出手|区域|岬|延伸|影响|流域|范围|达到
react	3	2666	v.	起反应	做记录	打瞌睡				ri'ækt	反攻|发生反应|应答|起作用
reaction	3	1409	n.	反应	螺帽	样本				ri'ækʃәn	反作用|反动
reactor	2	6317	n.	反应者	洗衣机	马蹄铁				ri'æktә	反应器|反应堆|反应釜|反应锅|电抗器
reader	3	1268	n.	读者	插座	样本				'ri:dә	文选|校对人|讲师|读物|阅读器|阅读程序
readily	3	4013	adv.	迅速地	意外地	分别地				'redili	乐意地|轻易地
reading	3	1581	n.	阅读	夕阳	小船				'ri:diŋ	知识|读物|阅读的
real	3	305	adj.	真实的	沉重的	密封的				'riәl	不动的|实在的|实数|实数的|实际的|现实|真正地|真的
realistic	2	3993	adj.	现实的	褶皱的	寒冷的				riә'listik	实在论的|现实主义的|逼真的
reality	3	1032	n.	现实	样本	草稿				ri'æliti	事实|实体|实在|实在存在的事物|实在性|逼真
realization	2	5579	n.	实现	沙漏	车厢				.riәlai'zeiʃәn	实得|现实化|领悟
realize	3	616	v.	意识到	做记录	打瞌睡	realize the danger			'riәlaiz	了解|使显得逼真|变卖|实现
realm	3	3911	n.	王国	年鉴	讲义				relm	领土|领域
reap	3	7589	v.	收割	借阅	奔跑				ri:p	得到报应|收获|获得
rear	3	4033	n.	后面	书签	岩浆				riә	举起|养育|后方|后方的|后面的|培养|暴跳|树立|栽种|背后|背面的|饲养|高耸
reasonable	3	2510	adj.	合理的	陡峭的	矮小的				'ri:znәbl	公道的|明理的|正当的|适当的
reassure	2	5411	v.	使…安心	倒车入库	剪断绳索				.ri:ә'ʃuә	使清除疑虑|再保险|向…再保证|重新保证
rebel	3	3776	n.	叛徒	书架	电源				'rebl	反叛者|反感|反抗|反抗的|抵抗|造反|造反的
rebellion	3	6331	n.	谋反	台阶	工资				ri'beljәn	反叛|反抗|叛乱|造反
rebuke	2	17270	n.	指责	草稿	列车				ri'bju:k	制止|斥责|谴责|非难
recall	3	1129	v.	回想	扎紧	颤动	recall an event			ri'kɒ:l	使恢复|召回|回忆|撤消|检索
receiver	3	3401	n.	接收器	垃圾桶	收音机				ri'si:vә	接受者|接待者|收信机|收款员
recent	3	567	adj.	最近的	矮小的	透明的				'ri:snt	新进的|最新的|近代的
recently	3	699	adv.	最近	暂时	非常				'ri:sntli
reception	3	3944	n.	接待	铅笔	车灯				ri'sepʃәn	感受|招待会|接受
recession	2	3576	n.	后退	索道	草原				ri'seʃәn	凹处|归还|衰退|退缩
recipe	2	2509	n.	食谱	水闸	窗帘				'resipi	取|处方|秘诀
recipient	2	3919	adj.	领受的	热闹的	透明的				ri'sipiәnt	容器|容易接受的|容纳者|感受性强的|领受者
reciprocal	2	10639	adj.	互惠的	平滑的	褶皱的				ri'siprәkl	互相起作用的事物|倒数|倒数的|彼此相反的|相互的|相等的
recite	3	6397	v.	背诵	校准	奔跑				ri'sait	叙述|朗读
reckless	2	8562	adj.	不介意的	带磁性的	半透明的				'reklis	不注意的|不顾后果的|大意的|粗心大意的|鲁莽的
reckon	2	8525	v.	计算	削弱	遮挡				'rekәn	估计|依赖|总计|数|料想|猜想|认为
reclaim	2	7452	v.	开垦	打印	缩短				ri'kleim	喊叫|回收|感化|抗议|改造|纠正
recognition	3	2441	n.	赞誉	夕阳	鼓槌				.rekәg'niʃәn	承认|认可|认得|认识|识别
recognize	3	779	v.	认出	缩短	染红				'rekәgnaiz	公认|具结|承认|认可|识别|赏识
recollect	3	17984	v.	回忆	点燃	减速				.rekә'lekt	回想|忆起
recommend	3	1688	v.	推荐	凝结	收割				.rekә'mend	介绍|使受欢迎|劝告|建议|托付
recommendation	3	2765	n.	推荐	船票	车厢				.rekәmen'deiʃәn	介绍|劝告|建议书|推荐信
reconcile	2	6560	v.	使和解	打瞌睡	做记录				'rekәnsail	使一致|使听从|使和谐|对帐|调停
recorder	3	6015	n.	记录员	调色板	马蹄铁				ri'kɒ:dә	宏录制器|录音机|记录器
recovery	3	2443	n.	恢复	车灯	工资				ri'kʌvәri	复原|痊愈|重获
recreation	3	5867	n.	娱乐	船票	车灯				.rekri'eiʃәn	休养|休息|再创造|消遣
recruit	3	3314	n.	新兵	座垫	样本				ri'kru:t	充实|复原|征募|征募新兵|得到补充|恢复|新会员|新手|补充|补给品
recruitment	2	6379	n.	新兵征召	冷却装置	移动硬盘				ri'kru:tmәnt	募集|复聪
rectangle	2	10058	n.	长方形	马蹄铁	调色板				'rektæŋgl	矩形
rectangular	2	9527	adj.	成直角的	可溶解的	半透明的				rek'tæŋgjulә	矩形的
rectify	2	14350	v.	订正	种植	加热				'rektifai	改正|整流|校正|矫正|精馏|调正
recur	2	13001	v.	复发	借阅	颤动				ri'kә:	再来|回到|循环|诉诸|采用|重现
recurrence	2	10768	n.	再现	灯泡	渔网				ri'kʌrәns	再发|再发生|反复|复发|循环
recycle	2	5806	v.	使再循环	倒车入库	剪断绳索				.ri:'saikl	再制|再循环|重新利用
reduction	3	2270	n.	减少	温度	台阶				ri'dʌkʃәn	变化|缩影|还原
redundant	2	12969	adj.	多余的	偷懒的	遮光的				ri'dʌndәnt	冗长的|过多的
reed	3	8359	n.	芦苇	铅笔	插座				ri:d	用小凸嵌线装饰|用芦苇盖|簧舌|纤弱的人|芦笛
reef	2	6352	n.	暗礁	车厢	沙漏				ri:f	礁|缩|缩帆
reel	3	7527	n.	卷轴	窗框	工资				ri:l	一卷|使旋转|卷|卷…于轴上|摇晃|旋转|盘|眩晕|纺车|绕|蹒跚|蹒跚地走|退缩
refer	3	1156	v.	提及	折返	凝结	refer to our work			ri'fә:	使求助于|咨询|归诸于|把…提交|提交|提到|查询|查阅|涉及
referee	2	8516	n.	仲裁人	收音机	马蹄铁				.refә'ri:	仲裁|裁判|裁判员|调解人
reference	3	1904	n.	参考	皮革	青苔				'refәrәns	参照|引用|索引|给…加上参考资料
refinery	2	9383	n.	精炼厂	小提琴	温度计				ri'fainәri	精炼厂炼糖厂
reflection	3	2757	n.	倒影	玫瑰	浓雾	a reflection in water	reflexion		ri'flekʃәn	反射|反折|反映|想法|映像|沉思|责难
reform	3	1112	n.	改革	索道	玻璃				ri'fɒ:m	改正|改过|改造|重整|革新
refrain	2	9029	n.	重复的话	售票窗口	冷却装置				ri'frein	克制|副歌|叠句|节制|避免
refresh	3	12356	v.	使清新	打瞌睡	做记录				ri'freʃ	使恢复|使生气蓬勃|刷新|吃点心|喝饮料|恢复精神|提起精神|重新整理
refreshment	3	14418	n.	点心	船票	草稿				ri'freʃmәnt	精神爽快|起提神作用的事物
refrigerator	3	4133	n.	电冰箱	调色板	指南针				ri'fridʒәreitә	冷冻机|冷藏库|致冷器
refuge	3	4616	n.	避难所	收音机	温度计				'refju:dʒ	安全地带|庇护|给予…庇护|躲避|避难
refugee	2	2599	n.	难民	玻璃	书签				.refju'dʒi:	流亡者|避难者
refusal	3	5933	n.	拒绝	样本	浓雾				ri'fju:zl	优先决定权|取舍权|推却|谢绝
refuse	3	1247	v.	拒绝	伸展	擦亮				ri'fju:z	废物|扔掉的|无用的|谢绝
refute	3	11103	v.	反驳	分装	伸展				ri'fju:t. ri:-	驳倒|驳斥
regard	3	2084	n.	关心	窗帘	课表				ri'gɑ:d	关系|和…有关|尊敬|注意|注视|看待|考虑|视为|问候
regarding	3	2153	prep.	关于	经过	比着				ri'gɑ:diŋ
regardless	3	2899	adj.	不管	干燥	耐热				ri'gɑ:dlis	不注意|不顾
regenerate	2	14883	v.	使再生	打瞌睡	做记录				ri'dʒenәreit	再生|再生的|新生|新生的|重写|重建|革新
regenerative	2	22864	adj.	再生的	矮小的	加厚的				ri'dʒenәreitiv	更新的|更生的
regime	2	1848	n.	政权	座垫	螺帽				rei'ʒi:m	体制|制度|当权期间|情态|政体|生活制度|社会制度
regiment	2	10298	n.	团	螺帽	样本				'redʒimәnt	严格管制|大量|组织|组编成团
region	3	793	n.	区域	闪电	毛毯				'ri:dʒәn	区|地区|地带|范围|领域
register	3	3173	n.	寄存器	小提琴	垃圾桶				'redʒistә	把…挂号|挂号|提示|注册|登记|登记簿|表达|记录
regret	3	4595	n.	遗憾	肩膀	青苔				ri'gret	为…感到遗憾|后悔|悔恨|惋惜|感到抱歉|懊悔|抱歉|歉意
regularity	2	12202	n.	规则性	小提琴	垃圾桶				.regju'læriti	匀整|正规|经常|规律性
regularly	3	2818	adv.	有规则地	直截了当	悄悄地				'regjulәli	一丝不苟地|正式地
regulation	3	1675	n.	规则	课表	年鉴				.regju'leiʃәn	管理|规章|调整|调节
rehearsal	3	5413	n.	预演	工资	铅笔				ri'hә:sl	列举事实|叙述|复述|排演|练习|详述
reign	3	7626	v.	为王	伸展	抛掷				rein	为君|当政|统治
reimburse	2	11893	v.	付还	传染	减速				.ri:im'bә:s	偿付|偿还|赔偿|赔还
rein	3	8629	n.	缰绳	讲义	浓雾				rein	以缰绳控制|勒住马|控制|支配|统治|驾驭
rejection	2	5003	n.	拒绝	鼓槌	插座				ri'dʒekʃәn	呕出物|抛弃|报废|拒收|被抛弃的东西|驳回
rejoice	3	10736	v.	使欢喜	做记录	打瞌睡				ri'dʒɒis	庆祝|欣喜|高兴
rejuvenate	2	18505	v.	使年轻	打瞌睡	做记录				ri'dʒu:vineit	使复原|使恢复精神|复原|返老还童
relate	3	1080	v.	有关联	打瞌睡	做记录	relate to the issue			ri'leit	使互相关联|叙述|有关|相处得好|符合|讲
relation	3	1118	n.	关系	玻璃	插座				ri'leiʃәn	亲戚|叙述|家属|故事|联系
relationship	3	486	n.	关系	卷轴	玻璃				ri'leiʃәnʃip	关联
relative	3	2428	n.	亲戚	餐桌	温度				'relәtiv	关系词|有关系的|比较的|相对的
relatively	3	1462	adv.	相对地	仓促地	意外地				'relәtivli	比较地|相关地|相当地
relativity	3	11500	n.	有关系	调色板	洗衣机				.relә'tiviti	相关性|相对性
relax	3	2861	v.	放松	卸货	打印				ri'læks	休养|休息|使休息|使松弛|使松懈|变从容|松弛|松懈|缓和
relay	2	8326	n.	驿马	石灰	岩浆				'ri:lei	中继|使接替|分程传递|接力|接力传送|替班|转播
release	3	1120	v.	发布	缩短	收割	release a report			ri'li:s	免除|发泄|发行|放弃|放松|版本|解除|让与|豁免|释放|释放证书
relegate	2	9699	v.	驱逐	计数	奔跑				'religeit	使降低地位|判流放刑|把…委托给|把…归类|流放
reliability	3	4202	n.	信度	石灰	玫瑰				ri.laiә'biliti	可靠性
reliance	3	6942	n.	信任	水闸	河床				ri'laiәns	信心|信赖|受信赖的人
relief	3	1812	n.	减轻	课表	插座				ri'li:f	安慰|换班|救济|浮雕|缓减|解除|调剂|起伏
relieve	3	3764	v.	减轻	颤动	眨眼				ri'li:v	使不单调|使免除|使得到调剂|使显著|呈鲜明突出|当替补投手|换…的班|救济|衬托|解除
religion	3	1383	n.	宗教	硬币	窗框				ri'lidʒәn	信仰|宗教信仰
religious	3	884	adj.	宗教性的	可溶解的	带磁性的				ri'lidʒәs	严谨的|修道士|出家人|宗教上的|虔诚的
rely	3	1857	v.	信赖	伸展	盘起				ri'lai	依赖|信任
remain	3	426	v.	仍然是	做记录	打瞌睡	remain calm			ri'mein	保持|停留|剩余|居住|继续|逗留
remainder	2	6805	n.	剩余物	小提琴	收音机				ri'meindә	余数|其他人|出售削价剩书的|削价出售|剩余的|残余
remains	3	5315	n.	剩余物	指南针	截面图				ri'meins	尸体|废墟|残余|遗体|遗骸
remark	3	3389	n.	评论	水闸	帆布				ri'mɑ:k	注意|注释|谈论
remarkable	3	2708	adj.	不平常的	折叠式的	带磁性的				ri'mɑ:kәbl	值得注意的|显著的
remind	3	1458	v.	提醒	搭建	扭动				ri'maind	使想起
remnant	2	6394	n.	剩余	石灰	电源				'remnәnt	剩余的|残余的|遗迹|零料
remote	3	2778	adj.	遥远的	斜向的	热闹的				ri'mәut	偏僻的|微少的|疏远的|远程|远程访问实用程序
removal	3	4711	n.	移动	玫瑰	索道				ri'mu:vl	切除|排除|移居|迁移|除去
remove	3	876	v.	移除	眨眼	削弱				ri'mu:v	删除|升级|开除|搬家|班级|移交|移动|调动|迁移|间距|除去
renaissance	2	11032	n.	复活	书架	座垫				ri'neisәns	复兴|文艺复兴|文艺复兴的
render	3	3537	v.	回报	翻译	订阅				'rendә	交纳|付给|反映|实施|打底|执行|提出|汇报|给予补偿|给于|致使|舍弃|表演|表示
renew	3	5526	v.	使更新	打瞌睡	做记录				ri'nju:	使恢复|修补|复兴|更新|继续|续借|补充|重新开始|重申|重订
renovation	2	7265	n.	革新	闪电	列车				.renәu'veiʃәn	修理|刷新|改建
rent	3	3433	n.	租金	绿茶	车灯				rent	出租|出租物|分裂|分裂的|房租|的过去式和过去分词|破裂处|破裂的|租出|租用|裂缝
repay	2	7971	v.	偿还	延误	打印				ri'pei	报复|报答
repeal	2	9535	n.	废止	问号	课表				ri'pi:l	撤消|放弃
repeat	3	1602	v.	重复	减速	加热				ri'pi:t	使再现|反复|复制|复述|重做
repeatedly	3	3245	adv.	重复地	横向地	分别地				ri'pi:tidli	再三地
repel	2	11198	v.	逐退	旋转	擦干				ri'pel	使厌恶|抗御|抵制|相互排斥
repent	3	16583	v.	后悔	敲门	点燃				ri'pent	匍匐生根的|忏悔|懊悔
repertoire	2	7784	n.	全部剧目	售票窗口	移动硬盘				'repәtwɑ:	全部作品|全部技能|全部节目
repetition	3	5821	n.	重复	绿茶	岩浆				.repi'tiʃәn	副本|反复|复制品|循环|背诵
replacement	2	3656	n.	归还	鞋跟	闪电				ri'pleismәnt	代替者|复位|更换|置换
reply	3	2219	n.	答复	列车	问号				ri'plai	反响|回击|回答|答辩
reporter	3	1286	n.	记者	讲义	书架				ri'pɒ:tә	报告者|指示器
representation	2	2908	n.	表示法	收音机	垃圾桶				.reprizen'teiʃәn	代表|表现|表示法指定|陈述
representative	3	1976	n.	代表	温度	小船				.repri'zentәtiv	代理的|代表的|代议制的|众议员|典型|典型的|描写的|表现的
reproach	3	18288	n.	责备	书签	岩浆				ri'prәutʃ	使丢脸|申斥|耻辱
reproduce	3	4987	v.	繁殖	延误	填满				.ri:prә'dju:s	再生|复制|生殖
reproduction	2	5658	n.	再现	小船	绿茶				.ri:prә'dʌkʃәn	复制|复制品|复现|生殖|繁殖
reptile	2	10530	n.	爬行动物	售票窗口	跨海大桥				'reptail	卑鄙的|卑鄙的人|爬虫|爬虫类的|爬行的
republic	3	3709	n.	共和国	截面图	垃圾桶				ri'pʌblik	共和政体|团体|界
republican	3	594	n.	共和主义者	跨海大桥	移动硬盘				ri'pʌblikәn	共和主义的|共和党员|共和国的|共和政体的
reputation	3	2411	n.	名誉	车厢	讲义				.repju'teiʃәn	公认证据|名声|声望
requirement	3	1885	n.	需求	河床	夕阳				ri'kwaiәmәnt	合同要求|必要条件|要求
requisite	2	12141	n.	必需品	调色板	小提琴				'rekwizit	必要物品|必要的|要素|需要的
rescue	3	3815	n.	援救	索道	书架				'reskju:	救出|营救|解救
research	3	362	n.	研究	浓雾	皮革				ri'sә:tʃ	考察|调查
researcher	3	1177	n.	研究人员	跨海大桥	移动硬盘				ri:'sә:tʃә
resemblance	2	7553	n.	相似处	小提琴	收音机				ri'zemblәns	类似|肖像
resemble	3	3058	v.	相似	借阅	猜测				ri'zembl	类似
resent	2	6430	v.	愤恨	敲门	褪色				ri'zent	怨恨|憎恶
resentment	2	5813	n.	怨恨	夕阳	电源				ri'zentmәnt	愤恨
reservation	3	3046	n.	保留	肩膀	书签				.rezә'veiʃәn	保留品|保留地|权益保留|预定|预约
reservoir	3	5907	n.	水库	青苔	绿茶		reservior		'rezәvwɑ:	储藏|贮备|贮水池|贮藏处
reside	2	5284	v.	住	翻译	校准				ri'zaid	居住|居留|属于
residence	3	3766	n.	住宅	车灯	毛毯				'rezidәns	住房|居住期间|居留|驻扎
resident	3	1254	n.	居民	工资	肩膀				'rezidәnt	定居的|居住者|居留的|常驻程序|留鸟
residential	2	3828	adj.	住宅的	发亮的	破旧的				.rezi'denʃәl	与居住有关的|居所的|房产的|有关居住的|适于居住的
residual	2	7792	adj.	残渣的	斜向的	潮湿的				'rezidju:l	余数|剩余|剩余的|残渣
resign	3	3390	v.	辞职	订阅	收割				ri'zain	使顺从|屈从|放弃
resignation	3	5762	n.	辞职	餐桌	卷轴				.rezig'neiʃәn	听从|辞呈
resistance	3	2226	n.	抵抗力	截面图	小提琴				ri'zistәns	反抗|抗性|抗药性|抵抗|电阻|耐力|阻力
resistant	3	6664	n.	抵抗者	调色板	指南针				ri'zistәnt	反抗的|反抗者|抵抗的|耐…的
resolute	2	14975	n.	果断的人	冷却装置	跨海大桥				'rezәlu:t	刚毅的|坚决的|毅然的
resolution	3	1968	n.	分辨率	指南针	截面图	screen resolution			.rezә'lu:ʃәn	决定|决心|决议|分解|图形分辨率|坚定|消除|解析|解答
resonance	2	7935	n.	共鸣	灯泡	鞋带				'rezәnәns	共振|反响|回声|谐振
resort	3	2684	n.	度假胜地	售票窗口	移动硬盘				ri'zɒ:t	凭借|常去|常去之地|手段|诉诸
respect	3	1554	n.	尊敬	绿茶	螺帽				ri'spekt	尊重|注意|遵守|问候
respectable	2	7353	adj.	值得尊重的	半透明的	折叠式的				ri'spektәbl	人格高尚的|品格高尚的人|相当数量的
respectful	3	8374	adj.	表示尊敬的	折叠式的	半透明的				ri'spektful	有礼貌的|谦恭的
respective	3	5883	adj.	分别的	光滑的	弯曲的				ri'spektiv	各自的
respectively	3	3726	adv.	各自地	偶然地	意外地				ri'spektivli	个别地|分别地|独自地
respond	3	920	v.	回应	缩短	伸展				ri'spɒnd	以…回答|响应|回报|回答|承担责任|有反应
response	3	725	n.	反应	夕阳	草原				ri'spɒns	响应|回答|应答
responsibility	3	1067	n.	责任	帆布	鼓槌				ri.spɒnsә'biliti	可靠性|职责|负担
restless	3	7303	adj.	不安静的	半透明的	折叠式的				'restlis	不宁的|休息不充分的|慌张的
restrain	3	6825	v.	抑制	收割	凝结				ri'strein	制止|束缚|遏制|阻止
restraint	3	5419	n.	抑制	书架	玫瑰				ri'streint	克制|拘束|束缚|约束
restriction	3	3127	n.	限制	船票	电源				ri'strikʃәn	约束|限定
result	3	354	n.	结果	岩浆	肩膀				ri'zʌlt	产生|成绩|答案|致使
resultant	2	14064	adj.	结果的	潮湿的	灰白的				ri'zʌltәnt	合力|合成的|生成物|结果
resume	3	3780	v.	重新开始	涂抹颜料	追踪来源				ri'zju:m	个人简历|再开始|取回|恢复|摘要|继续执行
retail	3	3479	n.	零售	课表	螺帽				'ri:teil	传播|详述|零售的
retard	2	17082	n.	阻止	书架	浓雾				ri'tɑ:d	使减速|减速|妨碍|延迟
retell	3	19549	v.	再讲	弯腰	褪色				ri:'tel	重复|重说
retention	2	6542	n.	保持	书架	索道				ri'tenʃәn	保持力|保留|保留物|保贸|停滞|固位|留置|记忆
retire	3	2301	n.	隐居	船票	工资				ri'taiә	使…撤退|引退|撤退|辞退|退休|退却|退去|退役
retirement	2	2442	n.	退休	肩膀	木椅				ri'taiәmәnt	报废|撤退|退股|隐居
retort	2	13847	n.	反驳	毛毯	玫瑰				ri'tɒ:t	反击|回嘴|曲颈甑|蒸馏|蒸馏器|顶嘴
retreat	3	4787	n.	休息寓所	售票窗口	跨海大桥				ri'tri:t	向后倾|撤退|退|退避|隐居|隐退
retrieve	3	4952	v.	取回	弯腰	延误				ri'tri:v	回忆|弥补|恢复|找回猎物|挽回|救险球|检索|补偿
retrospect	2	8344	n.	回顾	玻璃	卷轴				'retrәspekt	回溯|追忆
reunion	2	6067	n.	团圆	螺帽	样本				ri:'ju:njәn	再连合|复连|重聚
revelation	2	4184	n.	揭露	月票	玫瑰				.revi'leiʃәn	发觉|启示|泄露|默示
revenge	3	5280	n.	报仇	索道	小船				ri'vendʒ	复仇|报复
revenue	3	1681	n.	收入	样本	电源				'revinju:	岁入|税务局|税收
review	3	1384	v.	回顾	颤动	溶解	review the facts			ri'vju:	再检察|写评论|复习|复习功课|复审|检讨|检阅|温习|评论
revision	2	5994	n.	校订	船票	皮革				ri'viʒәn	修正|修订本|修订版
revive	2	5278	v.	使苏醒	打瞌睡	做记录				ri'vaiv	使复兴|使振奋|回想起|复兴|复活|恢复精神|苏醒|重播
revolt	3	8955	n.	叛乱	样本	草稿				ri'vәult	使反感|使恶心|厌恶|反感|反抗|起义
revolution	3	2753	n.	革命	台阶	铅笔				.revә'lu:ʃәn	回转|大变革|循环|旋转|转数
revolutionary	3	4014	n.	革命者	截面图	收音机				.revә'lu:ʃәnәri	革命党人|革命性的|革命的
revolve	2	7394	v.	旋转	翻译	削弱				ri'vɒlv	反复考虑|循环出现
reward	3	3392	n.	报酬	插座	窗框				ri'wɒ:d	奖赏|给…应有报应|赏金|酬谢
rhythm	3	3280	n.	旋律	草原	帆布				'riðәm	匀称|张弛节律|节奏|节律|韵律
rib	3	4568	n.	肋骨	浓雾	草原				rib	戏弄|笑话|肋状物|装肋状物于
ribbon	3	4838	n.	缎带	绿茶	课表				'ribәn	带状条|带状物|形成带状|把…撕成条状|格式栏|用丝带装饰|色带
rid	3	3041	v.	免除	打印	收割				rid	以…清除|使摆脱|使获自由|摆脱|清除
riddle	3	11712	n.	谜	河床	帆布				'ridl	充满于|出谜|寻根究底地检验|筛|粗筛|给…出谜|解谜|谜语
rider	3	3824	n.	骑手	灯泡	样本				'raidә	扶手|游码|附件
ridge	3	4853	n.	脊	鼓槌	车厢				ridʒ	山脉|山脊|嵴|棱线
ridicule	2	10051	n.	嘲笑	船票	窗框				'ridikju:l	嘲弄|愚弄|笑柄
ridiculous	3	4043	adj.	荒谬的	光滑的	生锈的				ri'dikjulәs	可笑的
rifle	3	3065	n.	来复枪	小提琴	截面图				'raifl	抢夺|步枪|用步枪射击|迅速翻查
rig	2	8285	n.	装备	鼓槌	车厢				rig	垄断|帆装|操纵|给船装帆|装扮|装配
rigorous	2	6606	adj.	严厉的	灰白的	加厚的				'rigәrәs	严密的|严格的|严酷的|精确的|苛刻的
rim	2	4602	n.	边	书架	台阶				rim	为…装边|形成边缘|框|轮缘|镶边
rinse	2	7024	n.	清洗	电源	书签				rins	以清水冲洗|染发|染发剂|漂清|漱|被漂净
riot	2	4848	n.	暴动	车票	草稿				'raiәt	发动|喧闹|挥霍|放纵|放荡|浪费|纵情
rip	2	3572	n.	裂痕	座垫	帆布				rip	劈|巨浪|扯|拉裂|撕|浪子|猛冲|破绽|被拉开|裂开
ripe	3	6068	adj.	成熟的	潮湿的	静止的				raip	成年的|熟练的
ripen	3	14750	v.	使成熟	做记录	打瞌睡				'raipәn	成熟
ripple	2	8123	n.	涟波	座垫	皮革				'ripl	使起涟漪|波纹|涟漪|粗钢梳|起微波|起潺潺声
rise	3	727	v.	上升	擦亮	敲门	prices may rise			raiz	上涨|使飞起|出现|升起|升高|增加|增长|浮现|起义|起立|起身|高地|高耸
risk	3	650	n.	风险	问号	索道				risk	保险额|冒…的危险|冒险|冒险干|危险
ritual	2	3404	n.	仪式	问号	渔网				'ritʃuәl	仪式的|依仪式进行的|典礼|宗教仪式
rival	3	4346	n.	对手	闪电	餐桌				'raivl	竞争的|竞争者
roam	2	6175	v.	漫游	弯腰	扭动				rәum	徜徉|漫步|闲逛
roar	3	5275	n.	吼	灯泡	肩膀				rɒ:	使轰鸣|叫喊|呼喊|咆哮|喧闹|大声说出|轰鸣
roast	3	7679	n.	烤肉	船票	玫瑰				rәust	嘲笑|炙|烘烤|烘烤的|烘焙|烤|烤过的
rob	3	5071	v.	抢夺	卸货	擦干				rɒb	剥夺|抢掠
robber	3	9557	n.	强盗	小船	问号				'rɒbә	盗贼
robbery	3	6012	n.	抢掠	木椅	书签				'rɒbәri	劫掠|强盗|抢劫|抢夺
robe	3	5241	n.	宽松长袍	冷却装置	移动硬盘				rәub	披肩|礼服|穿长袍|覆盖物
robot	3	4523	n.	机械人	温度计	调色板				'rәubәt	机器人|机械般工作的人|自动机|自动机械
robust	2	6419	adj.	健康的	浑浊的	偷懒的				rәu'bʌst	健壮性|坚定的|强健的|粗野的|要用力气的
rock	3	869	n.	岩石	河床	书架				rɒk	使动摇|使摇晃|基石|岩礁|摇|摇动|摇摆|摇滚乐|暗礁|石头
rocket	3	4094	n.	火箭	青苔	石灰				'rɒkit	急升|烟火|猛涨|用火箭运载|飞驰
rod	3	4575	n.	竿	皮革	渔网				rɒd	小枝|棒|笞鞭
role	3	451	n.	角色	课表	石灰	play a role			rәul	任务|作用|功用|职责
roll	3	1249	v.	滚动	缩短	借阅	roll down a hill			rәul	使滚动|卷|压路机|名单|案卷|滚|绕|起伏|飘流
roller	3	6161	n.	滚筒	灯笼	绿茶				'rәulә	压路机|托辊|滚柱|滚轴
Roman	3	3507	n.	罗马人	指南针	温度计				'rәumәn	罗马人的|罗马的
romance	2	4016	n.	冒险故事	售票窗口	移动硬盘				rәu'mæns	传奇文学|作空想|写传奇|浪漫史|虚构
romantic	3	3135	adj.	浪漫的	偷懒的	陡峭的				rәu'mæntik	传奇性的|夸大的|浪漫派的|空想的|风流的
roof	3	2135	n.	屋顶	温度	绿茶				ru:f	室顶|给…盖屋顶|遮蔽
rooster	2	11564	n.	公鸡	渔网	书架				'ru:stә	栖息的鸟|炉篦
root	3	1734	n.	根	硬币	石灰				ru:t	使固定|使扎根|固定|基础|寻找|底部|捧场|搜出|支持|根本|根源|根除|源于|生根|用鼻拱|用鼻拱土|肃清
rope	3	3309	n.	绳	沙漏	渔网				rәup	以绳将…系住|决窍|圈起|拧成绳状|捆|粗绳|索|绑|绞索|缚
rose	3	23633	n.	玫瑰	课表	石灰				rәuz	使成玫瑰色|玫瑰色|玫瑰色的|玫瑰花的|的过去式|蔷薇
rot	3	9603	n.	腐烂	讲义	车票				rɒt	使堕落|使腐朽|使腐烂|堕落|憔悴|烂|腐蚀|败坏
rotary	3	12580	adj.	旋转的	潮湿的	狭窄的				'rәutәri	旋转式机器|轮流的
rotate	3	5483	adj.	辐状的	破旧的	加厚的				'rәuteit	使旋转|使转动|使轮流|循环|旋转
rotation	3	5230	n.	旋转	鞋带	列车				rәu'teiʃәn	循环|轮流
rotten	3	8385	adj.	腐烂的	破旧的	潮湿的				'rɒtn	堕落的|恶臭的|虚弱的|风化的
rough	3	2627	n.	粗糙的东西	售票窗口	冷却装置				rʌf	使不平|使粗糙|使蓬乱|变粗糙|大致的|对…动粗|暴徒|暴风雨的|未加工品|梗概|毛坯|简陋的|粗制|粗暴地|粗暴对待|粗暴的|粗糙地|粗糙的|艰难|艰难的|草图|草拟|草率的|蓬乱的
roughly	3	2657	adv.	概略地	悄悄地	快速地				'rʌfli	粗暴地|粗糙地
roundabout	2	21821	adj.	迂回的	酸甜的	破旧的				'raundә.baut	委婉的|迂回路线
rouse	3	10921	n.	觉醒	灯泡	绿茶				rauz	使振奋|唤醒|奋起|干杯|惊起|激动|醒来|鼓舞
routine	3	2585	n.	常规	青苔	工资				ru:'ti:n	例程|例行公事|常规的|惯例|日常工作|日常的
row	3	1843	n.	排	工资	铅笔				rәu. rau	争吵|使成排|划|划动|划船|参加|吵闹|痛骂|行|街道
royal	3	4306	n.	王室	书架	列车				'rɒiәl	庄严的|王室的|皇家的|皇族|盛大的
royalty	2	6908	n.	皇室	渔网	肩膀				'rɒiәlti	使用税|使用费|庄严|特权阶层|特许权|王族成员|王权
rub	3	2875	n.	摩擦	水闸	书签				rʌb	困难|惹怒|搓|擦|擦破|磨损处|障碍
rubber	3	4791	n.	橡皮	螺帽	电源				'rʌbә	做摩擦动作的人|决胜盘|按摩师|橡胶|涂橡胶于|用橡胶制造
rubbish	3	14955	n.	废物	浓雾	鞋带				'rʌbiʃ	垃圾|胡说
ruby	2	37798	n.	红宝石	指南针	温度计				'ru:bi	使带红宝石色|深红色|深红色的|红宝石色的
rude	3	6718	adj.	粗鲁无礼的	半透明的	可溶解的				ru:d	原始的|大略的|崎岖不平的|未开化的|狂暴的|粗暴的|粗陋的
rug	3	5095	n.	小块地毯	冷却装置	跨海大桥				rʌg	揭露某人
ruin	3	4197	n.	毁灭	夕阳	车票				ruin	使毁灭|使破产|堕落|废墟|推翻|毁坏|破产|破坏|衰败
rule	3	633	n.	规则	帆布	样本				ru:l	控制|支配|标准|水线|破折号|章程|管理|管辖|统治|裁决|裁定|规定|规律|铅线
ruler	3	5552	n.	统治者	截面图	垃圾桶				'ru:lә	划线板|尺|标尺|直尺|管理者
rumour	3	3495	n.	谣言	草原	木椅				'ru:mә	传闻|谣传
runner	3	4214	n.	跑步者	收音机	垃圾桶				'rʌnә	压碎机|操作者|滑槽|碾碎机|赛跑者|走私船|送信人
rupture	2	13956	n.	破裂	温度	讲义				'rʌptʃә	不和|决裂|断裂|裂开
rural	3	2006	adj.	乡下的	密封的	褶皱的				'ruәrәl	乡村的|乡村风味的|农村的|有关农业的|田园的
rush	3	1956	v.	冲向	旋转	凝结	rush toward the exit			rʌʃ	使冲|冲|冲进|匆促|匆促行事|匆忙地做|奔|急流|涌现|灯心草|用灯心草做|突袭|紧急的|赶紧|闯|飞跃
rust	3	10260	n.	锈	浓雾	铅笔				rʌst	使生锈|生锈|腐蚀|衰退
rusty	3	9614	adj.	生锈的	无效的	酸甜的				'rʌsti	生疏的|腐烂的|腐蚀的|锈色的|顽固的
ruthless	2	9398	adj.	无情的	直线的	浑浊的				'ru:θlis	彻底的|残忍的|毫不留情的
sack	3	4467	n.	麻布袋	垃圾桶	调色板				sæk	把…装入袋|洗劫
sacred	3	3338	adj.	神圣的	热闹的	刺耳的				'seikrid	不可侵犯的|庄严的|献给上帝的|祭祀的
sacrifice	3	4068	n.	牺牲	船票	绿茶				'sækrifais	供奉|献祭|祭品|祭祀|贱卖
saddle	3	6217	n.	鞍	渔网	草稿				'sædl	使负担|装以马鞍|跨上马鞍|车座|鞍状物|马鞍
sadly	3	5717	adv.	悲痛地	仓促地	偶然地				'sædli	悲伤地|悲惨地|说来遗憾
sadness	3	5506	n.	悲哀	肩膀	电源				'sædnis	悲伤
safe	3	1058	adj.	安全的	浑浊的	刺耳的	a safe route			seif	保险箱|冷藏室|可靠的|平安的|有把握的|稳健的
safeguard	2	9121	n.	保卫	玫瑰	窗框				'seifgɑ:d	保护|保护措施|防护设施
safely	3	4266	adv.	安全地	意外地	分别地				'seifli	确实地
safety	3	1132	n.	安全	讲义	玫瑰				'seifti	保安设备|保护|保险|平安|防护
sail	3	4124	n.	帆	鞋带	车厢				seil	启航|帆状物|帆船|张帆而行|篷|航程|航行|航行于|驾船
sailor	3	5030	n.	水手	样本	电源				'seilә	海员|船员
Saint	3	4582	n.	圣徒	索道	年鉴				seint	圣人|神圣的|自动积分程序符号
sake	3	3325	n.	目的	车票	绿茶				seik	理由|缘故
salad	3	2773	n.	色拉	鞋跟	闪电				'sælәd
salary	3	2455	n.	薪水	课表	温度				'sælәri	给…加薪
sale	3	2234	n.	出售	列车	铅笔				seil	卖|廉价出售|拍卖|销售|销售额
salesman	3	5573	n.	售货员	收音机	马蹄铁				'seilzmәn	店员|推销员
salmon	2	3406	n.	鲑鱼	草原	水闸				'sæmәn	大麻哈鱼|鲑
salt	3	1571	n.	盐	车灯	书架				sɒ:lt	刺激|加盐于|含盐的|咸的|用盐腌|辛辣的|风趣|风趣的
salute	3	8974	v.	行礼	颤动	擦亮				sә'lu:t	向…致意|招呼|放礼炮|敬礼|礼炮|致意|赞扬|迎接|问候
salvation	2	5519	n.	拯救	玫瑰	课表				sæl'veiʃә	救世|救助
sample	3	1311	n.	样品	船票	螺帽				'sæmpl	字样|尝试|抽样|样本|示例|范例
sanction	2	3217	n.	核准	灯泡	铅笔				'sæŋkʃәn	制定制裁规则|制裁|同意|处罚|约束力|认可
sand	3	2205	n.	沙	列车	毛毯				sænd	以沙掩盖|光阴|撒沙|沙子|沙滩|生涯
sandwich	3	3529	n.	三明治	洗衣机	垃圾桶				'sændwitʃ	夹入|夹层板|夹心面包|把…制成三明治|插入
sandy	3	6261	adj.	沙的	干燥	耐磨				'sændi	多沙的|沙地的
sardine	2	15458	n.	沙丁鱼	收音机	指南针				sɑ:'di:n
satellite	3	2632	n.	人造卫星	跨海大桥	冷却装置				'sætlait	伴行静脉|卫星|陪病部|陪静脉|随体
satisfaction	3	2779	n.	满足	船票	索道				.sætis'fækʃәn	偿还|快事|报仇的机会|满意|赎回|赎罪|赔偿
satisfactorily	2	17786	adv.	令人满意地	直截了当	横向地				.sætis'fæktәrili
satisfactory	3	8301	adj.	满意的	昂贵的	含盐的				.sætis'fæktәri	令人满意的|令当事人满意的|充分的|赎罪的
satisfy	3	3001	v.	使满意	做记录	打瞌睡				'sætisfai	令人满意|使确信|替人赎罪|满足|符合|赔偿
saturate	2	11157	v.	使渗透	做记录	打瞌睡				'sætʃәreit	使充满|使饱和|浸透|浸透的|深颜色的|饱和化合物|饱和度高的|饱和脂肪酸
saturation	2	13581	n.	饱和	岩浆	食堂				.sætʃә'reiʃәn	浸透|渗透|色饱和度|饱和度
Saturn	2	20428	n.	土星	卷轴	书架				'sætәn
sauce	3	2289	n.	酱油	工资	夕阳				sɒ:s	使增加趣味|给…调味|调味汁|酱
saucer	3	10769	n.	茶碟	灯泡	工资				'sɒ:sә	碟|茶托
sausage	3	6199	n.	香肠	鞋跟	闪电				'sɒsidʒ	腊肠
savage	2	10011	adj.	未开化的	可溶解的	半透明的				'sævidʒ	凶猛攻击|原始人|原始的|无礼的|未开发的|残酷的|用暴力对付|粗鲁人|粗鲁的|野蛮的
save	3	735	v.	节省	撕破	点燃	save time			seiv	保存|保留|储蓄|挽救|救球|解救|除…之外
saving	3	2193	n.	存款	船票	水闸				'seiviŋ	保留的|挽救|搭救的|节约|节约的|补偿的|除…之外
saw	3	7433	n.	锯子	索道	鼓槌				sɒ:	拉锯|来回移动|的过去式|移动|谚语|锯|锯开
scale	3	1223	n.	规模	台阶	渔网	the scale of the project			skeil	使生垢|依比例决定|刮鳞|刻度|剥落|天平|攀登|数值范围|比例|比例尺|测量|生水垢|秤|积垢|等级|绘制|衡量|过秤|重量为|鳞
scan	3	4031	n.	审视	皮革	月票				skæn	扫描|押韵|标出格律|浏览|细查|细看|编码与分析系统|网络软件目录|详细调查
scandal	3	3052	n.	丑闻	窗框	木椅				'skændәl	丑事|中伤|反感|干丑事的人|流言蜚语|耻辱
scar	3	5026	n.	疤痕	车灯	鞋带				skɑ:	伤痕|使有伤痕|悬崖|愈合|痊愈|结疤
scarcely	3	6981	adv.	简直不	意外地	快速地				'skɑ:sli	一定不|仅仅
scarcity	2	9799	n.	缺乏	车票	座垫				'skɑ:siti	不足|缺少
scare	3	3807	n.	惊吓	小船	硬币				skєә	使恐慌|受惊|恐慌
scarf	3	6140	n.	围巾	青苔	问号				skɑ:f	头巾|嵌接|用围巾围|领巾|领带
scarlet	2	10320	n.	猩红色	马蹄铁	指南针				'skɑ:lit	红衣|绯红色|绯红色的|鲜红色的
scatter	3	3754	n.	消散	年鉴	工资				'skætә	使分散|使消散|分散|撒|散射|散布|散播|散点图|酒馆
scene	3	738	n.	场景	课表	小船	a movie scene			si:n	发生地点|场|布景|情景|景色|现场|道具|镜头
scenery	3	8152	n.	风景	树叶	月票				'si:nәri	景色|舞台布景
scent	3	4460	n.	气味	沙漏	座垫				sent	使充满气味|发出气味|发觉|嗅|嗅猎|嗅觉|痕迹|线索|踪迹|闻出|香味|香水
sceptical	2	37694	adj.	怀疑论的	半透明的	不均匀的				'skeptikl	怀疑的
scheme	3	3007	n.	方案	灯泡	皮革				ski:m	图解|图谋|策划|系统|组合|计划|设计|诡计|阴谋
scholar	3	2101	n.	学者	温度	车厢				'skɒlә	奖学金获得者|学习者|有文化者
scholarship	3	3044	n.	学问	台灯	渔网				'skɒlәʃip	奖学金|学术成就
scientific	3	1605	adj.	科学的	密封的	透明的				.saiәn'tifik	科学记数法|符合科学规律的|系统的
scientist	3	1057	n.	科学家	温度计	调色板				'saiәntist
scissors	3	8906	n.	剪刀	台阶	卷轴				'sizәz	剪
scoff	2	11015	n.	嘲笑	硬币	贝壳				skɒf	嘲弄|愚弄|狼吞虎咽地吃|笑柄|贪吃|食品
scold	3	10246	n.	好骂街的人	移动硬盘	冷却装置				skәuld	责骂
scope	3	3107	n.	范围	绿茶	卷轴				skәup	作用域|导弹射程|广度|机会|眼界|观察仪器
scorch	2	14072	n.	烧焦	贝壳	沙漏				skɒ:tʃ	拷焦|枯萎|讽刺
score	3	1070	n.	得分	车票	小船				skɒ:	乐谱|二十个|划线|刻划|刻痕|大量|帐目|把…记下|抓痕|终点线|获得|记分|评价|起跑线
scorn	3	11935	n.	轻蔑	沙漏	草原				skɒ:n	不屑做|嘲笑|藐视|被嘲弄的人
scout	3	7109	n.	守候	绿茶	书架				skaut	侦察|侦察员|侦察机|发现|嘲弄|嘲笑|巡视|搜索|监视|跟踪
scramble	2	4326	n.	攀缘	岩浆	书架				'skræmbl	争夺|使混杂|匆忙|扰乱|抢夺|拼凑|攀登|杂乱蔓延|混乱|爬行|紧急起飞
scrap	2	5594	n.	碎片	沙漏	玫瑰				skræp	互相殴打|些微|吵架|废弃的|扔弃|拆毁|敲碎|残余物|片断|铁屑|零碎拼凑成的
scrape	3	5494	n.	刮	座垫	课表				skreip	刮出刺耳声|刮掉|刮擦声|困境|挖|挖成|擦|擦伤|擦掉|擦痕|积蓄
scratch	3	4644	n.	抓痕	石灰	车灯				skrætʃ	乱写|乱涂|凑合的|刮|刮擦声|勉强糊口|勾抹掉|发刮擦声|打草稿用的|抓|挖出|搔|擦|擦伤|擦除|碰巧的|起跑线|零分
scream	3	2118	n.	尖叫声	垃圾桶	小提琴				skri:m	令人震惊|大叫大嚷着要求|大笑|尖叫|尖叫着说|尖啸
screen	3	1252	n.	屏幕	餐桌	鞋带				skri:n	屏蔽|屏风|幕|拍摄|拍电影|掩护|掩蔽|掩蔽物|放映|甄别|筛|筛子|筛选|银幕
screw	3	4750	n.	螺旋	硬币	电源				skru:	加强|勒索|压榨|吝啬鬼|扭紧|拧|旋|螺旋桨|螺杆|螺钉|调节|转动
script	2	3286	n.	手迹	工资	草原				skript	小型程序|手写体|手稿|改编为演出本|正本
scripture	2	9225	n.	圣经	树叶	书架				'skriptʃә	圣经的一句|圣经的一节|铭文
scrub	2	7546	n.	用力擦洗	冷却装置	售票窗口				skrʌb	临时凑合的|摩擦|擦掉|擦洗干净|次等的|渺小之物|矮人|矮小的|矮树|进行手臂消毒|非正规球队的
scrutiny	2	4964	n.	细看	木椅	电源				'skru:tini	仔细检查|复查|监视|评核|选票检查
sculpture	2	3427	n.	雕刻	书架	毛毯				'skʌlptʃә	当雕刻师|雕塑
seal	3	4021	n.	印章	岩浆	皮革				si:l	保证|封条|封蜡|封闭|批准|标志|海豹|海豹皮|火漆|猎海豹|玺|盖印|盖章|象征
seam	2	8135	n.	缝合线	指南针	垃圾桶				si:m	伤疤|使留下伤痕|发生裂痕|接合|接缝|焊合|线缝|缝合|衔接口|裂开
seaman	3	17406	n.	船员	河床	窗框				'si:mәn	水兵|水手|海员|精通海事者
seaport	3	21035	n.	海港	贝壳	索道				'si:pɒ:t	港口城市
search	3	1500	n.	搜寻	灯泡	问号				sә:tʃ	探求|搜查|搜索|查究|调查|路径检索程序
seaside	2	12240	adj.	海边的	静止的	直线的				'si:said	海滨|海滨的
second-hand	2		adj.	二手的	浑浊的	偷懒的				'sekәnd'hænd	传来的|半新的|旧的|旧货|旧货的|用过的|第二手的|间接的
secondary	3	3455	adj.	中级的	遮光的	斜向的				'sekәndәri	中等的|从属的|次要的|第二|第二的|辅助的
secondly	3	6891	adv.	第二	早先	悄然				'sekәndli	其次
secret	3	1868	n.	秘密	沙漏	座垫				'si:krit	偏僻的|暗中的|机密|极机密的|神秘的|秘密的|秘方|秘诀|隐蔽的
section	3	818	n.	部分	灯笼	贝壳	the final section			'sekʃәn	区|区域|区段|处|截面|扇区|把…分段|把…切片|科|节|被切成片
sector	2	1974	n.	领域	灯笼	渔网	the energy sector			'sektә	函数尺|区段|扇区|扇形|扇面|把…分成扇形|段|象限仪|部分|部门
security	3	661	n.	安全	座垫	肩膀	airport security			si'kjuriti	保安|保密性|保证金|可靠性|安全性|安全检查程序|抵押品|担保人|防护物
sedentary	2	13725	adj.	久坐的	热闹的	破旧的				'sedәntәri	坐式的|坐惯的|定栖的|静坐的
seed	3	1919	n.	种子	鼓槌	玻璃				si:d	催…发育|在…播种|子孙|播种|籽|精液|结实|脱…籽|萌芽
seemingly	2	3541	adv.	看来似乎	直截了当	仓促地				'si:miŋli	表面上看来
segment	3	2922	n.	片段	木椅	水闸				'segmәnt	分割|分节|分裂|段|部分
segregate	2	12370	adj.	分离的	油腻的	加厚的				'segrigeit	使分离|使隔离|分凝|分离|被隔离的|隔离
seize	3	3230	v.	抓住	凝结	眨眼				si:z	俘获|利用|扣押|掌握|没收|突然抓住|逮捕
seldom	3	4878	adj.	不常的	潮湿的	含盐的				'seldәm	不常|很少|稀少的
selection	3	2133	n.	选择	肩膀	硬币				si'lekʃәn	淘汰|精选品|选文
self	3	2162	n.	自己	玻璃	灯泡				self	使自花授精|使近亲繁殖|同一的|本人|本性|本质|私心|自我|自花授精
selfish	3	7386	adj.	自私的	酸甜的	昂贵的				'selfiʃ	利己主义的|自我中心的
seller	3	4908	n.	销售者	指南针	截面图				'selә	卖方
semester	3	5465	n.	学期	草稿	贝壳				si'mestә
semiconductor	3	8736	n.	半导体	温度计	截面图				.semikәn'dʌktә
seminar	3	4862	n.	研究班	收音机	垃圾桶				'seminɑ:	专家讨论会|专题讨论会|讨论会
seminate	2		v.	播种	拆开	借阅				'semineit	传播|播种于|散布
senate	3	1111	n.	参议院	截面图	收音机				'senit	立法机构|评议会
senator	2	2769	n.	参议员	小提琴	截面图				'senәtә	上议员|理事
senior	3	1090	adj.	资深的	蓬松的	密封的	a senior engineer			'si:njә	年长的|年长者|毕业班学生|资深者|高级的
sensation	2	4378	n.	感觉	窗帘	帆布				sen'seiʃәn	轰动
sense	3	407	n.	感觉	铅笔	车灯	a sense of relief			sens	情理|意识|感官|感应|检测|理智|知觉|观念|觉察|阅读
senseless	2	12428	adj.	无感觉的	可溶解的	带磁性的				'senslis	不省人事的|无意识的
sensible	3	6126	adj.	有感觉的	折叠式的	不均匀的				'sensәbl	可感觉的|敏感的|明智的
sensitive	3	2506	adj.	敏感的	褶皱的	密封的				'sensitiv	感光的|感度高的|易感的|灵敏的
sensitivity	2	4452	n.	敏感	书签	问号				.sensә'tiviti	灵敏度
sensor	2	4935	n.	传感器	指南针	温度计				'sensә	检测器
sentence	3	2036	n.	句子	草稿	岩浆				'sentәns	判决|命题|宣判
sentiment	2	4051	n.	感情	台阶	木椅				'sentimәnt	情感|情操|情绪|意见|感伤|感想
separately	3	5463	adv.	分开	迟早	逐步				'sepәrәtli	不同|不相连|分离|分离地|分隔|单独|各别|各自|灵魂|独立|脱离肉体
separation	3	3704	n.	分离	船票	绿茶				.sepә'reiʃәn	分居|缺口|退职
series	3	718	n.	系列	树叶	毛毯	a TV series			'siәri:z	丛书|串联|套|序列|级数|组|连续
serious	3	755	adj.	严重的	潮湿的	密封的	a serious mistake			'siәriәs	严肃的|认真的|重要的
seriously	3	1908	adv.	严肃地	悄悄地	仓促地				'siәriәsli	严重地|认真地
sermon	2	6599	n.	说教	书签	窗帘				'sә:mәn	启示|布道
serpent	2	11649	n.	巨蛇座	温度计	指南针				'sә:pәnt	狡猾的人|蛇|蛇形管
servant	3	3938	n.	仆人	河床	夕阳				'sә:vәnt	公务员|受雇人|有用物|服务者|雇员
session	3	1544	n.	场次	玫瑰	闪电				'seʃәn	会晤|会议|会话|学期|对话|开庭期|期间|通用任务程序
setback	2	7298	n.	挫折	月票	闪电				'setbæk	退步|逆流
setting	3	1742	n.	环境	毛毯	玫瑰				'setiŋ	一副餐具|布景|沉落|背景|设置|调整|镶嵌
settle	3	1316	v.	解决	校准	种植	settle a dispute			'setl	下陷|使定居|使平静|停留|决定|安下心来|安家|安排|安放|定居|支付|整理|有背长椅|沉淀|澄清|结清|结算
settlement	3	2167	n.	安顿	硬币	螺帽				'setlmәnt	处理|居住区|殖民|殖民地|沉渣|沉降|结算|解决
seventeen	3	6318	num.	十七	六万	两亿				sevn'ti:n	十七个
seventy	3	7889	num.	七十	第八	九百				'sevnti	七十个
severe	3	2330	adj.	严格的	密封的	无效的				si'viә	严厉的|严肃的|严重的|尖锐的|朴素的|苛刻的
severely	3	4850	adv.	严格	非常	逐步				si'viәli	严厉|严肃|严重|尖锐|朴素
sew	3	6478	v.	缝纫	排队	折返				sәu	缝|缝合
sex	3	814	n.	性别	小船	灯笼				seks	区别…的性别|引起…的性欲|性欲
sexual	3	1006	adj.	性的	耐热	透明				'sekʃuәl	性别的|性欲的
shabby	2	10996	adj.	衣衫褴褛的	带磁性的	不均匀的				'ʃæbi	低劣的|卑鄙的|吝啬的|破旧的
shade	3	2984	n.	荫	闪电	青苔				ʃeid	使渐变|使阴暗|帘|底纹|微减|微量|浓淡|渐变|灯罩|遮光物|遮蔽|阴暗
shadow	3	1668	n.	阴影	窗框	渔网				'ʃædәu	使朦胧|变阴暗|少许|尾随|幽灵|庇护|影像|影子|渐变|荫|遮蔽|阴暗|隐蔽处|预示
shadowy	2	9710	adj.	有影的	结实的	微凉的				'ʃædәui	暗黑的|朦胧的|虚幻的
shady	3	9404	adj.	荫凉的	含盐的	浑浊的				'ʃeidi	令人怀疑的|成荫的|成问题的|阴暗的|隐蔽的
shaft	2	5366	n.	轴	样本	螺帽				ʃæft	利用|矛|矿井|箭杆|装杆于
shake	3	942	v.	摇晃	缝补	染红	shake the bottle			ʃeik	使震动|动摇|发抖|挥舞|摇动|震动
shaky	2	7947	adj.	震动的	直线的	微凉的				'ʃeiki	动摇的|摇晃的
shallow	3	4123	n.	水浅的地方	售票窗口	冷却装置				'ʃælәu	变浅|浅滩|浅的|肤浅的
sham	2	12391	n.	假	渔网	螺帽				ʃæm	伪造的|假的|假装|冒充|哄骗|装假|赝品|骗子
shame	3	3767	n.	羞耻	帆布	鞋跟				ʃeim	使羞愧|侮辱|羞愧|耻辱
shameful	2	11754	adj.	可耻的	平滑的	矮小的				'ʃeimful	不体面的|不道德的|丢脸的|淫猥的|猥亵的
shampoo	3	10085	n.	洗头	小船	石灰				ʃæm'pu:	洗发|洗发剂
shape	3	1267	n.	形状	餐桌	螺帽				ʃeip	使成形|使符合|塑造|外形|定形|形式|形态|形成|成形|成长|计划|身材
share	3	711	v.	分享	抛掷	搭建	share a story			ʃєә	DOS外部命令|一份|份额|共享|共有|分担|分配|参与|参股|均分|部分
shark	2	4438	n.	鲨鱼	绿茶	餐桌				ʃɑ:k	诈骗|骗子
sharp	3	2049	n.	半升音调	售票窗口	冷却装置				ʃɑ:p	严厉的|利刃|刺耳的|尖刻的|急剧的|急速地|敏锐的|明显的|精明的|锋利的|锐利地|骗子
sharpen	3	8298	v.	使尖锐	做记录	打瞌睡				'ʃɑ:pn	使敏捷|削尖|加重|变锋利|尖锐化
sharply	3	3908	adv.	锐利地	偶然地	分别地				'ʃɑ:pli	严厉地|剧烈地|厉害地
shatter	2	5453	n.	碎片	卷轴	草原				'ʃætә	使散开|喷洒|打碎|损坏|破坏|粉碎|脱落|落叶
shave	3	5779	n.	修面	索道	小船				ʃeiv	修剪|刮胡子|刮脸|剃|剃刀|勉强通过|幸免|掠过
shear	3	9594	n.	修剪	电源	绿茶				ʃiә	切|切变|切断|削剪|剥夺|剪|剪下的东西|剪切机|剪羊毛|割|大剪刀|横越
shed	3	4356	n.	车棚	石灰	树叶				ʃed	使流出|分水岭|小屋|摆脱|放射|散发|散布|流出|脱落|脱落之物
sheer	2	4198	adj.	绝对的	破旧的	褶皱的				ʃiә	使偏航|使急转向|偏航|偏转|全然|全然的|完全|峻峭|峻峭的|纯粹的|透明的
sheet	3	1753	n.	答题纸	收音机	小提琴	an answer sheet			ʃi:t	印刷品|大片落下|工作表|床单|张|成薄片的|片状的|盖上被单|纸张|薄片|裹尸布|遍布
shelf	3	2947	n.	架子	螺帽	样本				ʃelf	搁板
shell	3	2560	n.	贝壳	列车	草稿				ʃel	DOS内部命令|剥落|去壳|壳|外壳|外形|指定命令行处理程序|炮弹|炮轰|脱壳|脱落
shelter	3	2874	n.	庇护所	马蹄铁	截面图				'ʃeltә	保护|庇护|掩蔽|躲避|避难所|隐匿|隐蔽处
shepherd	3	8911	n.	牧羊人	垃圾桶	截面图				'ʃepәd	保护者|指导|牧师|牧羊|牧羊犬|看守|领导
sheriff	2	5016	n.	郡治安官	跨海大桥	售票窗口				'ʃerif	县治安官|司法行政官|执行吏|郡长
shield	3	5606	n.	盾	肩膀	车票				'ʃi:ld	保护|保护者|屏蔽|庇护|挡开|起保护作用|遮蔽|避开|防卫物
shilling	3	23182	n.	先令	问号	岩浆				'ʃiliŋ
shipbuilding	2	21523	n.	造船	索道	窗帘				'ʃipbildiŋ
shipment	2	6962	n.	装船	书架	渔网				'ʃipmәnt	出货|装载|运送|运送货物
shipwreck	2	17434	n.	遇难船	温度计	指南针				'ʃiprek	使失事|毁灭|海难|遇海难
shiver	3	6211	v.	颤抖	抛掷	点燃				'ʃivә	使迎风飘动|哆嗦|战栗|碎块|粉碎|被打碎
shock	3	2298	n.	震动	电源	窗帘				ʃɒk	休克|使休克|使受电击|使震动|冲击|冲突|吓人|禾束堆|突击|蓬乱浓密的|长毛狗|震惊|震惊得
shoot	3	732	v.	拍摄	眨眼	翻译	shoot a film			ʃu:t	发出|发射|发芽|喷出|射中|射伤|射出|射击|射门|急流|急送|投射|拍电影|挥出|挥霍|损毁|推力|摄影|浪费|滑运道|狩猎|给…注射|芽|飞速行进
shopkeeper	3	12729	n.	零售商	马蹄铁	洗衣机				'ʃɒp.ki:pә	店主|老板
shopping	3	2713	n.	买东西	小提琴	收音机				'ʃɒpiŋ	购物
shore	3	3244	n.	海岸	车厢	鼓槌				ʃɒ:	把…送上岸|支持|支撑|斜撑柱|海滨
shortage	3	4027	n.	不足	样本	鞋带				'ʃɒ:tidʒ	缺乏|缺额
shortcoming	3	8140	n.	缺点	书架	渔网				'ʃɒ:t'kʌmiŋ	短处
shortcut	2	11087	n.	捷径	车灯	书架				'ʃɒ:tkʌt	快捷方式|最短路线
shorten	2	7578	v.	弄短	伸展	延误				'ʃɒ:tn	减少|变短|缩小|缩短
shortfall	2	10472	n.	不足	年鉴	温度				'ʃɒ:tfɒ:l	不足量|亏舱运费|缺少
shorthand	2	14434	n.	速记	台灯	浓雾				'ʃɒ:thænd	记录文字|速记法
shortly	3	2853	adv.	不久	分别	近来				'ʃɒ:tli	唐突地|简短
shot	3	1053	n.	射门	木椅	车厢	a shot at goal			ʃɒt	交织着的|使成颗粒状|发射|子弹|射击|射手|射程|投篮|拍摄|杂色的|注射|渗透的|炮弹|点焊的|的过去式和过去分词|破旧的|装弹
shoulder	3	986	n.	肩	年鉴	样本				'ʃәuldә	担任|用肩推挤|肩膀|肩负|衣肩|负担
shove	2	4384	n.	推	夕阳	样本				ʃʌv	强使|挤|推挤|猛推
shovel	2	7249	n.	铲	灯泡	岩浆				'ʃʌvl	铁铲
shower	3	3204	n.	阵雨	索道	木椅				'ʃauә	一阵|下阵雨|倾注|展出者|显示者|淋浴|淋湿
shrewd	2	11036	adj.	精明的	无效的	微凉的				ʃru:d	剧烈的|厉害的|机灵的|锐利的
shriek	3	9309	n.	尖锐的响声	跨海大桥	冷却装置				ʃri:k	发尖声|尖叫|尖声发出
shrill	2	12017	n.	尖声	肩膀	车灯				ʃril	刺耳的|发出刺耳声|尖声说出|尖锐的
shrimp	2	4144	n.	虾	车灯	绿茶				ʃrimp	小虾|捕小虾|矮子
shrine	2	6082	n.	圣地	灯泡	草稿				ʃrain	将…置于神龛内|庙|神龛
shrink	3	4474	n.	收缩	温度	肩膀				ʃriŋk	使收缩|使缩小|回避|缩小|萎缩|退缩
shrub	2	7153	n.	矮树	灯泡	岩浆				ʃrʌb	果汁甜酒|灌木
shrug	3	3191	n.	耸肩	温度	灯笼				ʃrʌg
shut	3	1541	v.	关闭	种植	打印	shut the door			ʃʌʃ	停止营业|关上|合拢|幽禁|轧住|闭起
shutter	2	9012	n.	百叶窗	马蹄铁	温度计				'ʃʌtә	为…装百叶窗|以百叶窗遮闭|关闭物|关闭者|照相机快门
shuttle	3	3810	n.	穿梭	索道	电源				'ʃʌtl	往返移动之物|往返运送|梭子|穿梭移动
shy	3	4407	n.	惊跳	草原	车厢				ʃai	乱投|乱掷|厌恶|惊退|惊避|畏缩的|羞怯的|胆怯的|迟疑的|避开
sickness	3	7417	n.	疾病	水闸	贝壳				'siknis	不健康|呕吐|病
sideways	3	7384	adv.	向旁边	仓促地	横向地				'saidweiz	向侧面地|向侧面的|旁边的
siege	2	6774	n.	包围	插座	树叶				si:dʒ	再三的努力|围攻
sift	2	7955	v.	筛	猜测	凝结				sift	撒|精选|被筛下|详查|过滤
sigh	3	3349	n.	叹息	温度	树叶				sai	叹息着说|渴望
sight	3	1629	n.	视力	温度	灯笼	lose your sight			sait	即席的|意见|景观|看见|眼界|瞄准|见票即付的|见解|观看|阅读
sightseeing	3	16109	n.	观光	列车	渔网				'saitsi:iŋ	游览|游览的|观光的
sign	3	759	n.	标志	青苔	食堂	a road sign			sain	征兆|手势|打手势表达|招牌|正负号|符号|符号字符|签名
signal	3	2078	n.	信号	青苔	食堂				'signl	作为信号的|发信号|向…作信号|导火线|显著的|暗号|标志|用信号通知|近因
signature	3	3773	n.	签字	河床	列车				'signәtʃә	签名附件|识别标志|调号
significance	3	2937	n.	重要性	马蹄铁	收音机				sig'nifikәns	意义|意味|有效|有效性
signify	2	6690	v.	象征	计数	订阅				'signifai	要紧|重要|预示
silence	3	1820	n.	沉默	铅笔	浓雾				'sailәns	使缄默|安静|无声|无声息|湮没|静寂
silent	3	2160	adj.	沉默的	防水的	刺耳的				'sailәnt	安静的|无声的|无症状的|静止的
silicon	2	8531	n.	硅	书签	沙漏				'silikәn	硅S
silly	3	4009	adj.	愚蠢的	防水的	寒冷的				'sili	糊涂的
silver	3	2439	n.	银	电源	石灰				'silvә	变银白色|银制的|银器|银器的|银币|银的|镀银
similarity	2	4655	n.	类似	年鉴	灯笼				.simi'læriti	相似|类似事例|类似处
similarly	3	2792	adv.	相像地	悄悄地	快速地				'similәli	类似于
simplicity	3	7007	n.	单纯	书架	闪电				sim'plisiti	坦率|天真|朴素|简明性|简朴
simplify	3	8483	v.	单一化	做记录	打瞌睡				'simplifai	简单化
simultaneously	2	3662	adv.	同时发生	直截了当	意外地				simәl'teiniәsly; (?@) saim-	一齐|同时|同时存在
sin	3	3285	n.	罪	铅笔	皮革				sin	失礼|犯|犯罪|过失
sincere	3	6875	adj.	诚实的	褶皱的	狭窄的				sin'siә	正直的|真挚的|纯净的
sincerity	2	10928	n.	诚实	贝壳	台灯				sin'serәti	真实|诚心诚意
singer	3	2823	n.	歌手	草原	讲义				'siŋә
singular	3	9212	n.	单数	石灰	夕阳				'siŋgjulә	单一的|异常的
sink	3	2809	n.	藏垢的场所	跨海大桥	售票窗口				siŋk	下沉|下陷|使下沉|使低落|减弱|堕落|投入|挖掘|污水槽|沉没|沟渠|消沉|渗透|衰退|陷于
siren	2	6750	n.	女海妖	温度计	垃圾桶				'saiәrin	响着警报器前进|妖女|汽笛|警报器|诱惑的|迷人的美女
site	3	532	n.	地点	问号	铅笔	a building site			sait	位置|场所|给…择址
sitting-room	2		n.	起居室	小提琴	洗衣机
situated	2	35216	adj.	位于…的	不均匀的	半透明的				'sitjueitid	坐落…的|坐落在…的|处于某种境地的
situation	3	548	n.	状况	样本	工资				.sitju'eiʃәn	位置|境遇|处境|情境|情形
sixty	3	5642	num.	六十	两亿	第八				'siksti	六十个
skate	3	5756	n.	溜冰	石灰	书架				skeit	冰鞋|滑冰|滑过
skeleton	2	6474	n.	骨骼	书签	窗帘				'skelәtn	基层的|梗概|概略的|残骸|骨干|骨干的|骨架|骨瘦如柴的人|骨骼的
skeptical	2	4963	adj.	怀疑论的	带磁性的	半透明的				'skeptikәl	不信的|不可知论的|怀疑的|怀疑论者的
sketch	3	5051	n.	素描	样本	书签				sketʃ	小品|描绘略图|画素描或速写|草图
ski	3	3032	n.	滑雪橇	小提琴	截面图				ski:	滑雪
skill	3	821	n.	技术	树叶	小船				'skil	技巧|技能|熟练|熟练工人
skilled	3	4903	adj.	熟练的	脆弱的	刺耳的				'skild	有技能的
skillful	3	12290	adj.	熟练的	蓬松的	寒冷的				'skilful	巧妙的
skim	3	8515	v.	撇取浮沫	倒车入库	通风散热				skim	掠过|撇去浮沫的|擦过|浏览|略读|脱脂乳|表层物
skin	3	1019	n.	皮肤	小船	卷轴				skin	剥皮|在…植皮|愈合|皮|蜕皮|长皮
skip	2	4519	n.	跳跃	毛毯	课表				skip	跳级|跳绳|跳读|跳越|跳过|遗漏
skyscraper	2	10626	n.	摩天楼	洗衣机	指南针				'skaiskreipә	三角形天帆
slack	2	6983	n.	松弛	窗框	餐桌				slæk	不流畅的|使缓慢|减弱|呆滞的|家常裤|放松|无力的|松弛的|松懈|淡季|漏水的|疏忽的|缓慢地|软弱的|闲散|马虎地
slam	3	3458	n.	砰然声	调色板	洗衣机				slæm	猛攻|猛烈抨击|猛烈的抨击|猛然|猛然关上|砰地关上
slander	2	20554	n.	中伤	食堂	插座				'slændә	诽谤
slang	2	13716	n.	俚语	水闸	问号				slæŋ	用俚语说|辱骂
slap	2	4086	n.	掴	座垫	车票				slæp	侮辱|惩罚|拍击|拍击声|掌击|正面地|直接地|突然地
slaughter	2	8340	n.	残杀	问号	温度				'slɒ:tә	亏本出售|屠杀|杀戮
slave	3	2727	n.	奴隶	书架	沙漏				sleiv	从动装置|从设备|卑鄙的人|拼命工作
slavery	3	4574	n.	奴隶的身分	售票窗口	跨海大桥				'sleivәri	奴役|奴隶制度|奴隶状态|苦役
sleepy	3	7429	adj.	困乏的	浑浊的	沉重的				'sli:pi	欲睡的
sleeve	3	4567	n.	袖子	年鉴	列车				sli:v	套管|缝上袖子
slender	3	6578	adj.	苗条的	密封的	遮光的				'slendә	微少的|微薄的|纤弱的|纤细的|细的
slice	3	3333	n.	薄的切片	移动硬盘	售票窗口				slais	一部分|切|切下|切成薄片|片|菜刀
slide	3	2174	n.	滑	玻璃	毛毯				slaid	不知不觉陷入|使滑动|偷偷地走|偷偷放入|山崩|幻灯片|滑动|滑落|滑道|雪崩
slight	3	2982	n.	轻蔑	螺帽	草原				slait	忽略|怠慢|纤细的|脆弱的|苗条的|轻微的|轻视
slightly	3	1408	adv.	略微	早先	宁愿				'slaitli	些微地|苗条地
slim	2	5312	adj.	瘦的	透明	耐磨				slim	使苗条|变苗条|微小的|微薄的|稀少的|苗条的
slip	3	1786	n.	滑	草稿	问号				slip	下降|串行线接口协议|事故|从…取接枝|使滑动|变坏|后裔|塞入|失足|差错|插条|摆脱|有活结的|板条|活络的|溜|溜走|滑倒|滑动|滑动的|滑台|滑移的|滑落|滑行|滑过|犯错|瘦长的年轻人|闪开
slipper	3	8779	n.	拖鞋	毛毯	闪电				'slipә	制轮器|用拖鞋打
slippery	3	7707	adj.	滑的	透明	干燥				'slipәri	不可靠的|不安定的|不稳固的|光滑的|圆滑的|狡猾的|靠不住的
slit	3	11326	n.	裂缝	工资	鞋带				slit	使有狭缝|切开|扯裂|投币口|狭长裂口|纵切|纵裂
slogan	3	6076	n.	呐喊声	温度计	小提琴				'slәugәn	口号|标语
slope	3	3434	n.	倾斜	书架	窗框				slәup	使倾斜|弄斜|扛|扛枪姿势|斜坡|斜率|走|逃走
slot	2	4842	n.	水沟	草稿	工资				slɒt	一档|位置|存储槽|开槽于|把…纳入机构|槽|狭槽|狭通道|硬币投币口|细长孔|缝
slowly	3	1222	adv.	慢慢地	偶然地	分别地				'slәuli	迟缓地
slum	3	9642	n.	贫民窟	收音机	截面图				slʌm	访问贫民区
slumber	2	15579	n.	睡眠	书签	灯笼				'slʌmbә	微睡|睡着度过|静止|麻木|麻木状态
sly	3	9698	adj.	狡猾的	油腻的	破旧的				slai	俏皮的|偷偷摸摸的|诡密的
smart	3	1856	adj.	聪明的	油腻的	潮湿的				smɑ:t	伶俐的|刺痛|刺痛的|剧烈的|巧妙的|敏捷的|漂亮的|潇洒的|痛苦
smash	3	5113	n.	打碎	餐桌	肩膀				smæʃ	了不起的|使用假硬币|使破产|使裂变|假硬币|击溃|哗啦一声|打碎时哗啦声|扣球|杀球|猛击|猛撞|破产|硬币|碎裂|粉碎|经营失败|轰隆一声|非常轰动的
smog	3	12947	n.	烟雾	沙漏	玻璃				smәug
smooth	3	2422	adj.	平滑的	褶皱的	含盐的				smu:ð	一块平地|使光滑|使平和|变平滑|变平静|和蔼的|圆滑的|安祥的|平滑部分|平稳的|无毛的|流畅的|消除|烫平|调匀的
smoothly	3	6168	adv.	平滑地	意外地	分别地				'smu:ðli	流利地|流畅地
smuggle	2	8668	v.	偷运	染红	缝补				'smʌgl	私运|走私
snack	2	5187	n.	小吃	书架	沙漏				snæk	吃快餐|吃零食|快餐|点心
snail	2	10183	n.	蜗牛	小船	列车				sneil	缓慢地打发|缓慢移动|脑筋迟钝的人|蜗形凸轮|行动迟缓的人
snake	3	3481	n.	蛇	讲义	青苔				sneik	急抽|拉|曲折行进|迂回|阴险的人
snap	3	2597	v.	使突然中断	倒车入库	追踪来源				snæp	一般时期的寒冷天气|争夺|使有啪啪声|劈啪地响|劈啪声|厉声说|咬|子网访问协议|快照|扑|抓|折断|拉断|揿钮|活力|猛咬|猛地|猛扑|用快照拍摄|申斥|砰然关上|突然射击|突然的|装搭扣的
snatch	2	6071	n.	抢夺	索道	螺帽				snætʃ	夺取|想抢走|攫取|片断
sneak	2	4557	v.	偷偷走	做记录	打瞌睡	sneak past the guard			sni:k	偷偷地做|偷偷摸摸的行为|帆布胶底运动鞋|暗中进行的|鬼鬼祟祟做事|鬼鬼祟祟的人
sneer	2	12717	n.	冷笑	青苔	车灯				sniә	嘲笑|嘲笑得使|嘲笑着说
sneeze	2	12750	n.	喷嚏	车票	餐桌				sni:z	打喷嚏
sniff	2	5870	n.	以鼻吸气	冷却装置	跨海大桥				snif	发觉|嗅|嗤之以鼻|气息|用力吸|蔑视|闻
snob	2	17236	n.	势利的人	售票窗口	冷却装置				snɒb	假内行
snobbish	2	29534	adj.	自命不凡的	带磁性的	半透明的				'snɒbiʃ	势利的
snore	2	10440	n.	鼾声	浓雾	岩浆				snɒ:	打鼾|打鼾度过
snowstorm	3	13456	n.	暴风雪	调色板	截面图				'snәustɒ:m	雪暴
snowy	3	9600	adj.	多雪的	平滑的	弯曲的				'snәui	下雪的|被雪所覆盖着的|雪的
so-called	3		adj.	所谓的	脆弱的	刺耳的					号称的|据称的
soak	3	4835	n.	浸	青苔	铅笔				sәuk	使上下湿透|吸入|吸收|大雨|浸泡|浸洗掉|渗透|湿透
soap	3	4344	n.	肥皂	木椅	浓雾				sәup	以肥皂洗|评语|阿谀
soar	2	4707	n.	高扬	肩膀	玫瑰				sɒ:	往上飞舞|翱翔|高耸
sob	3	7230	v.	啜泣	排队	盘起				sɒb	呜咽|哭得使|哭诉
sober	3	7423	adj.	未醉的	褶皱的	透明的				'sәubә	不夸大的|严肃的|从醉里醒来|使严肃|使醒酒|变严肃|合理的|朴素的|稳重的|节制的
soccer	3	3353	n.	英式足球	移动硬盘	售票窗口				'sɒkә
social	3	319	adj.	社交的	透明的	遮光的	a social event			'sәuʃәl	社会的|群居的|联欢会
socialism	3	7238	n.	社会主义	售票窗口	移动硬盘				'sәuʃәlizm	社会主义运动
socialist	3	5591	n.	社会主义者	冷却装置	跨海大桥				'sәuʃәlist	社会主义的|社会党党员
society	3	507	n.	社会	车厢	餐桌				sә'saiәti	交往|社交界|社团
sociology	2	8002	n.	社会学	马蹄铁	小提琴				.sәusi'ɒlәdʒi
sock	3	4277	n.	短袜	问号	电源				sɒk	一击|不偏不倚地|打击|正着地|猛投|给…穿袜|重击|非常成功的|鞋垫
soda	3	5125	n.	苏打	温度	沙漏				'sәudә	碳酸水|碳酸钠|纯碱
sodium	2	3783	n.	钠	灯笼	鞋带				'sәudiәm	钠N
sofa	2	4782	n.	沙发	草稿	鞋带				'sәufә
soft	3	1374	adj.	软的	干燥	透明				sɒft	坡度小的|柔和的|柔滑的|柔软地|柔软的东西|温和地|温和的|温柔的|笨人|笨的|纸币|纸币的|软弱的
soften	2	4869	v.	变柔软	打瞌睡	做记录				'sɒftn	变柔和
softly	3	4040	adv.	柔和地	仓促地	意外地				'sɒftli	温柔地|静静地
softness	2	13851	n.	柔和	草原	餐桌				'sɒftnis	温柔
software	3	1577	n.	软件	草原	石灰				'sɒftwєә	软设备
soil	3	1791	n.	土壤	船票	沙漏				sɒil	变脏|国土|国家|土地|弄脏|水池|污物|污辱|温床|粪便
solar	3	2744	adj.	太阳的	酸甜的	狭窄的				'sәulә	日光的|源自太阳的|腹腔丛的
solely	3	4671	adv.	仅仅	暂时	逐步				'sәulli	单独地
solemn	3	9168	adj.	严肃的	生锈的	结实的				'sɒlәm	庄严的|郑重的
solid	3	2011	n.	固体	书签	座垫				'sɒlid	原色|固体的|坚硬的|实心的|稳固的|立体的|立方的|纯质的
solidarity	2	6213	n.	团结	讲义	灯泡				.sɒli'dæriti	共同一致|共同责任|团结一致
solidify	2	10906	v.	凝固	缝补	奔跑				sә'lidifai	团结|巩固
solitary	2	6798	n.	独居者	马蹄铁	收音机				'sɒlitәri	孤独的|独居的
solo	2	5164	n.	独奏	书签	草原				'sәulәu	单独的|单独表演|放单飞|独唱|独唱的|独奏的
soluble	3	18497	adj.	溶解的	发霉的	寒冷的				'sɒljubl	可以解决的|可溶的|可溶解的
solvable	2	30153	adj.	可以解的	不均匀的	半透明的				'sɒlvәbl	可以解决的|可溶的|溶解的
solve	3	1825	v.	解决	遮挡	收割				sɒlv	付给|求解|溶解
somehow	3	1649	adv.	不知何故	直截了当	分别地				'sʌmhau
sometime	3	4914	adj.	以前的	干燥的	油腻的				'sʌmtaim	改天|来日|某一时间的
somewhat	3	1897	adv.	有点	早先	常常				'sʌmhwɒt	几分|多少|某物
sophisticate	2	28011	v.	使老练	做记录	打瞌睡				sә'fistikeit	久经世故的人|使变得世故|弄复杂|掺合|曲解|篡改|精于…之道的人|诡辩
sophisticated	3	3077	adj.	复杂的	脆弱的	加厚的				sә'fistikeitid	久经世故的|尖端的|非常有经验的|高级的
sore	3	6349	adj.	悲伤的	静止的	发霉的				sɒ:	引起痛苦的|溃疡|疮|痛处|痛的
sorrow	3	6304	n.	悲伤	船票	铅笔				'sɒrәu	不幸|哀惜|懊悔|遗憾
sorrowful	2	19887	adj.	悲伤的	结实的	防水的				'sɒrәuful
sort	3	835	n.	种类	样本	岩浆	this sort of fabric			sɒ:t	DOS外部命令|举止|交往|分类|协调|品质|态度|挑选|排序|整个数据输入完后|方式
soul	3	1604	n.	灵魂	石灰	车票				sәul	人|典型|化身|心灵|精神|精髓|鬼魂|黑人的
soup	3	2997	n.	汤	书架	食堂				su:p	加速|增加马力|马力
sour	3	5281	adj.	酸的	透明	干燥				'sauә	不健全的|使变酸|使失望|厌烦|发酵|发酵的|变坏|变酸|愠怒的|拙劣的|讨厌的|酸味|酸臭的|酸饮料
southeast	3	3708	n.	东南	课表	闪电				sauθ'i:st	东南地区|东南的|向东南的|往东南|来自东南|来自东南的
southern	3	1105	adj.	南部的	平滑的	浑浊的				'sʌðәn	南方人|向南方的|来自南方的|男风
southwards	2	14953	adv.	在南方	横向地	偶然地				'sajθwәdz
southwest	3	3564	n.	西南	样本	车灯				sauθ'west	往西南|来自西南|来自西南方的|西南地区|西南方|西南的
souvenir	2	8063	n.	纪念品	温度计	马蹄铁				.su:vә'niә
sovereign	2	8038	n.	元首	讲义	车灯				'sɒvrin	具有主权的|国王的|完全的|独立国|至高无上的
Soviet	3	1246	n.	代表会议	跨海大桥	移动硬盘				'sәuviәt	苏维埃|苏维埃的|苏联|苏联的
sow	3	10366	n.	母猪	工资	鞋跟				sau. sәu	使密布|懒胖女人|播种|散布
soy	2	6060	n.	酱油	书架	问号				sɒi	大豆
space	3	521	n.	空间	草稿	浓雾	a small space			speis	位置|分隔|太空|留间隔|空格校验|空白|篇幅|距离|间隔|隔开
spacecraft	3	6442	n.	航天飞船	售票窗口	移动硬盘				'speiskræft
spaceship	3	11577	n.	宇宙飞船	跨海大桥	冷却装置				'speisʃip
spacious	2	8653	adj.	广大的	寒冷的	平滑的				'speiʃәs	宽广的
spade	3	13365	n.	铲子	讲义	灯泡				speid	以锄掘|把…弄实抹平|铲|铲刀|锄|黑桃
span	3	5718	n.	指距	闪电	玫瑰				spæn	一段时间|以手指测量|全长|小范围|持续|架设|跨越|跨距
Spanish	3	2204	n.	西班牙人	跨海大桥	移动硬盘				'spæniʃ	西班牙的|西班牙语
spark	3	4805	n.	火花	样本	月票				spɑ:k	使有朝气|发动|发火花|情郎|无线电报务员|朝气|求婚|活力|火星|瞬间放电|花花公子|闪光|鼓舞
sparkle	3	10602	n.	闪耀	帆布	船票				'spɑ:kl	使闪耀|冒火花|发泡|活力|火花
sparrow	3	14123	n.	麻雀	窗框	列车				'spærәu
spatial	2	5869	adj.	空间的	沉重的	轻柔的				'speiʃәl	占地位的|受空间条件限制的|立体的|腔的|间隙的|隙的
speaker	3	2535	n.	说话人	马蹄铁	温度计				'spi:kә	发言人|喇叭|扬声器|讲演者
spear	3	8310	n.	矛	列车	样本				spiә	刺|嫩枝|戳|持矛者|枪|父系的|用矛刺
special	3	520	adj.	特别的	陡峭的	寒冷的	a special prize			'speʃәl	专车|专辑|专门的|号外|特别亲密的|特别的东西|特殊的|负有特别任务的人员|附加的|额外的
specialist	3	2546	n.	专门医师	售票窗口	移动硬盘				'speiʃәlist	专业的|专家|专家的
speciality	3	23907	n.	专长	月票	索道				.speʃi'æliti	专业|擅长|特产|特制品|特性|特种技能|详细说明
specialize	3	4111	v.	使特殊化	通风散热	倒车入库				'speʃәlaiz	专攻|列举|成为专家|特别指明|限定…的范围
specially	3	7946	adv.	特别地	快速地	横向地				'speʃәli	专门地
species	3	1141	n.	物种	青苔	列车				'spi:ʃiz	外形|种|类|茶剂
specifically	2	1958	adv.	特定地	偶然地	快速地				spi'sifikli	按特性|明确地
specification	2	7835	n.	规格	书签	草稿				.spesifi'keiʃәn	形式说明|规范|详细说明书|详述|说明|说明书
specify	3	4860	v.	详列	校准	延误				'spesifai	指定|说明
specimen	3	5851	n.	样品	硬币	肩膀				'spesimәn	标本|试料|试样
spectacle	3	5857	n.	景象	鞋跟	电源				'spektәkl	公开展示|场面|引人羡慕的东西|眼镜
spectacular	2	4196	adj.	公开展示的	带磁性的	不均匀的				spek'tækjulә	壮观的|奇观|展览物|惊人之举|惊人的
spectator	2	5215	n.	观众	工资	餐桌				spek'teitә	旁观者|目击者
spectrum	2	3893	n.	光谱	渔网	沙漏				'spektrәm	系列|范围
speculate	2	4809	v.	深思	眨眼	传染				'spekjuleit	投机|推测
speech	3	1100	n.	演讲	食堂	玫瑰				spi:tʃ	引语|民族语言|言语|语言|说话|谈话
speed	3	1390	n.	速率	台阶	索道				spi:d	使加速|促进|加速|快进|快速传送|超速|迅速|速度
spell	3	4299	n.	符咒	鞋跟	小船				spel	一次发作|工作时间|招致|拼写|拼字|拼成|理解|琢磨|轮值|轮换|轮班|迷住|魅力
spelling	3	7907	n.	拼	书架	索道				'speliŋ	拼写检查|拼字|拼法
sphere	3	4533	n.	球	渔网	玫瑰				sfiә	使成球体|包围|地球仪|天体|放入球内|球体|球面|范围
spherical	2	14655	adj.	球的	干燥	耐磨				'sferikl	天体的|球形的|球状的|球面的
spice	2	5640	n.	香料	温度	贝壳				spais	使添趣味|加香料|少许|情趣|药料|调味品|香气
spider	3	5555	n.	蜘蛛	食堂	插座				'spaidә	星形轮|设圈套者
spill	3	3671	n.	溢出	灯泡	玫瑰				spil	使摔下|使散落|使流出|使溢出|倒出|小塞子|摔下|木片|洒|涌流|溅出|溢出量
spin	3	2644	n.	旋转	肩膀	书架				spin	作茧|使旋转|吐丝|情绪低落|疾驰|纺|纺纱|纺织|结网|编造|自旋
spinal	2	7983	adj.	针的	耐热	透明				'spainl	尖刺状突起的|尖刺的|棘折|脊柱的|脊骨的
spiral	2	8028	n.	螺旋形之物	跨海大桥	售票窗口				'spairәl	使螺旋形行进|盘旋的|螺旋形上升|螺旋形下降|螺旋形的|螺旋形行进|螺线
spirit	3	1180	n.	精神	毛毯	灯泡				'spirit	人格|心情|心灵|志气|态度|情绪|灵魂|烈酒|诱拐|鼓励|鼓舞
spiritual	3	2096	adj.	精神上的	折叠式的	不均匀的				'spiritʃuәl	崇高的|招魂术的|有关教会的事|神圣的|高尚的|鬼的
spit	3	4932	n.	唾液	电源	青苔				spit	一铲的深度|吐出|吐唾沫|吐痰|唾吐|唾弃|小雨|炙叉|用炙叉穿过|降小雨|飘霏霏细雨
spite	3	4179	n.	恶意	电源	月票				spait	使人烦恼的事物|怨恨|故意刁难|欺侮
splash	3	6696	n.	飞溅	鼓槌	列车				splæʃ	一点儿|使成斑驳状|使溅起水|污点|泼|洒|溅|溅开|溅泼声|溅湿|色斑
splendid	3	7708	adj.	光亮的	油腻的	陡峭的				'spendid	了不起的|壮丽的|显著的|杰出的|灿烂的
split	3	2910	n.	劈开	皮革	帆布				split	使分离|使分裂|分开|分离|分裂|切开|劈开的|拆分|柳条|派别|派系|被劈开|裂开|裂片|裂缝
spoil	3	6411	n.	战利品	截面图	温度计				spɒil	变质|奖品|损坏|掠夺|次品|溺爱|破坏|腐坏|赃物
spokesman	2	2723	n.	发言人	洗衣机	收音机				'spәuksmәn	代言者
sponge	3	9290	n.	海绵	卷轴	工资				spʌndʒ	吸收掉|抹掉|海绵状的东西|海绵般吸收|用海绵擦拭|采集海绵
sponsor	3	3453	n.	保证人	小提琴	温度计				'spɒnsә	倡议|倡议者|发起|发起者|教父|赞助|赞助者
spontaneous	3	6576	adj.	自然的	油腻的	光滑的				spɒn'teiniәs	未经琢磨的|特发的|自发的|自生的
spoon	3	4339	n.	匙	闪电	草原				spu:n	以匙舀起|使成匙状|匙形工具|调情|调羹
sportsman	3	14506	n.	运动员	垃圾桶	调色板				'spɒ:tsmәn	冒险家
spot	3	1228	n.	地点	书签	鞋跟	a quiet spot			spɒt	侦察敌方目标|准确定…的位|处境|娱乐场所|少量|当场的|抽样的|斑点|污点|点|点缀|现场的|现货买卖的|现金交易的|玷污|用灯光照射|认出
spouse	2	3777	n.	配偶	问号	肩膀				spauz
spray	3	4417	n.	水沫	窗框	鞋带				sprei	喷|喷射|喷雾|喷雾器|小树枝|扫射|水花|浪花|溅开
spread	3	1371	v.	传播	抛掷	卸货	spread a rumour			spred	传开|伸出|伸展|伸展的|双唇展开的|展开|延伸|扩大|推广|散布|敷|涂|铺开
springtime	3	14237	n.	春天	月票	玫瑰				'spriŋtaim	初期|春季
sprinkle	3	4663	v.	洒	伸展	退还				'spriŋkl	下小雨|小雨|少量|撒|散置|点缀
spur	3	6458	n.	马刺	台阶	贝壳				spә:	刺激|刺激物|激励|用马刺策前进|用马刺驱马|疾驰|鼓舞
spy	3	4846	n.	间谍	皮革	浓雾				spai	侦察|侦探|侦查|做密探|发现|找出
square	3	2747	n.	正方形	截面图	马蹄铁				skwєә	一致|使一致|使平方自乘|使成方形|公正的|对准地|平方|平方的|广场|成直角地|方正的|正方形的|正直的|直角尺|符合|结清|结清的|街区|调正
squash	2	6923	n.	挤压	玫瑰	沙漏				skwɒʃ	南瓜属植物|压制|压扁|压碎的东西|发溅泼声|拥挤的人群|挤入|被压扁|镇压
squat	2	7870	n.	蹲	灯泡	船票				skwɒt	使蹲下|擅自占有|矮胖的|窝|蹲下|蹲伏|蹲坐|蹲着的
squeeze	3	2891	n.	紧握	沙漏	河床				skwi:z	佣金|压榨|挤|榨|榨取
squirrel	3	6904	n.	松鼠	肩膀	木椅				'skwә:rәl	松鼠毛皮|贮藏
stab	3	5835	n.	刺	灯泡	餐桌				stæb	使伤心|刺伤|刺入|刺痛|剧痛|努力|尝试|戳|直入
stability	3	2962	n.	安定	铅笔	车票				stә'biliti	坚实|巩固|稳定性
stabilize	2	5723	v.	使安定	做记录	打瞌睡				'steibilaiz	使稳固|安定|稳定
stack	3	4466	n.	堆叠	列车	水闸				stæk	书库|堆|堆栈|堆满|堆积|堆起|大量|存贮栈|暗中对…做手脚|枪架|烟囱
stadium	3	4128	n.	体育场	马蹄铁	洗衣机				'steidiәm	期|病期|露天大型运动场
staff	3	784	n.	员工	鼓槌	硬币	the station staff			stɑ:f	为…配备人员|全体人员|参谋的|工作班子|拐杖|支柱|权杖|杆|棍棒|职员的|雇员的
stage	3	829	n.	阶段	座垫	窗帘				steidʒ	上演|乘驿车旅行|场所|层|戏剧|站|筹划|级|脚手架|舞台|表演|适于上演|驿站
stagger	2	7724	n.	蹒跚	灯泡	玫瑰				'stægә	交错|交错的|使摇摆|使踌躇|犹豫|踌躇|错开|错开的
stain	3	6708	n.	污染	课表	食堂				stein	变脏|染污|污点|沾染|着色|着色剂
stainless	2	8262	adj.	无瑕疵的	带磁性的	半透明的				'steinlis	不绣的|不锈的|污染的
stair	3	2863	n.	梯级	玻璃	螺帽				stєә	楼梯|阶梯
staircase	3	7028	n.	楼梯	绿茶	帆布				'stєәkeis	梯子|楼梯部分|阶梯现象
stairway	2	10157	n.	楼梯	书签	车厢				'stєәwei	阶梯
stake	3	2591	n.	桩	铅笔	皮革				steik	下赌注|奖金|打桩|打赌|木柱|炮烙刑|用桩撑|资助|赌注
stale	3	9924	n.	尿	树叶	木椅				steil	不新鲜的|使变旧|变陈旧|失时效|撒尿|疲惫的|走味|陈旧的|陈腐的
stalk	2	6634	n.	茎	岩浆	草原				stɒ:k	悄悄靠近|搜索|蔓延|蹑手蹑脚地走近|追踪|高视阔步
stall	2	6674	n.	厩	铅笔	灯泡				stɒ:l	使陷于泥中|停止|停车处|停顿|关入厩|托辞|拖延|推托|支吾|牧师职位|被关在厩内|货摊|陷于泥中
stammer	2	14314	v.	口吃	抛掷	拆开				'stæmә	结巴|结结巴巴地说
standard	3	806	n.	标准	车灯	毛毯				'stændәd	军旗|合规格的|旗|本位|标准的|规格
standardize	2	13182	v.	使标准化	追踪来源	倒车入库				'stændәdaiz	使合于标准|标准化|用标准检验|规格化
standpoint	3	6206	n.	立场	讲义	沙漏				'stændpɒint	观点
stare	3	1131	v.	注视	猜测	传染				stєә	凝视|显眼|盯|瞪视
startle	3	5455	n.	惊愕	皮革	课表				'stɑ:tl	使惊愕|吃惊|惊恐|惊起
starvation	1	9590	n.	饥饿	台阶	座垫				stɑ:'veiʃәn	绝食|饥锇|饿死
starve	3	7450	v.	饿死	计数	缩短				stɑ:v	挨饿
state	3	137	n.	州	玫瑰	沙漏	a state border			steit	国务|国家|国家的|州的|情形|政府|正式的|状态|礼仪用的|社会地位|规定|说明|陈述|领土
statement	3	921	n.	陈述	浓雾	石灰				'steitmәnt	声明|指令|程序语句|语句
statesman	3	10075	n.	政治家	温度计	马蹄铁				'steitsmәn
static	3	5963	n.	静电	青苔	贝壳				'stætik	固有的|静态的|静止的|静电干扰|静电的
stationary	2	10049	adj.	不动的	褶皱的	灰白的				'steiʃ(ә)nәri	不变的|停留的|固定的|定常|定态|静止的
stationery	2	14645	n.	文具	年鉴	鞋带				'steiʃәnәri	信纸
statistical	3	4292	adj.	统计的	狭窄的	透明的				stә'tistikl	统计上的|统计学的
statistics	3	2709	n.	统计学	马蹄铁	温度计				stә'tistiks	统计信息|统计资料
statue	3	3872	v.	以雕像装饰	追踪来源	倒车入库				'stætju	雕像
status	3	1215	n.	状态	食堂	台灯				'steitәs	地位|情形|要人身份
statute	1	4153	n.	法令	青苔	水闸				'stætju:t	成文法|成文法律|条例|法规|章程
steadily	3	4794	adv.	稳定地	仓促地	悄悄地				'stedili	无变化地|有规则地
steady	3	2914	adj.	稳定的	生锈的	酸甜的				'stedi	不动摇的|使坚定|使稳定|变为沉着|坚定的|沉着的|稳固|稳固的|经常的
steak	2	4634	n.	牛排	车灯	河床				steik	肉排|鱼排
steal	3	1784	v.	剽窃	绕行	旋转				sti:l	便宜货|偷偷地做|偷偷地行动|偷垒|偷窃|断球|窃取
steam	3	4139	n.	蒸汽	食堂	草稿				sti:m	发怒|散发|煮|精力|蒸|蒸发|蒸汽的|行驶
steamer	3	13331	n.	汽船	卷轴	绿茶				'sti:mә	蒸汽发生器|蒸汽机
steel	3	2152	n.	钢	电源	浓雾				sti:l	使冷酷|使坚强|坚固|坚强的|坚硬|钢制品|钢制的|钢化|钢的|钢铁|钢铁业的
steep	3	3973	n.	浸渍	温度	铅笔				sti:p	夸大的|急剧升降的|悬崖|泡|浸|陡峭的|险峻的
steer	3	4623	v.	引导	擦亮	缩短				stiә	劝告|掌舵|控制|航行|行驶|驾驶|驾驶指示
stem	3	3414	n.	茎	工资	岩浆				stem	堵住|堵塞物|干|摘掉茎|柄|船首|血统|装柄于|逆行|阻止
step	3	587	n.	步骤	草稿	浓雾				step	以步测量|使成阶梯状|手段|步|步伐|步幅|步态|短距离|等级|脚步声|行走|跨步|跳舞|踏|踏上|踏级|踩|轻快地走
stereo	2	6158	n.	铅版	肩膀	小船				'stiәriәu	立体感觉的|立体照片|立体的
stereotype	2	4936	n.	铅版	灯泡	餐桌				'stiәriәtaip	使一成不变|使用铅版|套用老套|把…印制成盲文|老套|陈规
stern	3	10140	n.	尾部	餐桌	年鉴				stә:n	严厉的|严格的|坚决的|坚定的|臀|船尾
stew	2	7118	n.	炖	餐桌	硬币				stju:	使焦虑|妓院|忧虑|烦恼|热浴|焖|鱼塘
steward	3	10595	n.	管理人	温度计	调色板				'stju:wәd	乘务员|招待员|管家|管理员|轮船|飞机的服务员
stewardess	3	17096	n.	空中小姐	移动硬盘	售票窗口				'stju:wәdis	女管家|女管理人
stick	3	1209	n.	棍子	浓雾	闪电	a wooden stick			stik	伸出|停止|停留|刺|刺入|坚持|插进|条状物|枯枝|棍|棒|粘住|粘贴|茎|钉住|陷住
sticky	3	6495	adj.	粘的	干燥	耐热				'stiki	有粘性的|顽固的
stiff	3	4084	adj.	坚硬的	静止的	平滑的				stif	不肯付…小费|严厉的|刚强的|呆板的|强烈的|死尸|生硬的|稠的|粘的|艰难的|醉鬼|钞票
stiffen	3	9758	v.	使变硬	打瞌睡	做记录				'stifn	使严厉|使僵硬|使顽强|变强烈|变硬|变粘
stiffness	2	11547	n.	坚硬	毛毯	闪电				'stifnis	僵硬|刻板|呆板|强直
stillness	2	11128	n.	静止	书签	样本				'stilnis	沉静
stimulate	3	4440	v.	刺激	减速	填满				'stimjuleit	激励|起刺激作用|鼓舞
stimulus	2	4525	n.	刺激	毛毯	车票				'stimjulәs	刺激品|刺激特|激励
sting	3	8139	n.	叮	夕阳	鼓槌				stiŋ	使苦恼|刺激|刺痛|讽刺
stir	3	1899	v.	搅拌	缩短	填满	stir the soup			stә:	传播|惹起|搅动|摇动|激起|监狱|移动|走动|轰动|骚动
stitch	3	9743	n.	一针	树叶	问号				stitʃ	疼痛|碎布条|缝|缝合|装订|针法|针脚
stock	3	740	n.	库存	窗框	皮革	check the stock			stɒk	保留剧目|保留剧目的|出新芽|原料|囤积|备料|备有|备货|存货的|常备的|平凡的|放牧|普通的|树干|牲畜|祖先|繁殖用的|股份|股票|股票的|血统|装把手于|进货
stockholder	2	12990	n.	股东	螺帽	座垫				'stɒkhәuldә	股票所有人|股票持有者
stocking	3	8355	n.	长袜	台灯	青苔				'stɒkiŋ	马足水肿
stomach	3	2503	n.	胃	帆布	夕阳				'stʌmәk	吃下|忍受|欲望|肚子|食欲
stone	3	1220	n.	石头	车票	窗帘				stәun	完全的|宝石|投扔石子|果核|石制的|石的|纪念碑|结石|铺石头
stony	3	11616	adj.	多石的	刺耳的	防水的				'stәuni	无情的
stool	3	5989	n.	凳子	车票	青苔				stu:l	厕所|大便|引诱|粪便|诱捕|长新枝
stoop	3	10380	n.	佝偻	渔网	鞋带				stu:p	使屈从|使弯曲|堕落|屈从|弯下|弯腰
storage	3	2941	n.	存储器	截面图	马蹄铁				'stɒ:ridʒ	仓库|保管|储藏|存储|存放处|库存
storey	3	32282	n.	楼	食堂	问号				'stɔ:ri	层楼|楼层
storm	3	1656	n.	暴风雨	调色板	马蹄铁				stɒ:m	怒吼|猛冲|猛攻|起风|风暴|风波|骚动
stormy	3	11643	adj.	暴风雨的	可溶解的	半透明的				'stɒ:mi	激烈的|粗暴的
stout	2	13326	adj.	结实的	弯曲的	微凉的				staut	勇敢的|激烈的|烈性啤酒|矮胖子|矮胖的
stove	3	4388	n.	火炉	书架	沙漏				stәuv	用火炉烤|的过去式和过去分词|窑
straighten	2	4877	v.	弄直	缝补	折返				'streitn	使改正|好转|改正|整顿|清理|直起来
straightforward	2	6187	adj.	笔直的	发霉的	平滑的				streit'fɒ:wәd	明确的|率直的|直接的|简单的
strain	3	3659	n.	紧张	车厢	肩膀				strein	使劳累|努力|口吻|尽力|张力|弯曲|扭伤|拉紧|旋律|族|曲解|曲调|气质|滤|滥用|种|紧拉|血缘|被滤出|过分使用|过劳
strait	2	12059	n.	海峡	树叶	课表				streit	困境|困难的|狭窄的|窘迫的
stranger	3	2691	n.	陌生人	小提琴	马蹄铁				'streindʒә	局外人|第三者|门外汉|非当事人
strangler	2	28274	n.	扼杀者	小提琴	马蹄铁				'stræŋ^lә	压制者|阻塞门|阻气门
strap	3	5909	n.	带	河床	座垫				stræp	捆扎|皮带
strategic	3	2702	adj.	战略的	发亮的	平滑的				strә'ti:dʒik	战略上的
straw	3	4730	n.	稻草	列车	窗框				strɒ:	一文不值的东西|吸管|无价值的|琐碎的|稻草的|稻草色的|草帽|麦管
strawberry	3	5437	n.	草莓	硬币	鼓槌				'strɒ:bәri
stray	2	9258	n.	走失的家畜	移动硬盘	跨海大桥				strei	偶然的|彷徨|流浪|浪子|迷路|迷途的
stream	3	2231	n.	水流	玫瑰	工资				stri:m	人潮|小河|展开|流|流出|流动|涌|趋势|飘扬
streamline	2	11669	n.	流线	卷轴	列车				'stri:mlain	使合理化|使成流线型|流线型
strength	3	1275	n.	力量	皮革	工资				streŋθ	人数|实力|强度|抵抗力|浓度
strengthen	3	3074	v.	加强	染红	遮挡				'streŋθәn	变坚固|变强|股票上涨
stretch	3	1915	n.	伸展	插座	讲义				stretʃ	一段时间|一段路|使过度伸展|可伸缩的|延伸|张开|弹性的|曲解|连绵
strict	3	3553	adj.	严厉的	发霉的	含盐的				strikt	严格的|精确的|绝对的|详尽的
strictly	3	4544	adv.	严格地	偶然地	意外地				'striktli	确实地
stride	2	6056	n.	大步	铅笔	夕阳				straid	步幅|步态|跨|跨过|迈大步走|进步
strife	2	10875	n.	争吵	鞋跟	书签				straif	冲突|竞争
strike	3	1145	n.	罢工	青苔	书签				straik	使生根|侵袭|冲击|刺透|取消|响|打|打击|打动|打掉|抓|搏动|撞击|敲|殴打|穿透|结算|触礁|遇见
striking	2	4594	adj.	醒目的	静止的	矮小的				'straikiŋ	惊人的|打击的|罢工的|罢市的|罢课的
string	3	2671	n.	线	岩浆	样本				striŋ	一串|串|串起|字符串|成一串|成串|扎|收紧|细绳|缚
strip	3	2754	n.	长条	工资	列车				strip	剥夺|带|拆卸|条状|脱衣|脱衣服|脱衣舞|被剥去
stripe	3	6292	n.	斑纹	河床	鼓槌				straip	条纹|纹
strive	2	5062	v.	努力	卸货	扭动				straiv	奋斗|斗争
stroke	3	3108	n.	笔划	窗框	夕阳				strәuk	中风|冲程|划去|划尾桨|打|抚|摩
stroll	2	5880	n.	闲逛	青苔	贝壳				strәul	漫步
strongly	3	2383	adv.	强有力地	直截了当	仓促地				'strɒŋli	坚强地|激烈地
structural	3	3829	adj.	结构的	密封的	褶皱的				'strʌktʃәrәl	建筑的
structure	3	950	n.	结构	窗帘	灯泡				'strʌktʃә	建筑物|构成|构造|组织
struggle	3	1669	v.	挣扎	旋转	搭建				'strʌgl	努力|奋斗|斗争
stubborn	2	7548	adj.	顽固的	结实的	微凉的				'stʌbәn	不听话的|执拗的|棘手的
studio	2	1515	n.	工作室	收音机	马蹄铁				'stju:diәu	演播室|电影制片厂|画室
stuff	3	996	n.	东西	插座	讲义	some useful stuff			stʌf	原料|废物|废话|材料|狼吞虎咽|素质|织品|装填|要素
stuffy	2	15048	adj.	闷热的	油腻的	发亮的				'stʌfi	乏味的|固步自封的|窒息的|自以为是的
stumble	3	4001	n.	绊倒	车票	青苔				'stʌmbl	使困惑|使绊倒|失策|失足|犯错|踌躇|蹒跚|蹒跚而行
stun	2	5131	v.	使昏迷	做记录	打瞌睡				stʌn	使震惊|打昏|昏迷|猛击
stupid	3	2704	adj.	愚蠢的	干燥的	酸甜的				'stju:pid	麻木的
sturdy	2	6613	adj.	强健的	潮湿的	蓬松的				'stә:di	健全的|羊晕倒病|羊蹒跚病
style	3	968	n.	风格	车灯	鼓槌				stail	使合潮流|字体|文体|时尚|样式|称呼|类型|设计|风度
subdivide	2	17117	v.	再分	奔跑	扭动				'sʌbdi'vaid	细分
subdue	2	12577	v.	使服从	做记录	打瞌睡				sәb'dju:	克制|减弱|压制|抑制
subjective	2	5947	adj.	主观的	轻柔的	脆弱的				sәb'dʒektiv	个人的|自觉的
submarine	3	6881	n.	潜水艇	温度计	收音机				'sʌbmәri:n	在下滑动|在下疾行|海中的|海底生物|生长在海中的|用潜水艇攻击
submerge	3	11140	v.	使浸水	打瞌睡	做记录				sәb'mә:dʒ	使陷入|淹没|潜入水中
subordinate	2	9779	n.	属下	船票	课表				sә'bɒ:dnit	下级的|使居下位|使服从|次要的|附属物|附属的
subscribe	2	7979	v.	捐献	跳跃	盘起				sәb'skraib	同意|捐款|签署|订阅|认购|赞成|预订
subscript	2	36740	adj.	下标的	蓬松的	褶皱的				'sʌbskript	下标|写在底下的
subscription	2	8304	n.	捐献	讲义	车厢				sәb'skripʃәn	同意|签署|订购|订金|订阅
subsequently	2	5011	adv.	后来	至今	先前				'sʌbsikwәntli	随后
subsidiary	2	7513	n.	子公司	截面图	收音机				sәb'sidiәri	次要的|津贴的|辅助的|辅助者|附件
substance	3	2277	n.	物质	螺帽	窗帘				'sʌbstәns	主旨|实质|本质|牢固|资产
substantially	2	4815	adv.	实质上	意外地	分别地				sәb'stænʃәli	大体上|本质上
subtle	2	3435	adj.	敏锐的	油腻的	轻柔的				'sʌtl	微妙的|灵巧的|狡猾的|稀薄的|精细的|锐敏的
subtract	3	10238	v.	减去	借阅	着陆				sәb'trækt	做减法|减|减少|扣掉
suburb	3	3531	n.	市郊住宅区	跨海大桥	冷却装置				'sʌbә:b	边缘|郊区
subway	3	5383	n.	地铁	月票	玫瑰				'sʌbwei	乘地铁|地道
succeed	3	2018	v.	成功	借阅	跳跃				sәk'si:d	接替|继承|继续
success	3	777	n.	成功	青苔	草原				sәk'ses	成就|胜利
successful	3	1101	adj.	成功的	微凉的	褶皱的				sәk'sesful	一帆风顺的|顺利的
successfully	3	3176	adv.	成功	分别	早先				sәk'sesfjli	有成就|结果良好
succession	3	6389	n.	连续	鞋跟	车厢				sәk'seʃәn	地层次序|演替|继位|继承|继承权
successive	3	8065	adj.	继承的	密封的	弯曲的				sәk'sesiv	接续承运人|连续的
successor	2	5433	n.	继承者	截面图	垃圾桶				sәk'sesә	后继|接任者
suck	3	3618	v.	吸	延误	扭动				sʌk	吮|吮吸|吸入|吸奶|吸收
sudden	3	2868	n.	突然	玫瑰	卷轴				'sʌdn	快速的|忽然|意外的|突然的
suddenly	3	955	adv.	突然	逐步	分别				'sʌdәnli	即刻|即席作成|忽然|急速|意外|迅速
sue	2	3137	v.	控告	卸货	旋转				su:	提出诉讼|提出请求|请求|起诉
suffer	3	1099	v.	遭受	催促	订阅				'sʌfә	受损害|受痛苦|忍受|经历
suffice	2	9294	v.	足够	染红	绕行				sә'fais	有能力|满足
sufficiently	3	5950	adv.	足够	悄然	非常				sә'fiʃәntli	充分
suicide	2	2274	n.	自杀	硬币	鼓槌				'sjuisaid	自杀的|自杀者
suit	3	1411	v.	适合	卸货	遮挡	it may suit you			sju:t. su:t	使适应|合适|套|套装|相称|组|诉讼|请求|起诉
suitcase	2	5600	n.	手提箱	温度计	洗衣机				'sju:tkeis
sullen	2	12817	adj.	愠怒的	弯曲的	静止的				'sʌlәn	沉闷的|阴沉的
sulphur	3	22759	n.	硫	肩膀	食堂				'sʌlfә	硫磺
sum	3	3843	n.	总数	鞋跟	电源				sʌm	合计|总和|总计|概括|概要|系统实用程序和维护|金额|顶点
summary	3	4917	n.	摘要	台阶	船票				'sʌmәri	摘要的|概要|简略的
summit	3	3235	n.	顶点	台阶	绿茶				'sʌmit	政府首脑的|最高级会议|最高级的|最高阶层
summon	2	5691	v.	召唤	缩短	延误				'sʌmәn	传唤|传讯|召集|号召|唤起|振奋|鼓起
sunlight	3	3895	n.	日光	年鉴	水闸				'sʌnlait	太阳光
sunrise	3	7313	n.	日出	窗框	书架				'sʌnraiz	拂晓|黎明
sunset	3	5739	n.	日落	渔网	书架				'sʌnset	晚年
sunshine	3	7752	n.	阳光	鞋跟	肩膀				'sʌnʃain	光明|晴天
super	3	2651	n.	跑龙套角色	跨海大桥	移动硬盘				'sju:pә	上等的|冗员|十分的|极好的|特大号|特大的|特级品|管理人|超级的|过分的|非常
superb	2	6911	adj.	极度的	发霉的	狭窄的				sju'pә:b	华丽的|极好的
superficial	3	8281	n.	表面	小船	食堂				.sju:pә'fiʃәl	外表|肤浅的|表面的|面积的
superficially	2	19088	adv.	表面	立刻	宁愿					一知半解|不深|平方|浅层|浅薄|浮面|肤浅|表皮|表面性
superior	3	3410	n.	长者	台灯	小船				sju:'piәriә	上级|上级的|出众的|占优势的人|高傲的
superiority	2	7766	n.	优越	餐桌	贝壳				sju:.piәri'ɒriti	优越性|高傲
supersonic	2	17396	adj.	超声波的	不均匀的	半透明的				.sju:pә'sɒnik	超声的
superstition	2	11572	n.	迷信	船票	玻璃				.sju:pә'stiʃәn
supervise	2	5603	v.	监督	缩短	收割				'sju:pәvaiz	指导|管理
supervision	2	5614	n.	监督	玻璃	车厢				.sju:pә'viʒәn	管理
supplement	3	5192	n.	补充物	截面图	温度计				'sʌplimәnt	增刊|增补|补充|补编|补角|补遗|附录
supplementary	2	16252	adj.	补足的	静止的	脆弱的				.sʌpli'mentәri	增补的|补充的|追加的
suppose	3	2161	v.	推想	排队	加热				sә'pәuz	以为|假定|假设|想像|料想
suppress	2	4965	v.	镇压	拆开	减速				sә'pres	使止住|平定|抑制|查禁|禁止|禁止出版
supreme	3	1618	adj.	最高的	破旧的	浑浊的	the supreme authority			sju'pri:m	最大的|极端的|终极的|至高|至高的|霸权
surely	3	2410	adv.	的确地	仓促地	横向地				'ʃuәli	保证|保证人|保证金|安全地
surge	2	5029	n.	巨涌	电源	窗帘				sә:dʒ	使汹涌奔腾|急放|汹涌|澎湃|猛冲|电压尖峰|突然放松|颠簸
surgeon	3	3413	n.	外科医生	售票窗口	冷却装置				'sә:dʒәn	军医|外科医师|船医
surgery	3	1793	n.	外科	月票	草原				'sә:dʒәri	手术|手术室|换球术
surname	3	15663	n.	姓	木椅	石灰				'sә:neim	别号|呼以姓氏|绰号|起绰号
surpass	2	6859	v.	超越	缩短	眨眼				sә'pɑ:s	凌驾|胜过
surplus	3	6243	n.	剩余	餐桌	列车				'sә:plәs	剩余的|盈余|过剩|过剩的
surprising	3	2785	adj.	令人惊讶的	可溶解的	带磁性的				sә'praiziŋ
surprisingly	3	3368	adv.	使人惊奇	直截了当	横向地					令人惊讶|出人意外|惊人
surrender	3	5024	v.	交出	缝补	绕行				sә'rendә	使投降|投降|放弃|自首|让与
surround	3	1599	v.	包围	抛掷	擦干				sә'raund	围绕|围绕物|环绕
surroundings	3	6249	n.	环境	玫瑰	工资				sә'rajndiŋz	周围的事物
survival	3	2656	n.	生存	绿茶	食堂				sә'vaivәl	幸存者|残存|赖以生存的
survive	3	1342	v.	生存下来	涂抹颜料	剪断绳索				sә'vaiv	幸免于|幸存|比…活得长|活下来|生存|生还
susceptible	2	7030	adj.	易受影响的	折叠式的	半透明的				sә'septәbl	容许|容许…的|易感动的|易感的
suspect	3	2100	n.	被怀疑者	售票窗口	冷却装置				sә'spekt	不可信的|令人怀疑的|可疑的|嫌疑犯|怀疑|猜想
suspend	3	3775	v.	悬	订阅	卸货				sә'spend	中止|使悬浮|停止偿付债务|吊|悬浮|推迟|暂停
suspension	2	5034	n.	悬挂	书签	玫瑰				sә'spenʃәn	中止|悬浮|悬浮体|悬浮液|暂停
suspicion	3	3762	n.	怀疑	玫瑰	灯笼				sә'spiʃәn	嫌疑|疑心|觉察
suspicious	3	4603	adj.	可疑的	酸甜的	偷懒的				sә'spiʃәs	令人怀疑的|多疑的|怀疑的
swallow	3	3535	n.	燕子	书签	硬币				'swɒlәu	吞下|吞咽|吞没|咽|咽下|喉|忍受|抑制|淹没|耗尽|轻信
swamp	3	6335	n.	沼泽	青苔	树叶				swɒmp	使陷于沼泽|击溃|淹没|清除|进退两难的困境|陷于沼泽
swan	3	11579	n.	天鹅	夕阳	木椅				swɒn	天鹅星座|有才华的诗人|蜿蜒而行|闲荡
swarm	3	8983	n.	群	木椅	台阶				swɒ:m	云集|分群|分蜂群|大群|挤满|攀|爬|群集|聚集一块|蜂群
sway	3	5924	n.	摇摆	木椅	岩浆				swei	使倾斜|使动摇|倾斜|动摇|弄歪|影响|影响力|摇动|支配|统治|转向
swear	3	3330	v.	发誓	颤动	卸货				swєә	使宣誓|咒骂|誓言|诅咒
sweat	3	3696	n.	汗	鼓槌	书签				swet	使出汗|使汗流浃背|冒出水气|出汗|懊恼|榨出|水珠|汗水|流出|渗出|烦恼|焦急|结水珠
sweater	3	4789	n.	毛衣	皮革	问号				'swetә	出汗者|发汗器|毛线衫|运动衫
sweep	3	2639	n.	扫除	岩浆	插座				swi:p	全胜|冲走|刮起|席卷|打扫|扫|扫射|扫荡|扫视|掠过|掸去|猛拉|环视|肃清|范围|袭击|视野
sweeten	2	14697	v.	使变甜	做记录	打瞌睡				'swi:tn	使悦耳|使温和|减轻|加糖于|变甜
sweetness	2	9462	n.	甜蜜	台灯	硬币				'swi:tnis	美妙|芳香
swell	3	4867	n.	增大	草稿	帆布				swel	一流的|优秀的|使上涨|使增大|使膨胀|使骄傲|增强|巨浪|肿胀|膨胀|隆起的部分|骄傲
swift	3	6627	n.	褐雨燕	截面图	指南针				swift	大滚筒|快的|快速爬行的小蜥蜴|敏捷地|敏捷的|立刻的|蝙蝠蛾|迅速地|迅速的
swing	3	2453	n.	摇摆	浓雾	鼓槌				swiŋ	使旋转|使转向|吊运|大摇大摆地走|强节奏爵士音乐的|悬挂|悬挂的|挥舞|振幅|旋转|旋转的|涨落|秋千|节奏|行动自由|转向|音律
Swiss	3	5727	n.	瑞士人	收音机	马蹄铁				swis	瑞士的|瑞士腔调|瑞士风格的
switch	3	2604	n.	开关	小船	铅笔				switʃ	使转轨|切换|变换|摆动|电闸|翻转|转变|转换|转移|软枝|道岔|鞭子
sword	3	4105	n.	刀	月票	草稿				sɒ:d	剑|剑状物|战争|武力
symmetrical	2	13664	adj.	对称的	脆弱的	静止的				si'metrikl	匀称的|均称的
symmetry	2	10174	n.	对称	小船	索道				'simitri	匀称|对称性|对称现象
sympathetic	3	5209	adj.	有同情心的	半透明的	不均匀的				.simpә'θetik	交感神经|合意的|容易感受的人|赞成的
sympathize	3	11121	v.	同情	遮挡	收割				'simpәθaiz	体谅|同意|怜悯
sympathy	3	4270	n.	同情	青苔	铅笔				'simpәθi	交感|吊唁|同感|怜悯|感应|慰问|赞同
symphony	2	7665	n.	交响乐	温度计	垃圾桶				'simfәni	交响曲
symposium	2	11312	n.	讨论会	指南针	洗衣机				sim'pәuziәm	专题报告会|专题论文集|座谈会
symptom	2	2249	n.	症状	螺帽	座垫				'simptәm	征候|征兆
synthesis	2	8268	n.	综合	座垫	鞋带				'sinθisis	合成|组织|综合体
synthesize	2	10905	v.	综合	翻译	缩短				'sinθisaiz	合成
synthetic	3	6824	n.	合成物质	跨海大桥	冷却装置				sin'θetik	人造的|合成的|综合的
system	3	191	n.	系统	工资	列车				'sistәm	体制|体系|分类原则|制度|方式|秩序
systematic	3	5408	adj.	有系统的	折叠式的	带磁性的				.sisti'mætik	体系的|分类上的|分类的|系的|系统的
systematical	1		adj.	有系统的	不均匀的	带磁性的				,sisti'mætikәl	分类学的|彻底的|成体系的|故意的|有秩序的|有组织的
systematically	2	7537	adv.	有系统地	直截了当	仓促地				.sisti'mætikli	有条理地|有组织地
tablet	3	7864	n.	平板	样本	餐桌				'tæblit	匾|片剂|碑|笔记簿|药片|门牌
tabulate	2	18339	v.	作成表	打瞌睡	做记录				'tæbjuleit	作成一览表|使成平面|制表|平板状的|平面的
tack	2	10013	n.	平头钉	小提琴	收音机				tæk	以大头针钉住|大头钉|粗缝针脚|行动方针|附加|食物
tackle	2	4096	n.	工具	岩浆	餐桌				'tækl	固定|处理|复滑车|扭倒|抓住|滑车|装备
tact	2	17499	n.	机智	青苔	肩膀				tækt	手法|生产节拍|老练
tactics	2		n.	策略	鞋跟	列车				'tæktiks	兵法|战术|用兵学
tag	3	4442	n.	标签	课表	卷轴				tæg	口头禅|尾随|标记|标记符|浑名|添饰|碎片|紧紧跟随|结束语|起浑名|连接|附以签条|附加语|附属物
tail	3	2985	n.	尾部	插座	玻璃				teil	为…装尾|从后面而来的|使搭牢|后部|后部的|在后面的|尾部的|尾随|燕尾服|特务|监视|船尾搁浅|跟踪|踪迹|辫子|附于其后|限定继承|限定继承的|随员
tailor	3	7806	n.	裁缝	螺帽	座垫				'teilә	使适应|做裁缝|制作|成衣匠|缝制
tale	3	2239	n.	故事	船票	玻璃				teil	叙述|虚语|诽语|谎言|谣言|陈述
talent	3	2030	n.	天才	鞋跟	窗帘				'tælәnt	天资|才能|有才干的人
tame	3	10816	adj.	驯服的	透明的	褶皱的				teim	乏味的|制服|变得驯服|失去锋芒|平淡的|柔顺的|被开垦的|顺从的|驯养|驯服
tan	3	9634	n.	黄褐色	垃圾桶	收音机				tæn	把…晒黑|晒成棕褐色|狠狠鞭打|鞣|鞣料|鞣皮的|马戏团|黄褐色的
tangle	2	9440	n.	缠结	木椅	帆布				'tæŋgl	乱作一团|使缠结|困惑|混乱|纠纷|纠结的一团|缠住
tank	3	1874	n.	槽	小船	电源				tæŋk	储于箱中|储水池|坦克|柜|池塘|箱|罐
tanker	2	9275	n.	坦克手	截面图	指南针				'tæŋkә	槽车|水槽汽车|油槽|油槽船|油船|空中加油飞机|运油飞机
tap	3	2843	n.	轻打	帆布	插座				'tæp	使流出|分接|向…乞讨|啪塔啪塔地走|开发|接头|敲打出|水龙头|装上嘴子|轻叩|轻拍|轻敲|选择
tape	3	1490	n.	带子	船票	毛毯				teip	以带子绑起|卷尺|带|录音|录音带|测量|磁带|窄带
taper	2	17027	n.	带子操作工	售票窗口	移动硬盘				'teipә	一头逐渐变细|分等级的|小蜡烛|尖塔|尖细|尖细的|渐弱|逐渐减少|锥形
tar	2	11903	n.	焦油	岩浆	电源				tɑ:	怂恿|柏油|水手|涂以焦油|焦油的|玷污
target	3	1281	n.	目标	餐桌	玻璃				'tɑ:git	对准|指标|订指标|靶子
tariff	2	7354	n.	关税	灯笼	车厢				'tærif	价格表|价目表|关税表|收费表|课以关税
task	3	1047	n.	工作	螺帽	插座				tɑ:sk	任务|作业|使辛劳|困难的工作|派给…工作
taste	3	2031	n.	味道	船票	温度				teist	体会|体验|味觉|品味|品尝|审美|察觉…的味道|察觉味道|少量|尝|感受|有某种味道|爱好
tax	3	509	n.	税款	石灰	渔网				tæks	会费|使负重荷|斥责|税|课以税|重负
teaching	3	1638	n.	教学	船票	灯泡				'ti:tʃiŋ	学说|教导
team	3	307	n.	队伍	台阶	树叶				ti:m	协作|把…编成一组|把马套在同一辆车上|组|队|驾驶卡车
tear	3	1905	n.	眼泪	鞋带	电源	a tear fell			tiә. tєә	使分裂|使精神不安|戳破|扯|折磨|拉掉|撕|撕掉|撕破|撕裂|泪滴|流泪|激怒|被撕破|裂缝|赶快|飞奔
tease	2	5458	n.	揶揄	餐桌	玫瑰				ti:z	使起毛|取笑|强求|戏弄|梳理|逗惹
technician	3	4831	n.	技师	台灯	车厢				tek'niʃәn
technique	3	1335	n.	技巧	电源	车票				tek'ni:k	工艺方法|技术|方法
technology	3	585	n.	技术	沙漏	温度				tek'nɒlәdʒi	工业技术|工艺学|技术学|术语
tedious	3	10501	adj.	沉闷的	矮小的	光滑的				'ti:diәs	冗长乏味的
teenager	3	2440	n.	青少年	马蹄铁	收音机				'ti:nidʒә	十三岁到十九岁的少年
telegram	3	12224	n.	电报	渔网	船票				'teli^ræm	一封电报
telegraph	3	26182	n.	电报	窗框	木椅				'teligrɑ:f	打电报|打电报给|显示出要…的样子|流露|电报机|电汇
telescope	3	2759	n.	望远镜	调色板	截面图				'teliskәup	使叠缩|使缩短|叠缩|嵌进|缩短
telex	2	33037	n.	电传	课表	台阶				'teleks	用户电报|用户直通电报|电传打字机
temper	3	6436	n.	硬度	窗帘	月票				'tempә	中和剂|使回火|使缓和|倾向|回火|心情|脾气|调和|锻炼
temperament	2	8423	n.	气质	肩膀	沙漏				'temprәmәnt	性情|性格|禀赋
temperature	3	1622	n.	温度	草稿	书签				'temprәtʃә	发烧|热度
temple	3	3616	n.	圣堂	玻璃	列车				templ	太阳穴|庙宇|教堂|礼拜堂|颞部|颞颥|鬓角
tempo	2	9998	n.	速度	玫瑰	讲义				'tempәu	一着|节奏|进行速度
tempt	3	5592	v.	诱惑	催促	伸展				tempt	冒…风险|吸引|引诱|引起…的兴趣
temptation	3	5906	n.	诱惑	车厢	闪电				temp'teiʃәn	诱惑物
tenable	2	26987	adj.	可守的	结实的	弯曲的				'tenәbl	合理的|成立的|站得住的
tenant	3	5543	n.	承租人	垃圾桶	指南针				'tenәnt	占据者|居住者|房客|租借
tend	3	1039	v.	倾向于	做记录	打瞌睡	tend to agree			tend	护理|易于|有某种的倾向|注意|照料|照顾|走向
tender	3	4225	adj.	嫩的	干燥	透明				'tendә	亲切的|使变嫩|供应船|偿付|偿还|变柔软|审慎的|小船|微妙的|投标|提供|提出|未成熟的|柔软的|棘手的|温柔的|照料|看管人|脆弱的
tense	3	6263	adj.	紧张的	浑浊的	酸甜的				tens	拉紧|拉紧的|时态|紧张
tensile	2	24946	adj.	可拉长的	可溶解的	带磁性的				'tensail	可伸长的|张力的|拉力的|拉的
tension	1	2186	n.	紧张	石灰	讲义				'tenʃәn	不安|使紧张|压力|张力|拉紧|电压
tent	3	3071	n.	帐篷	船票	车灯				tent	住处|住帐蓬|使住帐篷|塞子|塞条|宿营|帷幕|暂时居住|用塞条嵌入|用帐篷遮盖
tentative	2	7722	n.	试验	铅笔	样本				'tentәtiv	暂时的|试验性的
term	3	626	n.	术语	车厢	水闸	a technical term			tә:m	专有名词|价钱|任期|关系|呼|地位|学期|期限|条件|检索词|界石|称|项
terminate	2	7189	adj.	有结尾的	带磁性的	可溶解的				'tә:mineit	使停止|使终止|使结束|满期|终止|结束|结束的
terminology	2	9306	n.	术语	闪电	夕阳				.tә:mi'nɒlәdʒi	名词学|命名法|术语学
terrace	2	6431	n.	阶地	沙漏	贝壳				'terәs	使成有平台屋顶|使成梯田|叠层式的|房屋之平顶|梯田|沿岸防地|阳台|露台
terrain	2	4492	n.	地带	样本	浓雾				'terein	地区|地形|范围|领域
terrible	3	1944	adj.	可怕的	脆弱的	刺耳的				'terәbl	令人恐惧的|极坏的
terrific	3	4237	adj.	非常好的	折叠式的	半透明的				tә'rifik	可怕的|极端的
terrify	2	5828	v.	使恐惧	打瞌睡	做记录				'terifai	恐吓
territory	3	2179	n.	领土	讲义	车厢				'teritәri	地区|推销区域|活动范围|版图|领地
terror	3	2732	n.	恐怖	鼓槌	灯笼				'terә	可怕的人|惊吓|惊悸
terrorist	2	2841	n.	恐怖分子	移动硬盘	跨海大桥				'terәrist	恐怖主义|恐怖份子
test	3	575	n.	测试	座垫	窗框				test	化验|接受测验|检验|甲壳|考验|试验|进行测试
testify	2	2790	v.	证明	借阅	延误				'testifai	作证|声明|表明
testimony	2	2661	n.	证言	索道	玫瑰				'testimәni	声明|证据
textbook	3	4473	n.	教科书	洗衣机	小提琴				'tekstbuk
textile	3	5621	n.	纺织品	垃圾桶	温度计				'tekstail	纺织业|纺织的|织的
texture	2	4413	n.	密度	台阶	座垫				'tekstʃә	纹理|结构
thanksgiving	2	4464	n.	感谢	肩膀	车厢				'θæŋks.giviŋ
theatre	3	1464	n.	戏院	灯泡	石灰					全体观众|剧场|场所|戏剧|戏剧效果|电影院|阶梯式讲堂
theft	2	5367	n.	盗窃	浓雾	夕阳				θeft	偷窃|失窃|盗窃罪|盗窃行为|赃物
theme	3	1655	n.	主题	卷轴	月票				θi:m	话题|题目
theorem	2	17159	n.	定理	温度	毛毯				'θiәrәm	原理
theoretical	3	3781	adj.	理论的	透明的	积雪的				θiә'retikәl	假设的|推理的|理论上的
therapy	2	2142	n.	治疗	车灯	夕阳				'θerәpi	疗法
thereafter	2	6497	adv.	其后	分别	悄声				.ðєәr'æftә	从那时以后
thereby	3	3891	adv.	因此	至今	暂时				'ðєәbai
therefore	3	1161	adv.	因此	悄声	分别				'ðєәfɒ:	所以
therein	2	12928	adv.	在其中	分别地	横向地				.ðєәr'in	在那一点上|在那里
thereof	2	12522	adv.	在其中	分别地	快速地				.ðєәr'ɒv	关于|属于它的|由是|由此
thermal	2	7148	adj.	热的	耐磨	透明				'θә:ml	上升温暖气流|温泉的|热量的
thermometer	3	9651	n.	温度计	洗衣机	小提琴				θә'mɒmitә	体温计
thesis	2	5974	n.	论题	月票	硬币				'θi:sis	论文
thick	3	1721	adj.	厚的	耐热	透明				θik	厚地|口齿不清的|多雾的|密地|暗|最厚处|最密集处|最浓处|浑浊的|浓浓地|浓的|粗壮的|粗线|过分的|迟钝的
thicken	2	8485	v.	变浓	擦干	伸展				'θikәn	使变厚|使模糊|加强|变为复杂|变厚|变得模糊
thickness	3	8553	n.	厚度	窗框	浓雾				'θiknis	含混不清|密度|愚钝
thief	3	5007	n.	小偷	书签	树叶				θi:f	取样|贼
thigh	2	4209	n.	大腿	电源	渔网				θai	股
thirdly	3	19412	adv.	第三	近来	斜着				'θә:dli
thirst	3	10813	n.	口渴	讲义	螺帽				θә:st	渴望
thorn	3	11159	n.	刺	肩膀	车厢				θɒ:n	棘|荆棘
thorough	3	5852	adj.	十分的	沉重的	微凉的				'θʌrә	彻底的
thoroughly	2	4135	adv.	彻底地	仓促地	分别地				'θʌrәli	全面地|周到地|完全地|完善地|绝对地|详尽地|透彻地
thought	3	760	n.	想法	座垫	卷轴				θɒ:t	关心|思想|思维|挂念|的过去式和过去分词
thoughtful	3	5674	adj.	深思的	弯曲的	昂贵的				'θɒ:tful	体贴的
thoughtless	2	20001	adj.	欠考虑的	半透明的	折叠式的				'θɒ:tlis	无深虑的|轻率的
thrash	2	11448	v.	打	猜测	削弱				θræʃ	使逆行|剧烈扭动|打谷|推敲|痛打|胜过|逆行|鞭打|鞭状动作
thread	3	4714	n.	线	皮革	书签				θred	丝|用线穿成|穿线于|穿过|纤维|线程|线索|通过
threat	3	1066	n.	威胁	玻璃	青苔				θret	恐吓|恶兆
threaten	3	1395	v.	恐吓	打印	旋转				'θretn	可能来临|威胁|恫吓|预示…的凶兆
thresh	2	30106	v.	打谷	褪色	弯腰				θreʃ	剧烈扭动|反复研究|推敲|摔打|鞭打
thrifty	2	21446	adj.	节俭的	微凉的	狭窄的				'θrifti	兴旺的|繁茂的
thrill	3	5858	n.	震颤	硬币	绿茶				θril	一阵激动|使激动|使颤动|刺激性|激动|颤抖
thrive	3	4628	v.	繁荣	点燃	凝结				θraiv	兴旺|旺盛|茁壮成长
throat	3	2454	n.	咽喉	河床	木椅				θrәut	喉咙|嗓音|开沟于|用喉音说
throne	3	7253	n.	王座	浓雾	讲义				'θrәun	君主
throng	3	11014	n.	群	月票	硬币				θrɒ:ŋ	人群|众多|使拥塞|在…群集|拥挤的|群集|蜂拥
throughout	3	983	prep.	贯穿	关于	经过	throughout the year			θru:'aut	到处|吞吐量|在各处|自始至终|贯穿全部地|遍及
thrust	3	5904	n.	插	河床	肩膀				θrʌst	刺|口头攻击|延伸|强加|戳|推|推力|插入|猛推
thumb	3	3748	n.	拇指	闪电	样本				θʌm	以拇指拨弄|作搭车手势|用拇指翻旧|笨拙地摆弄|迅速翻阅
thunder	3	8090	n.	雷	小船	列车				'θʌndә	大声喊出|怒喝|打雷|轰隆地发出|轰隆地响|雷声
thus	3	744	adv.	因此	暂时	至今				ðʌs	乳香|到如此程度|如此
tick	3	7358	n.	滴答声	小提琴	马蹄铁				tik	一瞬间|信用|壁虱|标记号于|活动|滴答响|滴答地记录|褥套|赊欠
tickle	2	9498	n.	胳肢	渔网	玻璃				'tikl	使人痒|使发痒|使快乐|痒|觉得痒|逗乐
tide	3	4010	n.	潮	车票	鞋带				taid	使随潮漂流|涨潮|潮汐|潮流|趋势|顺潮行驶|高潮
tidy	3	9867	n.	椅子的背罩	跨海大桥	冷却装置				'taidi	弄整齐|收拾|整理|整齐的|有条理的|装杂物的容器
tie	3	1501	v.	系	绕行	擦干	tie the rope			tai	不分胜负|与…成平局|关系|带子|平局|扎|打结|束缚|约束|线|结合|鞋带|领带|领结
tiger	3	5908	n.	老虎	肩膀	玫瑰				'taigә	凶暴的人|虎
tight	3	2741	adj.	紧的	透明	耐磨				tait	严厉的|吝啬的|密封的|紧紧地
tighten	2	4536	v.	勒紧	减速	计数				'taitn	使变紧|变紧|绷紧
tightly	2	4107	adv.	紧紧地	仓促地	意外地				'taitli	坚固地
tile	2	4880	n.	砖瓦	小船	玫瑰				tail	平铺|瓦片|瓷砖|铺以瓦|铺以瓷砖
tilt	2	5070	n.	倾斜	螺帽	食堂				tilt	使倾侧|使倾斜|倾向|冲|用帆布篷遮盖|翘起|船篷|评击|车篷
timber	3	4896	n.	木材	餐桌	车厢				'timbә	木料|用木材建造
timely	2	7462	adj.	及时的	酸甜的	无效的				'taili	及时地|适时的
timetable	3	8819	n.	时间表	洗衣机	小提琴				'taimteibl
timid	3	11301	adj.	胆小的	刺耳的	狭窄的				'timid	羞怯的
tin	3	5424	n.	锡	问号	夕阳				tin	在…镀锡于|罐头|锡制的|阅读程序|马口铁
tiny	3	1313	adj.	微小的	结实的	生锈的				'taini	很少的
tip	3	1928	n.	建议	玫瑰	卷轴	a useful tip			tip	使倾斜|使翻倒|倾斜|倾覆|告诫|垃圾场|小费|尖端|技巧|指点|提示|暗示|末端|梢|泄露|秘密消息|终端接口处理器|给…小费|给小费|翻倒|装顶端|踮脚走|轻击|顶
tire	3	2850	n.	轮胎	河床	肩膀	a flat tire	tyre		taiә	使厌烦|使疲倦|厌倦|头饰|打扮|疲劳|装轮胎于
tiresome	2	17944	adj.	累人的	陡峭的	蓬松的				'taiәsәm	烦人的
tissue	3	2688	n.	薄的织物	冷却装置	跨海大桥				'tiʃu:	一套|棉纸|组织|薄纱
title	3	1323	n.	头衔	食堂	鞋带				'taitl	书名|冠军|加标题于|名称|字幕|扉页|授予头衔|权利|标题|资格
toad	2	12413	n.	蟾蜍	灯笼	肩膀				tәud	癞蛤蟆|讨厌的家伙
toast	3	6163	n.	吐司	窗框	鼓槌				tәust	使暖和|干杯|敬酒|烘|烤|烤面包
tobacco	3	3010	n.	烟草	年鉴	浓雾				tә'bækәu	香烟
toe	3	3360	n.	足趾	温度	玻璃				tәu	以趾踏触|动脚尖|用脚尖走|脚趾|趾部
toilet	3	3983	n.	厕所	座垫	草稿				'tɒilit	上厕所|打扮|梳妆|给…梳妆打扮
token	2	8924	n.	表征	河床	小船				'tәukәn	代币|表意的|记号|象征的
tolerance	3	4670	n.	宽容	台灯	问号				'tɒlәrәns	允许误差|公差|容忍|容许量|忍受
tolerant	2	9167	adj.	宽容的	积雪的	偷懒的				'tɒlәrәnt	容忍的|能耐受的|能耐的
tolerate	3	4319	v.	宽容	眨眼	计数				'tɒlәreit	容许|有耐力
tomato	3	2400	n.	番茄	卷轴	鞋跟				tә'mɑ:tәu	西红柿
tomb	3	6183	n.	坟墓	鞋跟	书签				tu:m	埋葬|死亡
ton	3	3936	n.	吨	窗框	闪电				tʌn
tone	3	1995	n.	音调	河床	灯笼				tәun	使…的声调和谐|双音频|增强|定音调|思想状态|气氛|状况|给…定色调|色调|语气|语调|音质|颜色调和
tongue	3	2871	n.	舌	岩浆	台灯				tʌŋ	使用舌头|发…的音|吹管乐器|斥责|舔|讲话方式|语言|语言能力
tool	3	1291	n.	工具	闪电	岩浆				tu:l	使用工具|傀儡|机床|用工具加工
top	3	678	n.	顶部	列车	温度				tɒp	TOP协议|上部|上面|加以顶|头等的|最高地位|最高的|极点|盖|结束|超越|达到顶点|陀螺|顶上的|顶端|顶篷|首位|高出|高达
topic	3	1860	n.	主题	台阶	玻璃				'tɒpik	论题|话题
torch	3	7182	n.	火把	讲义	小船				tɒ:tʃ	启发之物|火炬
torment	2	12020	n.	折磨者	小提琴	垃圾桶				'tɒ:ment	使人痛苦的东西|使苦恼|拷问|歪曲|纠缠|苦痛
torpedo	2	12984	n.	鱼雷	座垫	岩浆				tɒ:'pi:dәu	地雷|水雷|用鱼雷袭击|破坏
torque	2	10225	n.	扭转力	洗衣机	马蹄铁				tɒ:k	转矩|项圈
torrent	3	11727	n.	奔流	河床	卷轴				'tɒ:rәnt	倾注|倾盆大雨|迸发
tortoise	3	13299	n.	龟	列车	温度				'tɒ:tәs	行动迟缓的人
torture	3	5272	n.	拷问	车灯	书签				'tɒ:tʃә	使弯曲|折磨|曲解|苦闷
toss	3	2396	n.	投掷	毛毯	船票				tɒs	使不安|抛|掷钱币决定|掷钱币决定某事|摇摆|摇荡|猛抬|被到处扔|辗转|震荡|颠簸
total	3	1038	adj.	总计的	脆弱的	破旧的	the total cost			'tәutl	全体|全体的|全然的|共计为|合计|总数|总的|统统|计算…的总和
touch	3	1166	v.	触摸	擦亮	退还				tʌtʃ	使接触|使轻度受害|少许|弹力|影响到|感动|接触|接近|提到|机灵|格调|涉及|碰|缺点|触|触及|触觉|轻触|达到
touchable	2	35163	adj.	可触的	蓬松的	密封的				'tʌtʃәbl	可使感动的
tough	3	1012	adj.	艰难的	脆弱的	积雪的	a tough decision			tʌf	咬不动的|坚固的|坚韧的|强硬的|恶棍|粗暴的|艰苦的
tour	3	1474	n.	旅游	车灯	闪电				tuә	任期|使巡回演出|周游|巡回|旅行|游历|观光|观光旅行
tow	2	9000	n.	拖	卷轴	毛毯				tәu	拉|拖绳|拖轮|牵引
toward	1	384	prep.	朝向	紧靠	跨过	walk toward the exit			tә'wɒ:d	为了|即将来临的|向|对于|进行中的
towards	3	2004	prep.	向	绕过	源自				tә'wɔ:dz	为了|对于
towel	3	3682	n.	手巾	车灯	问号				'tauәl	擦干身子|毛巾
tower	3	2412	n.	塔	硬币	螺帽				'tauә	堡垒|翱翔|高楼|高耸
toxic	2	4090	adj.	有毒的	透明的	遮光的				'tɒksik	中毒的|毒物的
toy	3	2418	n.	玩具	鼓槌	台阶				tɒi	作为玩具的|供玩耍的|小型的东西|小玩艺儿|戏弄|消遣|玩弄|调情
track	3	1143	n.	轨道	课表	树叶	a railway track			træk	小道|径迹|循路而行|沿轨道运行|用纤拉|留下足迹|磁轨|足迹|跟踪|轨迹|追踪|途径|通过
tract	2	6133	n.	大片土地	移动硬盘	冷却装置				trækt	地带|小册子|束|道
tractor	3	6548	n.	牵引器	小提琴	洗衣机				'træktә	拉纸器|拖拉机|进纸器
trade	3	800	n.	贸易	皮革	灯笼				treid	交易|信风|做买卖|商业|对换|生意|用…进行交换|经商|职业|购物|进行交易|顾客
trademark	2	6787	n.	商标	食堂	铅笔				'treidmɑ:k
trader	2	5021	n.	商人	帆布	讲义				'treidә	交易者|商船
tradesman	2	22615	n.	零售商	马蹄铁	垃圾桶				'treidzmәn	商人|工匠|店主
traditional	3	925	adj.	传统的	无效的	发霉的				trә'diʃәnl	惯例的
traffic	3	1712	n.	交通	问号	帆布				'træfik	交往|交易|交通量|传输量|做买卖|用…作交换|贸易|运输|通信量|通行
tragedy	3	2883	n.	悲剧	皮革	树叶				'trædʒidi	不辛|悲剧作品|惨事|惨案|灾难
tragic	2	4259	adj.	悲惨的	浑浊的	生锈的				'trædʒik	悲剧的
trail	3	1646	n.	踪迹	插座	船票				treil	一串|垂下|小径|尾部|尾随|开出路|拖|拖曳|持枪姿势|痕迹|落后|落后于|蔓生|追踪|飘出
training	3	796	n.	训练	玫瑰	毛毯				'treiniŋ	培养
trait	2	3737	n.	特征	列车	课表				treit	一笔|少许|特性
traitor	3	9963	n.	叛逆者	小提琴	马蹄铁				'treitә	叛国者|叛徒|叛逆|背信者
tram	3	14885	n.	电车轨道	跨海大桥	冷却装置				træm	乘电车|煤车|用煤车运载|纬丝|纬纱
tramp	3	16137	v.	重步行走	通风散热	剪断绳索				træmp	坚实的脚步声|步行|流浪|流浪者|走过|践踏|踩
trample	2	11298	n.	践踏	皮革	青苔				'træmpl	无视|蹂躏
tranquil	2	13037	adj.	安静的	密封的	发亮的				'træŋkwil
transaction	2	3813	n.	交易	列车	铅笔				træn'sækʃәn	事务处理|办理|和解协议|学报
transcend	2	6661	v.	超越	猜测	借阅				træn'send	胜过
transformation	3	3290	n.	变形	玻璃	草稿				.trænsfә'meiʃәn	变化|变换|变质|改革|转化
transformer	3	17547	n.	变压器	截面图	调色板				træns'fɒ:mә	促使变化的人
transient	2	10735	n.	瞬	工资	月票				'trænziәnt	易变的|瞬变现象|瞬变的|瞬变过程|瞬时峰值电压|短暂的|短期居留者|路过的|过境鸟|过渡的|过渡过程
transistor	3	13031	n.	晶体管	垃圾桶	指南针				træn'zistә
transit	2	4859	n.	经过	草稿	水闸				'trænsit	使通过|转变|运输|运输线|运送|通行|通过
translate	3	2729	v.	翻译	排队	传染				træns'leit	被译|解释|调动|转化|转变为|转换
translation	3	4290	n.	翻译	木椅	渔网				træns'leiʃәn	平移|译文|调任|转化|转换|转译
transmission	3	3665	n.	传输	沙漏	岩浆				træns'miʃәn	传送|变速器
transparent	3	5884	adj.	透明的	静止的	微凉的				træns'pærәnt	显然的|清晰的|透明
transplant	3	5386	v.	使移居	做记录	打瞌睡				træns'plɑ:nt	使迁移|移居|移居者|移植|耐移植
transportation	3	2374	n.	运输	贝壳	闪电				.trænspә'teiʃәn	交通车辆|输送|运转|运输费
transverse	2	20982	n.	横断物	调色板	收音机				træns'vә:s	横向的|横的
trap	3	3538	n.	圈套	书签	窗框				træp	使受限制|俘获|存水弯|抓住|设圈套|设陷阱|诡计|诱捕|诱骗|陷井|陷阱
traverse	2	9649	n.	越过	绿茶	样本				'trævә:s	反对|反驳|否认|在…来回移动|屏障|旋转|来回移动|横亘的|横断|横断物|横贯|横贯的|横越|横过|穿过|经过|详细研究
tray	3	4469	n.	托盘	小船	车灯				trei	公文盘|发射箱|淋盘|满盘
tread	2	8263	n.	踏	玫瑰	草原				tred	交尾|梯级|步态|行走|跳|践踏|踩|鞋底
treason	3	12926	n.	叛逆	木椅	绿茶				'tri:zn	不忠|叛国罪|通敌
treasure	3	4074	n.	宝物	卷轴	闪电				'treʒә	珍爱|秘藏|财富|重视
treasurer	2	11019	n.	会计	鼓槌	座垫				'treʒәrә	出纳员|司库|财务主任|财政大臣
treat	3	960	v.	治疗	猜测	拆开	treat an injury			tri:t	作东|宴请|对待|款待|视为|讨论|论述|谈判
treatment	3	745	n.	治疗	草稿	岩浆	medical treatment			'tri:tmәnt	处理|待遇|疗法
treaty	3	2836	n.	条约	草稿	石灰				'tri:ti	协商|协定|协议|谈判
tremble	3	5233	n.	战栗	草稿	夕阳				'trembl	忧虑|摇晃|颤抖
tremendous	3	2768	adj.	巨大的	灰白的	油腻的				tri'mendәs	可怕的|非常的
tremendously	2	8855	adv.	极大地	意外地	分别地				trə'mendəslɪ	极其|极端地|非常
trench	2	6459	n.	渠	河床	车票				trentʃ	在…开沟|开沟|战壕|挖战壕|挖战壕于|沟渠|用战壕围住
trial	3	898	n.	试验	工资	船票	a clinical trial			'traiәl	审判|审讯的|考验|艰苦|试验性的|麻烦事
triangle	3	5605	n.	三角形	截面图	收音机				'traiæŋgl	三个一组|三角|三角关系
triangular	2	12260	adj.	三角形的	半透明的	不均匀的				trai'æŋgjulә	三人间的|三角的
tribe	3	2948	n.	宗族	年鉴	台阶				traib	一群人|族|部落
tribute	2	4953	n.	贡物	皮革	青苔				'tribju:t	礼物|颂辞
trick	3	3068	n.	诡计	帆布	温度				trik	习惯|决窍|哄骗|恶作剧|愚弄|戏弄|有决窍的|欺诈|欺诈的|欺骗|漂亮的|特技的|装饰|谋略|靠不住的
trifle	3	16426	n.	琐事	书签	电源				'traifl	少量|开玩笑|浪费|翻弄|虚度光阴
trim	3	4920	n.	整齐	卷轴	玫瑰				trim	使整齐|修剪|库存管理检查规则程序|情形|整理|整齐的|见风使舵|调整
triple	2	7063	n.	三倍数	洗衣机	马蹄铁				'tripl	三个一组|三倍的|使增至三倍|增至三倍
triumph	3	4638	n.	凯旋	皮革	食堂				'traiәmf	得胜|成功|欢欣|胜利
triumphant	2	10088	adj.	得胜的	遮光的	透明的				trai'ʌmfәnt	得意洋洋的
trivial	2	8180	adj.	琐碎的	昂贵的	密封的				'tiviәl	不重要的|平常的|轻微的
trolley	2	12139	n.	电车	毛毯	课表				'trɒli	乘电车|台车|手推车|用手推车运
troop	3	1137	n.	队伍	贝壳	帆布				tru:p	一群|一队|军队|成群而行|结队|群集
tropic	2	26288	n.	回归线	马蹄铁	温度计				'trɒpik
tropical	3	4182	adj.	热带的	潮湿的	光滑的				'trɒpikl	热情的
trot	2	8347	n.	快步	样本	温度				trɒt	使小跑|小跑|快步走|策马小跑
troublesome	3	9839	adj.	麻烦的	静止的	潮湿的				'trʌblsәm	令人讨厌的
trousers	3	7124	n.	裤子	河床	小船				'trauzәz	长裤
truck	3	1237	n.	卡车	食堂	绿茶				trʌk	交往|以卡车运输|以物易物|实物工资|对…进行交易|废物|废话|来往|蔬菜|货车|驾驶卡车
truly	3	1719	adv.	真实地	快速地	意外地				'tru:li	不假
trumpet	3	8936	n.	喇叭	列车	月票				'trʌmpit	吹喇叭|吹嘘|喇叭声|小号|用喇叭吹出
trunk	3	3533	n.	树干	草原	鼓槌				trʌŋk	中继线|主干|干线|干线的|把…放入旅行箱内|树干的|母线|箱子|箱形的|象鼻|躯干|躯干的
trust	3	1841	n.	信任	问号	讲义				trʌst	依靠|信心|信托的|信赖|受托|委托|托拉斯|托拉斯的|相信|盼望|职责|赊卖给
truth	3	850	n.	事实	肩膀	青苔				tru:θ	实情|真实|真相
tub	3	5418	n.	桶	浓雾	工资				tʌb	洗澡|洗盆浴|浴盆|被放在桶里洗|装入桶
tube	3	2520	n.	管	车灯	帆布				tju:b	使通过管子|把…装管|管子|软管|隧道
tuberculosis	2	9082	n.	肺结核	洗衣机	收音机				tju,bә:kju'lәusis	顿挫性结核
tuck	3	4115	n.	缝褶	河床	列车				tʌk	卷起|塞|打褶|挤进|收藏|活力|缝褶裥|缩拢|船尾突出部|食品|鼓声
tug	2	6210	n.	用力拉	收音机	小提琴				tʌg	拖曳|挣扎|绳索|苦干
tuition	3	5817	n.	学费	工资	索道				tju:'iʃәn	讲授
tulip	2	12259	n.	郁金香	收音机	马蹄铁				'tju:lip
tumble	3	5472	n.	跌倒	窗帘	树叶				tʌmbl	仓促地行动|使摔倒|使滚翻|倒塌|弄乱|摔倒|摔跤|滚动|翻倒|翻斤斗
tuna	2	5993	n.	金枪鱼	调色板	收音机				'tju:nә	金枪鱼肉
tune	3	3646	n.	歌曲	闪电	石灰				tju:n	一致|为…调音|主旋律|使一致|协调|和谐|声调|心情|程度|语调|调整|调谐
tunnel	3	3355	n.	隧道	船票	浓雾				'tʌnl	地下道|挖隧道|掘隧道于
turbine	3	7278	n.	涡轮机	温度计	马蹄铁				'tә:bain
turbulent	3	9806	adj.	狂暴的	破旧的	昂贵的				'tә:bjulәnt	紊乱的|骚乱的
turkey	3	3292	n.	火鸡	浓雾	插座				'tә:ki	土耳其|无用的家伙
turmoil	2	6502	n.	骚动	青苔	浓雾				'tә:mɒil	混乱
turning	3	6215	n.	旋转	样本	硬币				'tә:niŋ	车削|车削工作|转弯处
turnip	3	15232	n.	芜菁	工资	样本				'tә:nip	芜菁甘蓝|萝卜
turnover	2	6125	n.	翻倒	车票	浓雾				'tә:n.әuvә	半圆酥饼|可翻转的|周转|流通|翻转|营业额
turtle	2	6490	n.	海龟	河床	水闸				'tә:tl
tutor	3	9093	n.	家庭教师	移动硬盘	售票窗口				'tju:tә	克制|助教|受家庭教师的指导|导师|当…的教师|当家庭教师|指导|教|监护人|约束
twilight	2	6896	n.	暮光	卷轴	书架				'twailait	微光|微明的|曙光|朦胧状态|黄昏|黎明
twin	3	2376	n.	双胞胎之一	跨海大桥	售票窗口				twin	使成对|双胞胎中一人|双胞胎的|孪生的|怀|成对|成对的|生双胞胎
twinkle	3	12769	n.	闪烁	水闸	船票				'twiŋkl	使闪耀|瞬息|闪耀
twist	3	3759	n.	一扭	台灯	月票				twist	使扭转|使旋转|使混乱|使苦恼|使转动|呈螺旋形|弯曲|扭|扭动|扭曲|拧|捻|新手法|曲折|歪曲|盘绕|编织|缠绕|螺旋状|转向
type	3	590	n.	类型	车票	夕阳				taip	DOS内部命令|作为代表|典型|型|式|打字|标志|样式|榜样|测定类型|用打字机打|符号|键入
typewriter	3	9870	n.	打字机	洗衣机	截面图				'taip.raitә
typhoon	3	21835	n.	台风	鞋跟	浓雾				tai'fu:n
typical	3	1835	adj.	典型的	直线的	发霉的				'tipikl	象征性的
typist	3	22849	n.	打字员	小提琴	指南针				'taipist
tyranny	2	9346	n.	专制	船票	闪电				'tirәni	专横|暴政|苛政
tyrant	2	11629	n.	暴君	船票	绿茶				'taiәrәnt	专制君主|压制他人者
ugly	3	3262	adj.	丑陋的	直线的	平滑的				'ʌgli	不祥的|丑陋的人|邪恶的|险恶的
ultimately	3	1774	adv.	最后	初次	斜着				'ʌltimәtli	总之|最终|终究
ultrasonic	2	21711	n.	超声波	温度计	垃圾桶				.ʌltrә'sɒnik	超音速的
ultraviolet	2	9521	adj.	紫外线的	不均匀的	折叠式的				.ʌltrә'vaiәlit	紫外线
unable	3	2136	adj.	不能的	静止的	浑浊的				ʌn'eibl	不会的|无能力的|无资格的|没有办法的
unanimous	2	8826	adj.	意见一致的	折叠式的	带磁性的				ju:'nænimәs	无异议的
unavoidable	2	11557	adj.	不可避免的	半透明的	可溶解的				.ʌnә'vɒidәbl	不得已的|不能作废的|难免的
unbearable	3	10284	adj.	无法忍受的	半透明的	折叠式的				.ʌn'bєәrәbl	承受不住的
uncertain	3	4291	adj.	不确定的	不均匀的	折叠式的				.ʌn'sә:tn	不可预测的|不确信的|无常的|未定的
uncomfortable	3	3640	adj.	不舒服的	不均匀的	带磁性的				.ʌn'kʌmfәtәbl	不安的|不自在的
unconscious	3	5668	adj.	未意识到的	可溶解的	不均匀的				.ʌn'kɒnʃәs	人事不省的|无意识的|无知觉的|神志丧失的
unconventional	2	9964	adj.	不依惯例的	带磁性的	折叠式的				.ʌnkәn'venʃәnl	非传统的|非常规的
uncover	3	4432	v.	揭露	点燃	染红				.ʌn'kʌvә	揭去盖子|揭开|暴露|脱帽致敬
underestimate	2	6410	n.	低估	卷轴	鞋带				.ʌndәr'estimeit	看轻
undergraduate	3	4751	n.	大学本科生	跨海大桥	售票窗口				.ʌndә'grædjuit	大学生的|大学肄业生
underline	3	9691	v.	画下划线	涂抹颜料	剪断绳索				'ʌndәlain	下划线|作…的衬里|加下划线|图下说明文字|在…下面划线|强调
undermine	2	3697	v.	在…下面挖	涂抹颜料	倒车入库				.ʌndә'main	以阴谋中伤伤害|暗中破坏|暗地里破坏|渐渐破坏
underneath	3	5730	adv.	在下面	仓促地	快速地				.ʌndә'ni:θ	在…的下面
understanding	3	1298	n.	理解	船票	座垫				.ʌndә'stændiŋ	协商|协议|谅解
undertake	3	4035	v.	试图	校准	催促				.ʌndә'teik	从事|保证|同意|承包|承担|接受
undertaking	3	9442	n.	事业	书架	年鉴				.ʌndә'teikiŋ	企业|保证|承担
underwear	2	6524	n.	内衣	灯泡	样本				'ʌndәwєә
undesirable	2	10932	adj.	不受欢迎的	不均匀的	可溶解的				.ʌndi'zaiәrәbl	不受欢迎的人|不合乎社会道德标准的|不法份子|不良份子
undo	3	6632	v.	解开	缩短	眨眼				.ʌn'du:	取消|扰乱|撤消|松开|毁灭|破坏
undoubtedly	3	5545	adv.	无疑	悄声	相继				ʌn'dajtidli	必定|确实地
uneasy	3	6528	adj.	心神不安的	半透明的	可溶解的				.ʌn'i:zi	不稳定的|不自在的|不舒服的
unemployment	2	3492	n.	失业	窗框	课表				.ʌnim'plɒimәnt	失业人数
unexpected	3	3567	adj.	料想不到的	半透明的	带磁性的				.ʌnik'spektid	不能预料的|意外的|突然的
unfair	3	4493	adj.	不公平的	带磁性的	可溶解的				.ʌn'fєә	不正当的|不正直的|偏颇的
unfit	2	13433	adj.	不适当的	不均匀的	可溶解的				.ʌn'fit	不健康的|不胜任的|使不合格|使不相宜
unfold	2	4541	v.	展开	抛掷	扎紧				.ʌn'fәuld	伸展|呈现|开展|开花|打开|披露|挑明
unfortunate	3	4970	adj.	不幸的	静止的	热闹的				.ʌn'fɒ:tʃәnit	不合适的|不吉利的
unfortunately	3	2016	adv.	恐怕	远远	格外				ʌn'fɔ:tjjnәtli	不幸的是
unhappy	3	4717	adj.	不快乐的	带磁性的	可溶解的				.ʌn'hæpi	不幸的|不适当的
uniform	3	3043	n.	制服	车厢	皮革				'ju:nifɒ:m	一律的|始终如一的|统一的
uniformly	2	11160	adv.	一样	独自	至今				'ju:nifɔ:mli	一律|一直不变|一致|一贯|均匀|均匀地|均质|始终如一|相同
unify	2	8008	v.	统一	退还	扭动				'ju:nifai	使成一体
union	3	1658	n.	联盟	螺帽	帆布				'ju:njәn	工会|活接头|结合|联合|联管节
unit	3	966	n.	单位	电源	青苔				'ju:nit	分队|单位的|单元|单元常数|单元的|装置|部件|部队
unite	3	4146	v.	联合	遮挡	擦亮				ju:'nait	使粘合|使结合|使联合|接合|混合|统一
unity	3	3749	n.	一致	闪电	硬币				'ju:niti	个体|单一|统一|联合
universal	3	2642	adj.	全世界的	不均匀的	折叠式的				.ju:ni'vә:sl	一般概念|宇宙的|普遍的|通用的
universally	2	8939	adv.	宇宙	常常	独自					一致|一般|万能|全世界|全体|广泛|广用|普通|普遍|通用
universe	3	2120	n.	宇宙	渔网	浓雾				'ju:nivә:s	星系|范围
university	3	1106	n.	大学	贝壳	树叶				.ju:ni'vә:siti
unjust	3	10866	adj.	不公平的	可溶解的	带磁性的				.ʌn'dʒʌst	不公正的|不公正的人|不合理的
unkind	3	17651	adj.	不仁慈的	不均匀的	带磁性的				.ʌn'kaind	不亲切的
unknown	3	2825	adj.	不知道的	带磁性的	折叠式的				.ʌn'nәun	未知数|未知物|未知的|陌生的
unless	3	1332	conj.	除非	因而	要不				.ʌn'les	除…之外
unlike	3	2468	adj.	不像的	含盐的	脆弱的				.ʌn'laik	不像|不同的|和…不同
unlikely	3	2687	adj.	不太可能的	不均匀的	半透明的				.ʌn'laikli
unlimited	2	6742	adj.	无限的	寒冷的	积雪的				.ʌn'limitid	不受限制的|不定的|无条件的
unload	3	7160	v.	卸货	抛掷	排队				.ʌn'lәud	从…卸下|倾销|卸|卸载|摆脱…之负担
unlock	2	6901	v.	开…的锁	倒车入库	追踪来源				.ʌn'lɒk	开启|揭开|放出|表露|被开启|解出锁定|解放
unlucky	3	13668	adj.	不吉利的	不均匀的	折叠式的				.ʌn'lʌki	不幸的|不祥的
unnecessary	3	5396	adj.	不必要的	折叠式的	带磁性的				.ʌn'nesәsәri
unorthodox	2	14537	adj.	非正统的	不均匀的	折叠式的				.ʌn'ɒ:θәdɒks	异教的
unpaid	2	10099	adj.	未付款的	带磁性的	半透明的				.ʌn'peid	不支薪水的|未付的|未缴纳的
unpleasant	3	6472	adj.	令人不快的	可溶解的	带磁性的				.ʌn'pleznt	使人不愉快的|使人厌恶的|煞风景的
unprecedented	2	4401	adj.	空前的	偷懒的	蓬松的				.ʌn'presidentid	无前例的
unreasonable	2	9239	adj.	不合理的	折叠式的	带磁性的				.ʌn'ri:znәbl	不切实际的|不讲道理的|过度的|非理智的
unreliable	2	10731	adj.	不可靠的	不均匀的	可溶解的				.ʌnri'laiәbl	靠不住的
unsatisfactory	3	14865	adj.	不合格的	带磁性的	可溶解的				'ʌn.sætis'fæktәri	不令人满意的
unstable	3	7097	adj.	不稳定的	可溶解的	半透明的				.ʌn'steibl
unsuitable	3	16738	adj.	不适合的	带磁性的	折叠式的				.ʌn'sju:tәbl	不适当的
untie	2	14160	v.	解开	扎紧	借阅				.ʌn'tai	松开
unusual	3	2037	adj.	不寻常的	可溶解的	折叠式的				.ʌn'ju:ʒu:l	与众不同的|罕见的
unusually	3	6275	adv.	不寻常地	直截了当	分别地				ʌn'ju:ʒәli	异乎寻常地|非常
unwilling	3	6237	adj.	不愿意的	带磁性的	可溶解的				.ʌn'wiliŋ	不服从的|勉强的
up-to-date	3		adj.	最新的	发亮的	密封的		uptodate		'ʌptә'deit	最新式的|最近的|现代化的|现时的|直到现代的|直到现在的
upgrade	2	5927	n.	上坡	座垫	玻璃				'ʌpgreid	上升|使升级|升级|往上|提升|改良品种
uphold	2	5354	v.	支撑	溶解	抛掷				ʌp'hәuld	举起|坚持|支持|确认|赞成|鼓励
upon	3	693	prep.	一…就	与…同在	紧靠	upon arrival			ә'pɒn	在…之上|紧接着|迫近
upper	3	1955	adj.	上面的	积雪的	发霉的				'ʌpә	上级的|上院的|上齿|北部的|后期的|地表的|穿在外面的|较高的|鞋帮
upright	3	7488	adj.	正直的	潮湿的	破旧的				'ʌprait	公正的|垂直的|立杆|竖式的|诚实的
uproar	2	13150	n.	骚动	石灰	夕阳				'ʌprɒ:	喧嚣
upset	3	3388	adj.	弄翻的	防水的	酸甜的				ʌp'set	使不适|使心烦|弄翻|心烦的|打乱|推翻|混乱的|翻倒|颠覆
upside-down	3		adj.	倒置的	酸甜的	遮光的				'ʌpsaid'daun	乱七八糟的|颠倒的
upstairs	3	4381	adj.	楼上的	寒冷的	平滑的				'ʌp'stєәz	向楼上|在楼上|处于更高地位|楼层
upward	3	6144	adj.	向上的	弯曲的	刺耳的				'ʌpwәd	以上
upwards	3	10989	adv.	以上	分别	近来				'ʌpwәdz	向上
uranium	2	7797	n.	铀	车灯	树叶				ju'reiniәm	铀U
urge	3	2261	n.	冲动	讲义	座垫				ә:dʒ	力劝|强烈要求|推动|推动力|竭力主张|迫切的要求|驱策
usage	3	6347	n.	用法	灯泡	月票				'ju:sidʒ	习惯|习惯法|使用|使用情况|使用用途|惯例|惯用法
used	3	1828	adj.	使用过的	可溶解的	带磁性的				'ju:st	习惯的|二手的
useful	3	2026	adj.	有用的	灰白的	蓬松的				'ju:sful	有效的|有益的
useless	3	5657	adj.	无用的	发亮的	矮小的				'ju:slis	无价值|无效|无效的|无用|无益的
user	3	1813	n.	使用者	垃圾桶	洗衣机				'ju:zә	用户
usual	3	2360	adj.	平常的	褶皱的	酸甜的				'ju:ʒuәl	通常的
utensil	2	12652	n.	器皿	草稿	电源				ju:'tensl	用具
utility	3	2578	n.	功用	插座	草稿				ju:'tiliti	公用事业|实用|实用的|实用程序|工具|有多种用途的|有用之物
utilization	2	9879	n.	利用	窗框	车厢				.ju:tilai'zeiʃәn
utilize	3	4264	v.	利用	种植	填满				'ju:tilaiz
utmost	3	11755	n.	极限	台阶	船票				'ʌtmәust	最大限度|最远的|极度|极度的
utter	3	6873	adj.	全然的	浑浊的	狭窄的				'ʌtә	做声|发出声音|发射|发表|完全的|流通|绝对的
vacant	3	6751	adj.	空的	耐热	透明				'veikәnt	空白的|空缺的|空虚的|空闲的|茫然的|闲暇的
vacation	3	2622	n.	假期	船票	列车				vei'keiʃәn	休假|休庭期|停审期
vaccinate	2	15363	v.	预防接种	剪断绳索	倒车入库				'væksineit
vacuum	3	4930	n.	真空	书签	木椅				''vækjuәm	产生真空的|利用真空的|用吸尘器打扫|真空吸尘器|真空的|空间
vague	3	4885	adj.	含糊的	无效的	昂贵的				veig	不清楚的|茫然的
vain	3	10144	adj.	无价值的	可溶解的	带磁性的				vein	徒然的|愚蠢的|空虚的|自负的
validity	2	4542	n.	有效性	马蹄铁	温度计				vә'liditi	正确性
valley	3	2793	n.	山谷	年鉴	窗帘				'væli	凹地|流域|溪谷|谷
valuable	3	2605	adj.	有价值的	带磁性的	不均匀的				'væljuәbl	可估价的|宝贵的|贵重的
value	3	499	n.	价值	车厢	灯笼	the value of work			'vælju:	价格|估价|计算结果|评价|购买力|重视
valve	2	5952	n.	活瓣	鞋跟	渔网				vælv	活门|用阀调节|装阀|阀
van	3	3115	n.	货车	船票	鞋跟				væn	先锋|前卫|前驱|增值网|用货车搬运|篷车
vanish	3	3949	v.	消失	跳跃	加热				'væniʃ	不见|成为零
vanity	3	9493	n.	虚荣心	垃圾桶	截面图				'væniti	时髦的小摆饰|空虚|自负|虚无
vapour	3	7949	n.	汽	灯泡	窗帘				'veipә	使汽化|使蒸发|吹牛|蒸发|蒸气
variety	3	1171	n.	多样性	调色板	指南针				vә'raiәti	变种|多样|杂耍|种类
various	3	859	adj.	不同的	生锈的	发霉的				'vєәriәs	个别的|各式各样的|各种的|多方面的|杂色的|种种的|许多的
vase	3	7044	n.	花瓶	铅笔	螺帽				veis	瓶
vast	3	1965	adj.	巨大的	轻柔的	昂贵的				vɑ:st	大量的|广大的|非常的
vault	2	8437	n.	拱顶	书签	台阶				vɒ:lt	做成圆拱形|地下室|成穹状弯曲|撑竿跳|撑竿跳过|穹窿|窖|跳跃
vector	2	10136	n.	矢量	灯笼	课表				'vektә	传病媒介|向量|导引|给…导航
vegetation	2	6271	n.	植物	草原	座垫				.vedʒi'teiʃәn	增殖|增殖体|生长|贽生物|贽疣
veil	3	7300	n.	面纱	玻璃	毛毯				veil	借口|帐|幕|戴面纱|掩饰|蒙上面纱|遮蔽|遮蔽物|隐藏|面罩
vein	2	5023	n.	血管	玻璃	沙漏				vein	使有脉络|像脉络般分布于|情绪|气质|纹理|静脉
velocity	3	6557	n.	速度	窗帘	索道				vi'lɒsәti	迅速
velvet	3	6154	n.	天鹅绒	调色板	收音机				'velvit	天鹅绒的
vengeance	2	8569	n.	复仇	水闸	课表				'vendʒәns	报仇
vent	2	7608	n.	排气口	截面图	收音机				vent	出口|发泄|排出|给…开孔|通风孔
ventilate	2	23817	v.	使空气流通	倒车入库	剪断绳索				'ventileit	使通风|公开|公开讨论|换气|通风
venture	3	3294	n.	冒险	工资	石灰				'ventʃә	冒…的危险|敢于|风险
Venus	2	9009	n.	金星	毛毯	插座				'vi:nәs	维纳斯
verb	3	8951	n.	动词	索道	车票				vә:b
verbal	2	4037	adj.	用言辞的	不均匀的	带磁性的				'vә:bl	动词的|口头的|口述的|言语的|逐字的
verdict	2	4245	n.	裁决	草稿	河床				'vә:dikt	判决|判断|判断性意见|定论|意见|结论
verge	2	6637	n.	边缘	书架	毛毯				vә:dʒ	下沉|处在边缘|接近|起始点|趋向|边界
verse	2	5446	n.	诗	卷轴	河床				vә:s	作诗|用诗表达|诗句|韵文
version	3	1130	n.	版本	列车	食堂				'vә:ʒәn	一种描述|译文
versus	2	3160	prep.	对	沿着	紧靠				'vә:sәs	相形|诉
vertical	3	4448	adj.	垂直的	蓬松的	褶皱的				'vә:tikl	头顶的|直立的|顶的
vessel	3	2940	n.	船	车厢	树叶				'vesl	器|容器|管|脉管
vest	3	6686	n.	背心	树叶	卷轴				vest	使穿衣服|归属|授予|汗背心|穿衣服
veteran	3	2389	n.	老手	螺帽	课表				'vetәrәn	经验丰富的|老兵|老兵的|老树|老练的|退伍军人
veto	2	7289	n.	否决权	调色板	截面图				'vi:tәu	否决|禁止
vex	3	17663	v.	使烦恼	做记录	打瞌睡				veks	使苦恼|烦恼
via	3	2576	prep.	经由	源自	关于				vaiә	病毒灭活剂|经过|通过
vibrate	3	9666	v.	振动	着陆	分装				'vaibreit	使振动|使摆动|使颤动|摇摆|激动|踌躇|颤动
vibration	3	7418	n.	振动	草原	样本				vai'breiʃәn	颤动
vice	3	9910	n.	恶习	年鉴	窗帘				vais	代替|堕落|恶癖|恶行|缺陷|罪恶|老虎钳|钳住
vicinity	2	9483	n.	附近	灯泡	小船				vi'siniti	近处|邻近|附近地区
vicious	2	6247	adj.	邪恶的	潮湿的	轻柔的				'viʃәs	品性不端的|堕落的|恶性的|恶毒的|恶的|有错误的|缺点的
victim	3	1063	n.	受害人	指南针	马蹄铁				'viktim	牺牲品|牺牲者|被害人|遭难者
victorious	3	11574	adj.	胜利的	透明的	平滑的				vik'tɔ:riәs	得胜的|战胜的
victory	3	1463	n.	胜利	船票	书签				'viktәri	克服|战胜
video	3	1109	n.	影像	草原	灯笼				'vidiәu	图像的|电视|电视的
videotape	1	9894	n.	录相磁带	售票窗口	移动硬盘
view	3	485	n.	看法	肩膀	月票	share your view			vju:	估量|印象|意图|指望|查看|看|考虑|见解|观看|视力|视图|视察|视野|风景
viewpoint	3	6069	n.	观点	温度	课表				'vju:pɒint
vigor	2	9655	n.	精力	灯泡	书架				'vigә	活力
vigorous	3	6236	adj.	精力充沛的	不均匀的	可溶解的				'vigәrәs	元气旺盛的|有力的|茁壮的
vigour	2	7600	n.	精力	书架	玻璃				'vigә	力量|效力|气势|活力
villa	2	10076	n.	别墅	贝壳	铅笔				'vilә
vine	3	5675	n.	藤本植物	移动硬盘	售票窗口				vain	形成藤蔓|葡萄|蔓|藤
vinegar	3	5106	n.	醋	木椅	课表				'vinigә	加醋于|尖酸刻薄
violate	2	2909	v.	违犯	点燃	奔跑				'vaiәleit	亵渎|侵犯|妨碍|违反
violation	2	2870	n.	违反	树叶	台阶				.vaiә'leiʃәn	妨碍|违犯|违背
violence	3	1037	n.	暴力	草稿	肩膀				'vaiәlәns	暴乱|暴虐|暴行|猛烈
violent	3	2158	adj.	暴力的	潮湿的	刺耳的				'vaiәlәnt	凶暴的|极端的|激烈的|猛烈的
violently	2	7809	adv.	猛烈地	快速地	偶然地				'vaiәlәntli	极端地|激烈地
violet	3	14924	n.	堇菜	讲义	皮革				'vaiәlit	堇菜科的|紫罗兰|紫罗兰色的
violin	3	6665	n.	小提琴	温度计	指南针				.vaiә'lin
virgin	2	10055	n.	处女	皮革	卷轴				'vә:dʒin	初始的|处女的|纯洁的|纯的|贞洁的
virtual	3	3675	adj.	虚的	透明	耐热				'vә:tʃuәl	事实上生效的|实质的|实际上起作用的|有效的|虚拟
virtually	3	2046	adv.	事实上	偶然地	悄悄地				'vә:tʃuәli
virtue	3	3362	n.	德行	铅笔	书签				'vә:tju:	优点|功效|效力|美德|贞操
virus	3	2701	n.	病毒	贝壳	列车				'vaiәrәs	毒害|滤过性病毒
visa	2	5525	n.	签证	车厢	皮革				'vi:zә	签发
viscous	2	19766	adj.	粘的	耐热	干燥				'viskәs	粘性的
vision	3	1216	n.	视觉	夕阳	青苔				'viʒәn	幻想|想象|显示|梦见|眼光|视力
visitor	3	1698	n.	参观者	洗衣机	垃圾桶				'vizitә	检查员|检视人|游客|视察人|访客
visual	3	2156	adj.	视觉的	弯曲的	静止的				'viʒuәl	视力的|视觉性记忆优势者
visualize	2	8673	v.	使看得见	通风散热	涂抹颜料				'viʒuәlaiz	使具体化|想象|显形|设想
vitally	1	18464	adv.	极其	独自	相继				'vaitli	与生命有关地|紧要地|致命地
vitamin	3	3715	n.	维生素	收音机	调色板		vitamine		'vaitәmin	维他命
vivid	3	5539	adj.	生动的	酸甜的	寒冷的				'vivid	活泼的|清晰的|逼真的|鲜明的|鲜艳的
vividly	2	9349	adv.	鲜艳	非常	始终					强烈|明亮|有生气|活泼|清晰|生动|逼真|鲜明
vocabulary	3	5564	n.	词汇	鼓槌	河床				vә'kæbjulәri	词汇表|词表
vocal	2	4488	adj.	嗓音的	陡峭的	静止的				'vәukl	元音|声乐作品|声音的|有声的|歌唱的
vocation	2	9913	n.	职业	岩浆	草稿				vәu'keiʃәn	天命|天职|才能|职业上的才能|行业
vocational	2	8293	adj.	职业的	沉重的	微凉的				vәu'keiʃәnl	天职的|职业上的
voice	3	465	n.	嗓音	窗帘	河床	a gentle voice			vɒis	发言权|吐露|喉舌|嗓子|声音|愿望|表达|语态|调音
void	2	6815	n.	空虚	台阶	车灯				vɒid	无人的|无效的|无用的|没有的|空白|空白点|空的|空虚感|空间|空隙|脱墨
volcano	3	6321	n.	火山	螺帽	列车				vɒl'keinәu
volleyball	3	7896	n.	排球	岩浆	鞋带				'vɒlibɒ:l
volt	3	12526	n.	伏特	卷轴	树叶				vәult
voltage	3	9759	n.	电压	帆布	草原				'vәultidʒ	伏特数
volunteer	3	2284	n.	志愿者	截面图	垃圾桶				.vɒlәn'tiә	志愿的|自愿
vote	3	1078	n.	投票	车厢	鞋带				vәut	使投票|公认|得票数|投票决定|投票选举|表决|选举|选举权|选票
vow	2	5464	n.	誓约	螺帽	木椅				vau	发誓|立誓|誓言|许愿|起誓|起誓要|郑重地宣布|郑重宣言
vowel	2	13592	n.	元音	窗框	铅笔				'vauәl	元音的
voyage	3	6619	n.	航行	讲义	草稿				'vɒiidʒ	旅行|航海|航程|航空|航行越过|飞过
vulgar	2	11317	adj.	粗俗的	遮光的	斜向的				'vʌlgә	卑下的|庸俗的|方言的|普通的|通俗的
wade	2	7622	v.	跋涉	奔跑	校准				weid	浅滩|涉水
wag	2	11879	v.	摇摆	分装	弯腰				wæg	喋喋不休|摆动|摇动|爱说笑打趣的人|饶舌
wage	3	2586	n.	工资	年鉴	卷轴				weidʒ	开展|报偿|报应|进行
waggon	3	23206	n.	运货车	收音机	小提琴					囚车|四轮运货马车|小型客车|流动服务车|童车|铁路货车
wagon	1	4194	n.	四轮马车	冷却装置	移动硬盘				'wægәn	囚车|货车|运货车|马车
waist	3	4304	n.	腰部	车厢	青苔				weist	腰
waiter	3	5460	n.	侍者	草稿	螺帽				'weitә
waitress	2	6390	n.	女侍者	指南针	垃圾桶				'weitris	女服务员
waken	3	21433	v.	唤醒	退还	颤动				'weikn	使觉醒|激发|觉醒|醒来
wallet	3	5587	n.	皮夹	夕阳	台灯				'wɒlit	皮包|钱袋
walnut	2	7840	n.	胡桃	月票	石灰				'wɒ:lnәt	胡桃木
wander	3	3183	v.	游荡	翻译	缩短				'wɒndә	在…漫游|徘徊|漫步|离题|蜿蜒|迷路
war	3	349	n.	战争	年鉴	索道				wɒ:	作战|军事|冲突|战争状态|战争的|战斗|战时用的|战术|打仗|斗争|竞争|进行战争
ward	2	5065	n.	病房	船票	温度				wɒ:d	使入病房|保卫|保护|守卫|守护|牢房|监护|行政区|锁孔内的榫舌
wardrobe	2	7918	n.	衣橱	水闸	毛毯				'wɒ:drәub	全部衣服|衣室
ware	2	9728	n.	物品	温度	鞋跟				wєә	商品|器具|小心|意识到的|留心|留神的|知道的|货物|陶器
warehouse	2	4922	n.	仓库	皮革	车灯				'wєәhaus	储入仓库|大商店|货栈
warfare	2	5066	n.	战争	课表	问号				'wɒ:fєә	交战|作战|战事|战斗|斗争|竞争
warmth	3	4749	n.	温暖	鞋带	草稿				wɒ:mθ	暖和|温情|激动|生气
warning	2	2102	n.	警告	毛毯	电源				'wɒ:niŋ	注意的|警告的|警戒|通知|预兆|预告
warrant	2	5999	n.	授权	渔网	帆布				'wɒ:rәnt	令状|使有正当理由|保证|凭证|委任状|批准|担保|授权给|根据|正当理由|证明
wasp	2	11805	n.	黄蜂	书架	车灯				wɒsp	刻毒的人|易怒的人|胡蜂
wasteful	2	12903	adj.	浪费的	结实的	偷懒的				'weistful	不经济的
watchful	2	12369	adj.	注意的	静止的	破旧的				'wɒtʃful	警戒的|警醒的|醒着换过的
waterfall	3	8091	n.	瀑布	绿茶	卷轴				'wɒtәfɒ:l
waterproof	3	12010	n.	防水材料	移动硬盘	冷却装置				'wɒtәpru:f	不透水的|使防水|防水的
watertight	2	23518	adj.	不透水的	带磁性的	折叠式的				'wɒtәtait	不漏水的|无懈可击的
watery	2	10596	adj.	水的	耐磨	透明				'wɒ:tәri	平淡的|水淋淋的|湿的|稀薄的
watt	2	9271	n.	瓦	食堂	浓雾				wɒt	瓦特
wave	3	1398	n.	波浪	温度	河床	a huge wave			weiv	使成波浪形|使波动|使飘扬|挥手示意|挥手致意|挥舞|波|波动|潮涌|突变|起伏|飘动|高潮
wavelength	3	8023	n.	波长	食堂	鞋带				'weivleŋθ
waver	2	9407	n.	动摇	年鉴	书签				'weivә	挥动者|摆动|摇摆|摇曳|犹豫|踌躇|颤抖
wax	3	7228	n.	蜡	玻璃	浓雾				wæks	一阵发怒|上蜡于|变大|增加|增大|月亮渐满|渐盈|蜡状物
weak	3	2070	adj.	不牢固的	不均匀的	可溶解的				wi:k	不充分的|弱的|无力的|无权力的|疲软的|虚弱的|软弱的
weaken	3	4486	v.	削弱	借阅	敲门				'wi:kәn	使虚弱|减弱|变弱|变软弱
weakness	3	3487	n.	虚弱	草稿	温度				'wi:knis	弱点|欲振乏力|薄弱
wealth	3	2559	n.	财富	草原	小船				welθ	丰富|大量|富裕|财产|资源
wealthy	3	3015	adj.	富有的	沉重的	寒冷的				'welθi	丰裕的|充分的
weapon	3	929	n.	武器	草稿	玫瑰				'wepәn	兵器|武装
weary	3	6761	adj.	疲倦的	遮光的	微凉的				'wiәri	不耐烦|使厌烦|使疲倦|厌倦的|厌烦的|生厌|疲乏|萎靡的
weave	3	4893	n.	编法	座垫	绿茶				wi:v	使迂回前进|纺织|组合|织法|编排|编织|编织式样|迂回行进
weaver	2	11920	n.	织布者	截面图	洗衣机				'wi:vә	织工
web	2	3706	n.	网	鼓槌	树叶				web	使落入圈套|卷筒纸|圈套|形成网|织物|织蜘蛛网于|结网|蛛丝|蹼
wedding	3	2176	n.	婚礼	车灯	鞋跟				'wediŋ	结合|结婚|结婚周年纪念日|结婚纪念日
wedge	2	6257	n.	楔子	车票	问号				wedʒ	导致分裂的东西|挤进|楔住|楔入|楔形物|起因
weed	3	4545	n.	杂草	闪电	问号				wi:d	剔除|野草|除…的草|除草
weekday	3	8312	n.	周日	鞋跟	讲义				'wi:kdei	工作日|平日
weekly	3	3220	n.	周刊	工资	车厢				'wi:kli	一周一次|一周一次的|周刊的|周报|每周|每周的
weep	3	5709	n.	哭	温度	毛毯				wi:p	哀悼|哭泣|哭着使|悲叹|流泪|滴下|滴落
weigh	3	2504	v.	称…重量	追踪来源	剪断绳索				wei	把…压弯|有意义|权衡|称分量|考虑|衡量|起锚|过秤|重压
weld	3	15095	n.	焊接处	收音机	调色板				weld	使密接|使成整体|使结合|焊接|焊牢
welfare	3	1933	n.	福利	鞋带	闪电				'welfєә	安宁|幸福|福利事业|福利的
well-known	3		adj.	著名的	积雪的	含盐的					众所周知的|有名的
westward	3	12556	n.	朝西的方向	跨海大桥	冷却装置				'westwәd	向西的
whale	3	4232	n.	鲸	河床	温度				hweil	使惨败|捕鲸|猛揍
wharf	2	17288	n.	码头	绿茶	草稿				hwɒ:f	入坞|卸在码头上|靠码头
whatever	3	776	pron.	无论什么	谁也没有	任意一个				hwɒt'evә
whatsoever	1	6109	pron.	无论什么	任意一个	谁也没有				.hwɒtsәu'evә
wheat	3	4479	n.	小麦	车厢	灯笼				hwi:t
wheel	3	1999	n.	轮子	年鉴	木椅				hwi:l	使旋转|使转向|方向盘|旋转|机构|盘旋|车轮|转动|转弯|轮|重要人物
whenever	3	2314	conj.	每当	假如	以免				hwen'evә	不论何时|每逢
whereas	3	2731	conj.	然而	除非	只要				hwєәr'æz	就…而论|考虑到|鉴于
whereby	2	8497	adv.	靠什么	横向地	意外地				(h)weә'bai	为何|因此|如何|由是|由此|靠那个
wherever	3	3710	adv.	无论哪里	直截了当	悄悄地				hwєәr'evә
whichever	3	10672	pron.	无论那一个	谁也没有	每一样				hwitʃ'evә	任何一个
whilst	3	18717	conj.	当…的时候	以免	反之				wailst	只要|和…同时|尽管|然而|而|虽然
whip	3	4254	n.	鞭子	夕阳	卷轴				hwip	仓促制成|召集|急走|抽打|拍击|搅拌|搅拌器|煽动|车夫|鞭打
whirl	3	8035	n.	回旋	座垫	铅笔				hwә:l	使回旋|使旋转|卷走|发晕|急走|旋转|眩晕
whisker	2	13794	n.	腮须	小船	玫瑰				'hwiskә	一丝儿|晶须|胡须
whisky	3	17204	n.	威士忌酒	跨海大桥	冷却装置				'hwiski	轻便马车
whisper	3	2446	n.	耳语	石灰	样本				'hwispә	低声说|密谈|沙沙地响|沙沙声|谣传
whistle	3	6463	n.	口哨	木椅	沙漏				'hwisl	发嘘嘘声|口哨声|吹口哨|啸啸声|汽笛|用口哨或吹哨传意|用口哨演奏|鸣汽笛
whitewash	3	20142	n.	白色涂料	移动硬盘	冷却装置				'hwaitwɒʃ	得零分的惨败|粉饰
whoever	3	4240	pron.	任何人	所有人	每一样				hu'evә	无论谁
whole	3	467	adj.	整个的	干燥的	无效的	the whole book			hәul	全体|全部|完全之体系|完全的|完整的|所有的|整体|纯粹的
wholesome	2	12893	adj.	有益健康的	带磁性的	半透明的				'hәulsәm	健全的|合乎卫生的|审慎的|有生气的|有益的
wholly	3	6835	adv.	完全地	横向地	偶然地				'hәuli	全部|整个|统统|统统地
wicked	3	7732	adj.	坏的	透明	干燥				'wikid	刻毒的|恶劣的|淘气的|缺德的|邪恶的
widely	3	2175	adv.	广泛地	偶然地	仓促地				'waidli
widen	3	5456	v.	弄宽	缩短	擦亮				'waidn	加宽|变宽|扩大
widow	3	4691	n.	寡妇	玻璃	窗帘				'widәu	使成寡妇|孀妇
width	3	6752	n.	宽度	石灰	窗框				widθ	宽广|广博
wield	2	7460	v.	挥舞	弯腰	伸展				wi:ld	运用
wild	3	1292	adj.	野生的	含盐的	透明的	wild animals			waild	任性的|失控地|失控的|杂乱的|狂暴地|狂热的|疯狂的|荒地|荒野|轻率的|野性的|野蛮的
wilful	2	44654	adj.	任性的	灰白的	加厚的				'wilful	固执的|存心的|故意的|有意的
willing	3	1274	adj.	乐意的	防水的	静止的				'wiliŋ	甘愿的|自愿的
willow	2	10016	n.	柳树	草原	灯笼				'wilәu	柳木制品|柳木制的|柳树的
win	3	361	v.	赢得	跳跃	订阅	win a race			win	影响|成功|打胜|收益|胜利|获胜|赢|达到
winding	2	10105	n.	绕	毛毯	讲义				'waindiŋ	卷|卷绕的|弯曲|弯曲的|线圈|蜿蜒的
windmill	2	12809	n.	风车	灯笼	工资				'windmil
windy	2	8867	adj.	多风的	破旧的	生锈的				'windi	吹牛的|腹胀的|风强的
wine	3	1449	n.	葡萄酒	马蹄铁	收音机				wain	喝酒|暗红色|果酒
wing	3	1889	n.	翅膀	石灰	沙漏				wiŋ	使飞|增加…速度|机翼|派别|空运|给…装上翼|翼|飞行|飞过
wink	2	7901	n.	眨眼	台阶	鞋带				wiŋk	使眼色|眨|瞬间|闪烁
winner	3	1916	n.	胜利者	小提琴	调色板				'winә	优胜者|取胜者
wipe	3	2711	n.	擦拭	青苔	温度				waip	凸轮|打|拭去|揩|擦|涂上|消灭|用力打
wire	3	2370	n.	电线	木椅	硬币				'waiә	打电报|拍电报|用金属丝捆扎|电信|电报|金属丝|铁丝网
wireless	3	5363	n.	无线电	温度计	小提琴				'waiәlis	无线电的|无线的
wisdom	3	2954	n.	智慧	窗框	贝壳				'wizdәm	名言|学识|明智行为|贤人
wise	3	3234	adj.	明智的	轻柔的	油腻的				waiz	劝导|博学的|告诉|慎虑的|教导|教育信息系统|方式|方法|机灵的|狡猾的|知道|聪明的
wit	3	5755	n.	机智	河床	索道				wit	头脑|妙语|智力|机智的人|理智
wither	2	11891	v.	使凋谢	打瞌睡	做记录				'wiðә	使消亡|使畏缩|枯萎|衰退
withhold	2	6650	v.	使停止	做记录	打瞌睡				wið'hәuld	保留|克制|忍住|扣留|拒给
within	3	352	prep.	在…之内	与…同在	位于上方	within two days			wi'ðin	内部|在内心里|在内部|里头
withstand	3	6972	v.	抵住	削弱	猜测				wið'stænd	经得起|顶住
witness	3	1970	n.	证人	工资	皮革				'witnis	作为证据|作证|作证人|目击|目击者|表明|证据|证明|证词
witty	2	9923	adj.	富于机智的	折叠式的	带磁性的				'witi	诙谐的
woe	2	8122	n.	悲哀	样本	台灯				wәu	悲痛|苦痛
wolf	3	4150	n.	狼	问号	毛毯				wulf	大吃|极度穷困|残忍贪婪之人|狼吞虎咽
wonder	3	790	v.	想知道	打瞌睡	做记录	wonder why			'wʌndә	奇迹|怀疑|惊奇|惊愕|惊讶
wonderful	3	1405	adj.	令人惊奇的	带磁性的	不均匀的				'wʌndәful	奇妙的|极好的
wood	3	1236	n.	木材	列车	索道				wud	收集木材|木制品|植林于|给…添加木柴
wooden	3	2512	adj.	木制的	灰白的	微凉的				'wudn	呆笨的|木然的
woodpecker	2	16605	n.	啄木鸟	温度计	调色板				'wudpekә
wool	3	5569	n.	羊毛	贝壳	月票				wul	棉|毛线|毛织物|绒毛|绒线
woollen	3	41582	n.	毛织品	小提琴	指南针				'wulin	羊毛制的
workman	3	12739	n.	工人	列车	讲义				'wә:kmәn	工匠|男工
workpiece	2	34198	n.	工件	帆布	列车				'wә:kpi:s
workshop	3	3130	n.	工场	小船	树叶				'wә:kʃɒp	专题研究组|研讨会|讨论会|车间
world-wide	3		adj.	全球的	无效的	光滑的					遍及全世界的
worldwide	1	4457	adj.	全世界的	半透明的	带磁性的				'wә:ldwaid
worm	3	4993	n.	虫	台灯	水闸				wә:m	使蠕行|小人物|慢慢前进|慢慢地走|蜗杆|螺纹|蠕虫|蠕虫病毒|蠕行|除虫
worse	3	25899	n.	更坏的事	跨海大桥	移动硬盘				wә:s	更坏地|更坏的|更恶劣地|更恶劣的|更恶劣的事|败局
worship	3	5808	n.	崇拜	月票	问号				'wә:ʃip	参加礼拜|尊敬|礼拜
worst	3	33505	n.	最坏	年鉴	玻璃				wә:st	最不利的|最坏的|最坏的时候|最恶劣的|最糟
worthless	3	8848	adj.	无价值的	带磁性的	折叠式的				'wә:θlis	无用的|无益的|无足轻重的
worthwhile	3	6958	adj.	值得的	遮光的	狭窄的				'wә:θ'hwail	值得做的|值得花时间的|有真实价值的
worthy	3	5102	n.	杰出人物	售票窗口	跨海大桥				'wә:ði	值得的|可敬的|有价值的
wound	3	3202	n.	创伤	问号	台阶				wu:nd	伤口|伤害|伤疤|使受伤|打伤|损害|痛苦|的过去式和过去分词
wrap	3	2090	n.	外套	月票	灯笼				ræp	包|包装|包裹物|包起来|卷|围巾|换行|掩护|秘密|穿外衣|约束|缠绕|裹|覆盖|遮蔽|限制|隐藏
wrath	2	9893	n.	愤怒	灯泡	岩浆				rɒ:θ	严酷|愤怒的举动|激怒
wreath	3	9842	n.	花圈	鞋带	树叶				ri:θ	圈状物|花冠|花冠体|花环
wreck	3	7201	n.	失事	电源	食堂				rek	使失事|拆毁|残骸|破坏|营救失事船只
wreckage	1	8825	n.	残骸	木椅	草稿				'rekidʒ	失事|失事遭难|破坏
wrench	2	10376	n.	扳钳	毛毯	课表				'rentʃ	扭伤|扳手|折磨|曲解|歪曲|猛扭|猛绞|痛苦
wrestle	2	6407	n.	摔跤	年鉴	餐桌				'resl	与摔跤|扭斗|搏斗|斗争|斟酌|角力
wretched	2	11796	adj.	可怜的	寒冷的	潮湿的				'retʃid	不幸的|卑鄙的
wring	2	10500	n.	扭绞	青苔	年鉴				riŋ	使痛苦|勒索|感到痛苦|扭|扭动|折磨|拧|挤|绞|蠕动
wrinkle	2	7819	n.	皱纹	绿茶	沙漏				'riŋkl	使起皱纹|妙计|技巧|方法|起皱
wrist	3	3624	n.	手腕	浓雾	绿茶				rist	腕|腕关节
writer	3	980	n.	作家	石灰	月票				'raitә	抄写员|撰稿者|记录器
writing	3	1528	n.	书写	窗帘	河床				'raitiŋ	作品|笔迹|著作
X-ray	1		n.	X光	水闸	车厢	take an X-ray			'eks'rei	X射线的|使用X光|照X光|用X光检查
xerox	2	30041	v.	静电复印	涂抹颜料	倒车入库				'ziәrɒks
yacht	2	7495	n.	快艇	电源	讲义				jɒt	乘游艇|游艇|驾游艇
yard	3	1035	n.	院子	鞋跟	座垫	the back yard			jɑ:d	堆置场|工场|庭院|码
yawn	3	10649	n.	哈欠	卷轴	闪电				jɒ:n	打哈欠|打着哈欠说|裂开
yearly	3	8913	adj.	每年的	发亮的	直线的				'jiәli	一年一度的|一年一次|每年
yearn	2	7999	v.	渴望	溶解	染红				jә:n	同情|怀念|想念
yeast	2	10001	n.	酵母	玻璃	工资				ji:st
yell	3	2628	v.	叫喊	分装	伸展				jel	叫声|呐喊|呐喊欢呼|喊叫着说|喊声|大叫
yield	3	2652	n.	生产量	洗衣机	指南针				ji:ld	使屈服|倒塌|出产|屈服|投资收益|投降|放弃|给予|让出
yielding	2	21183	adj.	生产的	遮光的	静止的				'ji:ldiŋ	屈从的|屈服|易弯曲的|柔顺的
yoke	2	16099	n.	轭	插座	灯泡				jәuk	使匹配|偏转线圈|匹配|束缚|牛轭|磁头组|磁轭|结合|给…上轭|连接
yolk	2	11348	n.	蛋黄	绿茶	月票				jәuk	卵黄|羊毛脂
youngster	3	4797	n.	小孩	木椅	窗帘				'jʌŋstә	儿童|少年|年轻人|青年
youth	3	1397	n.	青年	月票	鼓槌				ju:θ	年轻|青年们|青年时代|青年时期|青春|青春时期
youthful	3	7434	adj.	年轻的	酸甜的	热闹的				'ju:θful	青年的
zeal	3	10184	n.	热心	窗帘	闪电				zi:l	热衷|热诚
zealous	3	15938	adj.	热衷的	密封的	昂贵的				'zelәs	热心的|热情的|热诚的
zebra	3	13912	n.	斑马	台阶	月票				'zi:brә
zinc	2	10443	n.	锌	年鉴	船票				ziŋk	镀锌于
zone	3	1763	n.	地带	窗帘	课表				zәun	使分成地带|分成区|区|区域|卡片顶部的三行区|地区|带|环绕`;
// Noncommercial data blocks from the optional exam-data supplement (CC BY-NC-SA 4.0).
const EXAM_DATA = `abandon	3	1311	91
abbreviation	2	0	0
abide	2	4133	5
abnormal	2	3060	15
aboard	3	3303	12
abolish	3	2507	26
abrupt	2	3730	8
absent	3	2050	41
absolute	3	2439	28
absorb	3	1437	77
abstract	3	1982	44
absurd	2	3061	15
abundant	3	2215	35
abuse	3	1732	56
academy	3	1910	47
accelerate	3	1655	60
accent	3	3304	12
accept	3	543	299
access	3	603	264
accessory	2	3394	11
accident	3	729	209
accommodate	3	2402	29
accompany	3	1928	46
accomplish	3	1714	57
accord	3	150	1184
accordance	3	3305	12
accordingly	3	2993	16
account	3	500	328
accumulate	3	1911	47
accurate	3	1581	66
accuse	3	2075	40
accustom	3	0	0
ache	3	3140	14
achieve	3	665	232
acid	3	3210	13
acknowledge	3	1449	76
acquaint	3	3062	15
acquire	3	954	141
acre	3	3063	15
act	3	540	302
active	3	1155	108
actor	3	1343	88
actual	3	1223	100
acute	3	2823	19
adapt	3	913	151
add	3	454	360
addict	3	2125	38
address	3	746	202
adequate	3	1637	61
adhere	2	3306	12
adjacent	2	4629	2
adjective	3	4630	2
adjust	3	1450	76
admire	3	1816	52
admit	3	1141	110
adolescent	2	1548	68
adopt	3	921	147
adore	2	4789	1
adult	3	463	353
advance	3	838	169
advantage	3	608	262
adventure	3	2329	31
adverb	3	0	0
adverse	2	3489	10
advertise	3	2156	37
advice	3	790	184
advise	3	1238	98
advocate	3	1022	130
aerial	3	4453	3
aesthetic	2	3859	7
affair	3	1438	77
affect	3	501	328
affection	3	2330	31
affiliate	2	3732	8
affirm	2	3986	6
affluent	3	2936	17
afford	3	1014	131
afterward	3	3987	6
against	3	318	528
agent	3	1239	98
aggravate	2	2879	18
aggressive	3	1733	56
agony	2	3490	10
agriculture	3	1047	126
aid	3	961	140
aim	3	829	172
aircraft	3	1890	48
airline	3	1451	76
airplane	3	2182	36
alarm	3	1605	64
album	3	3396	11
alcohol	3	1252	97
alert	3	1800	53
algebra	3	4287	4
alien	2	2585	24
alike	3	2008	43
alive	3	2009	43
allege	3	3615	9
alleviate	2	2669	22
allocate	2	2753	20
allow	3	220	773
allowance	3	2548	25
alloy	2	4633	2
ally	3	2994	16
alone	3	682	224
alongside	3	2626	23
aloud	3	3734	8
alphabet	3	2754	20
alter	3	1163	107
alternate	2	3491	10
alternative	3	1406	80
although	3	434	384
altitude	3	2755	20
altogether	3	1123	113
aluminum	3	3307	12
amateur	3	1801	53
amaze	3	4635	2
ambassador	3	3988	6
ambiguous	2	2280	33
ambition	3	1329	89
ambulance	3	3735	8
amid	3	2183	36
amount	3	547	297
ample	3	3616	9
amplify	2	3492	10
amuse	3	2670	22
analogue	2	0	0
analogy	2	3308	12
analyze	3	1452	76
ancestor	3	2105	39
anchor	3	3736	8
ancient	3	935	145
angel	3	3989	6
angle	3	2995	16
ankle	3	4290	4
anniversary	3	3309	12
announce	3	1453	76
annual	3	1294	93
anonymous	2	3064	15
ant	3	2824	19
antenna	2	4636	2
anticipate	3	1623	62
antique	3	3737	8
anxious	3	1817	52
anyhow	3	4460	3
anyway	3	2126	38
anywhere	3	1802	53
apart	3	1276	95
apartment	3	1472	74
apology	3	2476	27
apparatus	3	3493	10
apparent	3	2216	35
appeal	3	882	157
appear	3	509	323
appendix	2	4798	1
appetite	3	2217	35
applaud	3	3861	7
appliance	3	2218	35
apply	3	600	265
appoint	3	2331	31
appraise	2	4799	1
appreciate	3	1473	74
approach	3	585	273
appropriate	2	936	145
approve	3	1454	76
approximate	3	4638	2
apt	2	4136	5
arbitrary	3	3397	11
arc	2	4292	4
arch	2	4462	3
architect	3	2332	31
architecture	3	2127	38
area	3	313	542
argue	3	553	293
arise	3	1306	92
arithmetic	3	3398	11
army	3	1803	53
arouse	3	1851	50
arrange	3	1426	78
array	2	2586	24
arrest	3	1959	45
arrogant	2	3399	11
arrow	3	4293	4
art	3	339	491
article	3	773	190
articulate	2	3739	8
artificial	3	1166	106
ascend	2	3863	7
ascertain	2	3864	7
ascribe	3	3065	15
ash	3	4138	5
ashamed	3	3212	13
ashore	3	4139	5
aside	3	1494	72
asleep	3	2298	32
aspect	3	776	189
ass	3	0	0
assassinate	2	4800	1
assault	2	3740	8
assemble	3	2157	37
assert	2	2477	27
assess	3	1397	81
asset	3	1461	75
assign	3	1439	77
assimilate	2	3990	6
assist	3	1670	59
associate	3	850	166
assume	3	995	134
assure	3	1865	49
astonish	3	3865	7
astronaut	3	3066	15
astronomy	3	3741	8
athlete	3	1277	95
atmosphere	3	1398	81
atom	3	3618	9
attach	3	733	208
attack	3	842	168
attain	3	2333	31
attempt	3	851	166
attend	3	678	226
attention	3	373	445
attitude	3	516	317
attorney	3	3401	11
attract	3	702	217
attribute	3	1418	79
audience	3	940	144
audio	3	3742	8
augment	3	3620	9
authentic	3	2627	23
author	3	123	1492
authority	3	891	155
autobiography	2	3992	6
automate	3	1715	57
automobile	3	1983	44
auxiliary	2	3743	8
avail	2	4463	3
available	3	565	284
avenue	3	2880	18
average	3	433	385
avert	3	3993	6
aviation	3	3142	14
avoid	3	451	362
await	3	3214	13
awake	3	2707	21
award	3	647	241
aware	3	955	141
awful	3	3067	15
awkward	3	2549	25
axis	3	3404	11
bachelor	3	2756	20
background	3	883	157
backward	3	2757	20
bacon	3	3494	10
bacteria	3	1509	71
badge	3	3622	9
badly	3	1929	46
badminton	3	4803	1
baffle	2	0	0
baggage	3	4295	4
bait	3	4646	2
bake	3	3744	8
balance	3	779	188
balcony	3	4465	3
bald	2	3215	13
ballet	3	3495	10
balloon	3	3866	7
ballot	3	3857	8
bamboo	3	0	0
ban	3	1063	124
band	3	1567	67
bandage	3	4647	2
bang	3	3068	15
bankrupt	3	3216	13
banner	3	3867	7
banquet	3	3623	9
bar	3	1549	68
barber	3	3868	7
bare	3	3069	15
bargain	3	2052	41
barge	2	4804	1
bark	3	4649	2
barn	2	4296	4
barometer	2	0	0
barrel	3	2881	18
barren	2	4297	4
barrier	3	1656	60
base	3	77	2332
baseball	3	3869	7
basement	3	3745	8
basic	3	673	228
basin	3	4298	4
basis	3	1068	123
bat	3	4299	4
batch	3	4805	1
bath	3	3405	11
bathe	3	3994	6
bathroom	3	2938	17
battery	3	2033	42
battle	3	1568	67
bay	3	2672	22
beach	3	1607	64
bead	2	0	0
beam	3	2587	24
bean	3	3624	9
beard	3	3312	12
bearing	3	4650	2
beast	3	4300	4
beauty	3	1462	75
bee	3	3070	15
beetle	2	0	0
beforehand	3	3143	14
beg	3	2758	20
behalf	3	2299	32
behave	3	1330	89
being	3	1055	125
belief	3	742	204
belong	3	1440	77
beloved	3	3995	6
belt	3	1716	57
bench	3	4143	5
bend	3	2883	18
beneath	3	1687	58
benefit	3	279	604
benign	2	4144	5
berry	3	4471	3
besides	3	1638	61
bet	3	2440	28
betray	3	2825	19
beware	2	4472	3
bewilder	2	4653	2
beyond	3	636	244
bible	3	0	0
bicycle	3	2219	35
bid	3	2404	29
bill	3	739	206
billion	3	710	214
bind	3	1495	72
biology	3	1984	44
birth	3	1193	103
biscuit	3	3996	6
bishop	2	3625	9
bite	3	2673	22
bitter	3	2629	23
bizarre	2	3496	10
blade	3	4809	1
blame	3	1224	100
blank	3	193	866
blanket	3	3746	8
blast	3	3747	8
blaze	2	3997	6
bleach	2	4810	1
bleak	2	3626	9
bleed	3	3313	12
blend	3	3748	8
bless	3	3749	8
blind	3	1772	54
blink	2	4146	5
blond	3	4303	4
blood	3	1124	113
bloom	3	3314	12
blossom	3	4656	2
blouse	3	3497	10
blunder	2	3998	6
blunt	2	4304	4
blur	3	3218	13
blush	2	4474	3
board	3	791	184
boast	3	2335	31
boil	3	3144	14
bold	3	3071	15
bolt	3	3871	7
bomb	3	2010	43
bond	3	1734	56
bone	3	2221	35
bonus	3	2827	19
boost	3	1069	123
boot	3	3219	13
booth	3	3999	6
border	3	1510	71
bore	3	2011	43
born	3	4475	3
boss	3	914	151
bottom	3	1619	63
bounce	3	4281	5
bound	3	3858	8
boundary	3	2074	41
bow	3	3498	10
boycott	2	2939	17
brace	2	0	0
brain	3	347	481
brake	3	2759	20
branch	3	1550	68
brand	3	1048	126
brandy	3	0	0
brass	3	4305	4
brave	3	2996	16
breakdown	3	2997	16
breast	3	3145	14
breath	3	1657	60
breathe	3	1735	56
breed	3	1658	60
breeze	3	3750	8
bribe	3	4813	1
brick	3	2366	30
bridegroom	3	0	0
brief	3	1511	71
brilliant	3	2441	28
brisk	2	3406	11
broad	3	1213	101
broadcast	3	1671	59
bronze	2	4476	3
brood	2	4815	1
broom	3	4307	4
brow	3	4477	3
browse	3	3628	9
bruise	2	4308	4
brutal	3	4002	6
bubble	3	2828	19
bucket	3	3072	15
bud	3	3629	9
buddhism	2	0	0
budget	3	1043	127
buffalo	2	3874	7
bug	3	4003	6
bulb	3	3221	13
bulk	3	2630	23
bull	3	4004	6
bullet	3	3875	7
bulletin	3	4479	3
bump	3	3630	9
bunch	3	3315	12
bundle	3	3631	9
burden	3	1283	94
bureau	3	2246	34
burglar	2	4005	6
burn	3	1099	118
burst	3	2479	27
bury	3	1866	49
bush	3	2367	30
business	3	158	1128
butcher	3	4006	6
butt	2	4481	3
butter	3	2631	23
butterfly	3	3500	10
button	3	3073	15
buzz	2	4309	4
bypass	3	3316	12
cabbage	3	0	0
cabin	3	2884	18
cabinet	3	2940	17
cable	3	2551	25
cafe	3	2998	16
cafeteria	3	3501	10
cage	3	3408	11
cake	3	2674	22
calculate	3	1985	44
calendar	3	2760	20
calm	3	1867	49
camel	3	4658	2
camera	3	1717	57
camp	3	1736	56
campaign	3	996	134
campus	3	956	141
canal	3	2885	18
cancel	3	1407	80
cancer	3	977	136
candidate	3	1081	121
candle	3	3409	11
candy	3	3752	8
cane	3	4819	1
cannon	2	4659	2
canoe	2	4148	5
canteen	3	3876	7
canvas	2	4312	4
cap	3	2675	22
capable	3	1263	96
capacity	3	922	147
cape	2	4313	4
capital	3	1156	108
capsule	2	4660	2
captain	3	3877	7
captive	2	3502	10
capture	3	1496	72
carbon	3	947	143
career	3	449	364
cargo	3	3503	10
carpenter	3	3632	9
carpet	3	2632	23
carriage	3	3410	11
carrier	3	2761	20
carrot	3	3754	8
cart	3	2676	22
cartoon	3	2941	17
carve	2	3633	9
cash	3	1264	96
cast	3	2301	32
castle	3	2829	19
casual	3	1930	46
casualty	2	3411	11
catalog	3	3317	12
catastrophe	2	3318	12
category	3	1569	67
cater	3	2508	26
cathedral	2	2336	31
catholic	2	0	0
cattle	3	2762	20
cause	3	230	754
caution	3	2076	40
cave	3	3074	15
cavity	2	4821	1
cease	3	2589	24
ceiling	3	3146	14
celebrate	3	1960	45
cell	3	963	139
cellar	3	4822	1
cement	3	4149	5
censor	2	4150	5
cent	3	1037	128
centigrade	3	4663	2
centre	3	510	322	center
century	3	296	577
ceramic	2	4824	1
cereal	3	3222	13
ceremony	3	1479	73
certain	3	395	417
certificate	3	2763	20
chain	3	1419	79
chairman	3	1774	54
chalk	3	4482	3
challenge	3	427	389
chamber	2	3075	15
champion	3	2886	18
chance	3	598	266
channel	3	1688	58
chaos	3	2999	16
chapter	3	1427	78
character	3	782	187
charge	3	757	197
charity	3	2887	18
charm	3	2186	36
chart	3	2012	43
charter	3	2590	24
chase	3	2405	29
cheat	3	1689	58
cheek	3	3504	10
cheer	3	2303	32
cheese	3	3076	15
chemistry	3	2406	29
cherish	3	2552	25
chess	3	2888	18
chest	3	2942	17
chew	3	3148	14
chicken	3	2053	41
chief	3	901	153
chill	3	3505	10
chimney	3	4151	5
chin	3	4316	4
chip	3	1759	55
chocolate	3	2889	18
choice	3	99	1823
choke	3	3223	13
choose	3	145	1201
chop	3	3755	8
chord	2	4826	1
chorus	3	4317	4
christ	3	0	0
chronic	2	1931	46
chronicle	2	4009	6
church	3	1150	109
cigar	3	4010	6
cigaret	3	0	0
circle	3	1175	105
circuit	3	2553	25
circulate	3	3149	14
circumstance	3	1157	108
circus	3	4483	3
cite	3	1133	112
citizen	3	1038	128
civil	3	1760	55
civilian	3	2633	23
claim	3	535	305
clamp	2	4827	1
clap	3	4666	2
clash	3	3506	10
clasp	2	4484	3
classic	3	2106	39
classify	3	2444	28
classmate	3	1868	49
claw	3	4153	5
clay	3	4318	4
clearing	2	4829	1
clerk	3	1961	45
clever	3	2158	37
client	3	1371	84
cliff	3	2830	19
climate	3	641	243
climax	3	4485	3
climb	3	1307	92
cling	3	2765	20
clinic	3	2408	29
clip	3	3636	9
cloak	2	4669	2
clock	3	988	135
clockwise	3	0	0
closet	2	3413	11
cloth	3	3637	9
clothe	3	1093	119
clown	3	0	0
club	3	1231	99
clue	3	2337	31
clumsy	3	3756	8
cluster	2	3757	8
clutch	2	4671	2
coach	3	1480	73
coal	3	2107	39
coalition	2	3758	8
coarse	3	4830	1
coast	3	1718	57
coat	3	2247	34
cock	3	0	0
code	3	1039	128
cognitive	2	1373	84
coherent	3	3507	10
coil	3	4672	2
coin	3	2248	34
coincide	2	2943	17
cold	3	786	186
collaborate	3	2831	19
collapse	3	1832	51
collar	3	2509	26
colleague	3	884	157
collect	3	997	134
collective	3	2249	34
collide	2	3322	12
colonel	2	0	0
colony	3	2159	37
color	3	1003	132
column	3	2132	38
comb	3	4673	2
combat	3	2187	36
combine	3	1065	124
comedy	3	3224	13
comfort	3	1295	93
command	3	1962	45
commence	3	4487	3
commend	2	4012	6
comment	3	792	184
commerce	3	1737	56
commission	3	1374	84
commit	3	1142	110
committee	3	1570	67
commodity	3	1963	45
common	3	438	382
commonplace	3	3509	10
commonwealth	2	4013	6
communicate	3	1073	122
community	3	424	392
commute	3	2709	21
compact	3	3510	10
companion	3	2250	34
compare	3	557	289
compass	3	4320	4
compatible	3	3511	10
compel	3	2077	40
compensate	3	1818	52
compete	3	908	152
competent	3	2554	25
compile	2	3638	9
complain	3	1143	110
complement	2	3078	15
complete	3	345	488
complex	3	875	159
complicate	3	4154	5
compliment	2	3001	16
comply	3	2678	22
component	3	1932	46
compose	3	2014	43
composite	2	4835	1
compound	3	2160	37
comprehend	3	3150	14
comprehensive	3	2054	41
compress	2	4014	6
comprise	3	3414	11
compromise	3	1964	45
compulsory	3	2766	20
compute	3	2710	21
comrade	3	4836	1
conceal	3	2890	18
concede	2	3759	8
conceit	2	4837	1
conceive	2	2445	28
concentrate	3	1361	86
concept	3	747	202
concern	3	444	373
concert	3	1775	54
concise	2	3639	9
conclude	3	948	143
concrete	3	2251	34
condemn	3	3225	13
condense	3	3878	7
condition	3	439	382
conduct	3	823	173
confer	2	3080	15
conference	3	1090	120
confess	3	3081	15
confidence	3	964	139
configuration	2	4675	2
confine	3	2161	37
confirm	3	1583	66
conflict	3	666	232
conform	3	2055	41
confront	3	1531	69
confuse	3	3512	10
congratulate	3	4015	6
congress	3	1571	67
conjunction	3	3760	8
connect	3	1004	132
conquer	3	2634	23
conscience	3	3415	11
conscious	3	1532	69
consecutive	2	3879	7
consensus	3	2304	32
consent	3	2832	19
consequence	3	793	184
conservative	3	1761	55
conserve	2	2944	17
consider	3	303	560
considerable	3	1463	75
considerate	3	2833	19
consist	3	1204	102
consistent	3	2188	36
console	2	3880	7
consolidate	3	3761	8
conspicuous	2	3082	15
constant	3	1464	75
constituent	2	3513	10
constitute	3	1738	56
constitution	3	2369	30
constrain	2	2945	17
construct	3	1776	54
consult	3	1833	51
consume	3	958	141
contact	3	787	186
contain	3	494	331
contaminate	3	2834	19
contemplate	2	3226	13
contemporary	3	1869	49
contempt	3	2679	22
contend	3	2555	25
content	3	576	278
contest	3	1641	61
context	3	1144	110
continent	3	1428	78
continue	3	417	396
contract	3	1254	97
contradict	3	2635	23
contrary	3	1608	64
contrast	3	1023	130
contribute	3	659	235
contrive	2	3640	9
control	3	321	524
controversy	3	1834	51
convene	2	4016	6
convenient	3	1572	67
convention	3	1870	49
converge	2	3514	10
converse	3	4157	5
convert	3	1871	49
convey	3	1481	73
convict	2	3612	10
convince	3	1214	101
cooperate	3	2556	25
coordinate	3	2636	23
cope	3	1180	104
copper	3	3763	8
cord	3	3323	12
cordial	2	4841	1
core	3	1804	53
corn	3	2480	27
corporation	3	1278	95
corps	3	3881	7
correct	3	586	273
correlate	2	2591	24
correspond	3	179	968
corridor	3	3151	14
corrode	2	0	0
corrupt	3	3641	9
cosmos	3	4159	5
costume	3	3515	10
cottage	3	2767	20
cotton	3	2305	32
couch	3	3764	8
cough	3	3152	14
council	3	1465	75
counsel	3	3765	8
count	3	1056	125
counter	3	1690	58
counteract	2	4324	4
counterpart	3	1659	60
county	3	2835	19
couple	3	691	220
courage	3	2281	33
course	3	257	657
court	3	725	210
courtesy	2	3084	15
cousin	3	2768	20
coward	3	4017	6
cozy	2	3766	8
crab	3	4160	5
crack	3	2163	37
cradle	2	0	0
craft	3	1595	65
crane	3	4161	5
crash	3	1353	87
crawl	3	2892	18
crazy	3	2711	21
cream	3	2015	43
create	3	293	581
creature	3	2222	35
credential	2	3642	9
creep	3	2836	19
crew	3	3002	16
cricket	2	4019	6
crime	3	748	202
cripple	2	3643	9
crisis	3	783	187
crisp	2	4163	5
criterion	3	2409	29
criticize	3	1466	75
crop	3	1049	126
cross	3	818	174
crow	2	4681	2
crowd	3	1181	104
crown	3	3228	13
crucial	3	1672	59
crude	2	2079	40
cruel	3	2946	17
cruise	3	3003	16
crush	3	3883	7
crust	2	4164	5
crystal	3	4165	5
cube	3	3416	11
cucumber	3	3518	10
cue	3	2223	35
culminate	2	4166	5
cultivate	3	1512	71
culture	3	310	549
cumulative	2	3229	13
cunning	2	0	0
cupboard	3	4168	5
curb	3	2133	38
cure	3	1176	105
curious	3	1872	49
curl	3	4169	5
currency	3	2224	35
current	3	567	284
curriculum	3	1596	65
curse	3	3417	11
curtain	3	4170	5
curve	3	2837	19
cushion	3	3767	8
custom	3	1312	91
customer	3	390	424
cycle	3	1284	94
cylinder	2	0	0
cynical	2	4020	6
daily	3	712	214
dairy	3	2771	20
dam	3	1673	59
damage	3	749	202
damn	3	3768	8
damp	3	4682	2
danger	3	876	159
dare	3	2712	21
darling	3	4845	1
dash	3	3004	16
data	3	0	0
dawn	3	2772	20
daylight	3	3645	9
dazzle	2	3769	8
deadly	3	2592	24
deaf	3	3884	7
deal	3	430	387
dean	3	1913	47
death	3	532	307
debate	3	909	152
debt	3	1005	132
decade	3	476	345
decay	3	2773	20
deceive	3	2894	18
decent	3	2338	31
decimal	2	0	0
deck	3	3153	14
declare	3	1552	68
decline	3	536	305
decorate	3	2164	37
decrease	3	1101	118
decree	2	4490	3
dedicate	2	3520	10
deduce	2	3154	14
deduct	2	4846	1
deed	3	2411	29
deem	3	2557	25
deer	3	4328	4
default	2	3155	14
defeat	3	2339	31
defect	3	3085	15
defend	3	1914	47
deficient	3	4492	3
deficit	3	2056	41
define	3	780	188
definite	3	2370	30
defy	3	2895	18
degenerate	2	4847	1
degrade	2	3324	12
degree	3	544	299
delay	3	1215	101
delegate	3	2774	20
delete	3	1533	69
deliberate	3	2282	33
delicacy	2	4329	4
delicate	3	2558	25
delicious	3	2947	17
delight	3	1852	50
deliver	3	1120	114
demand	3	425	391
democracy	3	2189	36
demonstrate	3	1255	97
denote	2	3885	7
denounce	2	4685	2
dense	3	3156	14
dentist	3	2948	17
deny	3	1399	81
depart	3	2949	17
department	3	788	185
depend	3	581	274
depict	2	2682	22
deploy	2	3521	10
deposit	3	2253	34
depress	3	4688	2
deprive	3	1624	62
depth	3	1410	80
deputy	3	3005	16
derive	3	861	162
descend	3	2559	25
describe	3	505	326
desert	3	1609	64
deserve	3	1411	80
design	3	385	430
designate	2	3522	10
desire	3	705	216
desolate	2	0	0
despair	3	3325	12
despatch	3	0	0
despise	2	3887	7
despite	3	800	181
dessert	3	3523	10
destination	3	1934	46
destiny	2	2838	19
destroy	3	1216	101
detach	2	2950	17
detail	3	713	214
detain	2	4330	4
detect	3	1584	66
deteriorate	3	2839	19
determine	3	648	241
deviate	2	4331	4
device	3	720	211
devil	3	3326	12
devise	3	2593	24
devote	3	1675	59
devour	2	4851	1
dew	3	4852	1
diagnose	3	2594	24
diagram	3	4173	5
dial	3	3771	8
dialect	3	3772	8
dialog	3	0	0
diameter	3	4332	4
diamond	3	3646	9
diary	3	3006	16
dictate	3	2371	30
diesel	2	4021	6
diet	3	1006	132
differ	3	1145	110
diffuse	2	4022	6
digest	3	2638	23
dignity	3	2842	19
dilemma	3	2595	24
diligent	3	3419	11
dilute	2	4495	3
dim	3	2843	19
dimension	3	2683	22
diminish	2	1935	46
dine	3	2481	27
dioxide	3	1762	55
dip	3	2596	24
diploma	3	3157	14
direct	3	824	173
directory	2	3891	7
dirt	3	3086	15
disable	3	2225	35
disagree	3	2226	35
disappear	3	1332	89
disappoint	3	4496	3
disapprove	3	3087	15
disaster	3	1074	122
discard	3	2446	28
discern	2	4023	6
discharge	3	3088	15
discipline	3	1075	122
disclose	2	3089	15
discount	3	1691	58
discourage	3	1483	73
discourse	2	3647	9
discover	3	721	211
discrepancy	2	3773	8
disease	3	550	296
disguise	3	3420	11
disgust	3	3774	8
disk	3	4333	4
dislike	3	2109	39
dismay	2	4176	5
dismiss	3	1915	47
disorder	3	1777	54
dispatch	2	3775	8
dispense	2	4689	2
disperse	2	3648	9
displace	2	3327	12
display	3	1040	128
dispose	3	3158	14
disposition	2	3776	8
dispute	3	1585	66
disregard	2	3525	10
disrupt	3	3090	15
dissolve	3	2510	26
distance	3	1057	125
distinct	3	2190	36
distinguish	3	1320	90
distort	2	2896	18
distract	3	1987	44
distress	3	2597	24
distribute	3	1936	46
district	3	1256	97
disturb	3	2134	38
ditch	3	4178	5
dive	3	2775	20
diverse	3	1853	50
divert	2	2776	20
divide	3	978	136
divine	2	3650	9
divorce	3	1586	66
dizzy	3	4024	6
dock	3	4334	4
doctrine	2	3777	8
document	3	1467	75
domain	2	3159	14
dome	2	3526	10
domestic	3	1110	117
dominate	3	1241	98
donate	3	2511	26
donkey	3	3778	8
doom	3	3091	15
dormitory	3	3328	12
dose	3	2447	28
dot	3	3652	9
doubt	3	965	139
dove	3	0	0
downstairs	3	4335	4
downward	3	3092	15
dozen	3	1937	46
draft	3	2057	41
drag	3	2951	17
dragon	3	4693	2
drain	3	3093	15
drama	3	2340	31
drastic	3	2513	26
drawback	2	3329	12
drawer	3	3779	8
dread	2	3895	7
dream	3	660	235
drift	3	2372	30
drill	3	2598	24
drip	3	4855	1
drop	3	722	211
drought	3	1874	49
drown	3	2777	20
drug	3	726	210
drum	3	3896	7
drunk	3	2844	19
dubious	2	3231	13
duck	3	2952	17
due	3	777	189
dull	3	2412	29
dumb	3	4499	3
dump	3	2599	24
duplicate	2	3421	11
durable	3	2953	17
duration	3	3160	14
dusk	3	4694	2
dust	3	3232	13
duty	3	1354	87
dwarf	2	3527	10
dwell	2	2713	21
dye	3	4336	4
dynamic	3	2254	34
eager	3	1497	72
eagle	3	3233	13
earn	3	701	218
earnest	3	3780	8
earthquake	3	1296	93
ease	3	1297	93
eccentric	2	3654	9
echo	3	3330	12
eclipse	2	4856	1
ecology	3	4025	6
economics	3	0	0
economy	3	367	454
ecosystem	2	2058	41
edge	3	1513	71
edible	2	4501	3
edit	3	2191	36
editorial	3	3422	11
educate	3	910	152
effect	3	251	676
efficient	3	1232	99
effort	3	446	371
ego	2	4337	4
eighteen	3	3528	10
eighty	3	3008	16
eject	2	3781	8
elaborate	2	2255	34
elapse	2	4502	3
elastic	2	4503	3
elbow	3	4026	6
elder	3	3331	12
elect	3	2639	23
electricity	3	1285	94
electron	3	4857	1
elegant	3	2714	21
element	3	1242	98
elementary	3	1739	56
elephant	3	3161	14
elevate	3	2341	31
elicit	2	3655	9
eligible	2	2898	18
eliminate	3	1168	106
elite	3	1597	65
eloquent	2	4339	4
elsewhere	3	1484	73
embark	2	3529	10
embarrass	3	3094	15
embassy	3	0	0
embody	2	3095	15
embrace	3	1740	56
embroidery	2	0	0
emerge	3	1008	132
emergency	3	1642	61
emigrate	2	3531	10
emit	3	2560	25
emotion	3	918	148
emperor	3	3897	7
emphasis	3	1233	99
empire	3	2778	20
empirical	2	3782	8
employ	3	949	143
enable	3	781	188
enclose	2	3783	8
encounter	3	1778	54
encourage	3	448	366
endanger	3	2016	43
endeavor	2	2373	30
endow	2	3784	8
endure	3	1966	45
enemy	3	1988	44
energy	3	320	526
enforce	3	2034	42
engage	3	761	196
engine	3	1298	93
engineer	3	1169	106
enhance	3	1009	132
enlarge	3	2374	30
enlighten	3	3096	15
enormous	3	1362	86
enrich	3	2284	33
enroll	3	3097	15
ensue	2	4341	4
ensure	3	825	173
entail	2	3234	13
enter	3	758	197
enterprise	3	1875	49
entertain	3	1719	57
enthusiasm	3	2135	38
entire	3	1468	75
entitle	3	1534	69
entity	2	2561	25
entrepreneur	3	2136	38
envelope	3	3656	9
environment	3	362	459
envisage	2	3785	8
envy	3	3009	16
epidemic	2	2059	41
episode	3	2715	21
epoch	2	4342	4
equal	3	970	138
equate	2	4030	6
equator	2	4863	1
equip	3	1779	54
equivalent	3	2111	39
era	3	1660	60
eradicate	2	4182	5
erect	2	3235	13
errand	2	4695	2
erupt	2	3333	12
escape	3	1234	99
escort	2	4505	3
especially	3	582	274
essay	3	473	347
essence	3	2448	28
establish	3	902	153
estate	3	1587	66
esthetic	2	4864	1
estimate	3	1050	126
eternal	3	3658	9
ethnic	3	1805	53
evacuate	2	4184	5
evaluate	3	1692	58
evaporate	2	3424	11
eve	3	3532	10
event	3	592	270
eventually	3	1016	131
everyday	3	1429	78
evident	3	2080	40
evil	3	1620	63
evoke	2	3334	12
evolve	3	1598	65
ex.a	3	2	50252
ex.able	3	349	479
ex.abort	2	4628	2
ex.about	3	36	4062
ex.above	3	672	228
ex.abreast	2	4788	1
ex.abroad	3	1191	103
ex.acclaim	2	3731	8
ex.according to	3	0	0
ex.accountable	3	3613	9
ex.ace	3	4134	5
ex.across	3	578	275
ex.activate	2	2403	29
ex.acupuncture	2	4452	3
ex.administer	3	3395	11
ex.advent	2	3985	6
ex.adversary	2	4283	4
ex.affix	2	4631	2
ex.afloat	2	4454	3
ex.afraid	3	1262	96
ex.after	3	117	1528
ex.aftermath	2	3860	7
ex.afternoon	3	1192	103
ex.again	3	492	332
ex.age	3	222	771
ex.agenda	3	2475	27
ex.aggregate	2	4455	3
ex.agitate	2	4790	1
ex.ago	3	392	422
ex.agree	3	609	261
ex.ahead	3	1108	117
ex.aide	2	0	0
ex.aids	3	0	0
ex.ail	2	4456	3
ex.air	3	493	331
ex.air-conditioning	3	0	0
ex.airborne	2	4284	4
ex.airport	3	1109	117
ex.aisle	3	3614	9
ex.akin	2	4285	4
ex.ale	2	4286	4
ex.align	2	3733	8
ex.all	3	50	3043
ex.allergic	2	4457	3
ex.alley	3	4632	2
ex.allot	2	4135	5
ex.allude	2	4791	1
ex.allure	2	4634	2
ex.almighty	2	0	0
ex.almost	3	389	425
ex.aloft	2	0	0
ex.along	3	571	281
ex.already	3	419	395
ex.also	3	126	1446
ex.always	3	299	570
ex.am	3	0	0
ex.amass	2	4792	1
ex.amend	2	4288	4
ex.amiable	2	4793	1
ex.ammunition	2	4458	3
ex.among	3	285	594
ex.and	3	4	28550
ex.anecdote	2	3617	9
ex.anew	3	4289	4
ex.angry	3	1831	51
ex.anguish	2	4794	1
ex.animal	3	326	511
ex.animate	2	4459	3
ex.annex	2	4795	1
ex.annoy	3	2365	30
ex.another	3	217	782
ex.answer	3	37	3908
ex.antagonism	2	0	0
ex.antibiotic	2	3211	13
ex.antonym	2	4796	1
ex.any	3	146	1199
ex.anybody	3	2671	22
ex.anything	3	604	264
ex.ape	2	3738	8
ex.app	3	2051	41
ex.appal	2	4797	1
ex.appease	2	4637	2
ex.apple	3	1015	131
ex.apprentice	2	4291	4
ex.april	3	0	0
ex.apron	2	0	0
ex.aptitude	3	4461	3
ex.arbitrate	2	0	0
ex.archive	2	3141	14
ex.ardent	2	4639	2
ex.arena	2	4640	2
ex.aristocrat	2	3862	7
ex.arm	3	1529	69
ex.armor	2	0	0
ex.around	3	271	617
ex.arrive	3	890	155
ex.artery	2	4641	2
ex.artifact	2	4137	5
ex.artillery	2	0	0
ex.as	3	13	8258
ex.ask	3	198	839
ex.aspire	2	3400	11
ex.assorted	2	0	0
ex.assortment	2	4140	5
ex.astray	2	4801	1
ex.asylum	2	4642	2
ex.at	3	19	6378
ex.atlas	2	4643	2
ex.atop	3	4294	4
ex.atrocity	2	0	0
ex.attic	3	4802	1
ex.auction	2	3619	9
ex.audit	2	3991	6
ex.auditorium	3	4644	2
ex.august	3	0	0
ex.aunt	3	3213	13
ex.authorize	3	2937	17
ex.autonomous	2	3402	11
ex.autumn	3	4645	2
ex.avenge	3	0	0
ex.away	3	336	496
ex.awe	3	3403	11
ex.awesome	3	4141	5
ex.axe	3	3621	9
ex.baby	3	632	246
ex.baby boom	3	0	0
ex.backup	3	4464	3
ex.backyard	3	3310	12
ex.bad	3	297	575
ex.bag	3	1606	64
ex.bail	3	4142	5
ex.ball	3	2334	31
ex.banana	3	3311	12
ex.bank	3	245	687
ex.banknote	3	4648	2
ex.barbecue	3	4466	3
ex.barracks	2	0	0
ex.basket	3	2882	18
ex.basketball	3	2478	27
ex.bass	2	4467	3
ex.battalion	3	4806	1
ex.batter	2	4468	3
ex.beak	2	0	0
ex.bear	3	534	306
ex.beat	3	1530	69
ex.because	3	91	1932
ex.beckon	2	4651	2
ex.become	3	122	1500
ex.bed	3	1366	85
ex.beef	3	2628	23
ex.beer	3	2184	36
ex.before	3	161	1103
ex.begin	3	238	707
ex.believe	3	207	806
ex.bell	3	2550	25
ex.belly	3	4469	3
ex.below	3	521	314
ex.benevolent	2	4470	3
ex.beset	2	4807	1
ex.beside	3	2708	21
ex.besiege	2	0	0
ex.best	3	4652	2
ex.best-seller	3	0	0
ex.better	3	4145	5
ex.between	3	159	1116
ex.beverage	3	3217	13
ex.bibliography	2	4654	2
ex.big	3	237	713
ex.bilateral	2	4301	4
ex.bin	3	3870	7
ex.binoculars	2	0	0
ex.biochemistry	3	4473	3
ex.biography	3	2128	38
ex.biotechnology	3	4302	4
ex.bird	3	867	161
ex.birthday	3	2129	38
ex.bit	3	1064	124
ex.bitch	3	0	0
ex.black	3	640	243
ex.blackboard	3	4808	1
ex.blackmail	2	4655	2
ex.bloc	2	4811	1
ex.block	3	1211	101
ex.blog	3	2588	24
ex.blow	3	2220	35
ex.blue	3	1212	101
ex.blueprint	3	2826	19
ex.bluff	2	4657	2
ex.boat	3	1758	55
ex.body	3	376	442
ex.bolster	2	4147	5
ex.book	3	186	898
ex.boom	3	1639	61
ex.borrow	3	1455	76
ex.botany	2	0	0
ex.both	3	152	1172
ex.bother	3	1912	47
ex.bottle	3	1478	73
ex.bouquet	2	0	0
ex.bout	2	0	0
ex.bowel	3	0	0
ex.box	3	857	163
ex.boxing	3	0	0
ex.boy	3	566	284
ex.bracket	3	1351	87
ex.brag	3	4812	1
ex.brand-new	3	0	0
ex.breach	2	4306	4
ex.bread	3	2185	36
ex.break	3	435	384
ex.breakfast	3	1253	97
ex.breakthrough	3	2300	32
ex.brew	2	3627	9
ex.bride	3	3872	7
ex.bridge	3	1640	61
ex.briefcase	3	4000	6
ex.brigade	2	4814	1
ex.bright	3	1391	82
ex.bring	3	267	623
ex.brink	2	4001	6
ex.brochure	3	3873	7
ex.broke	3	0	0
ex.broker	3	3220	13
ex.brother	3	1149	109
ex.brown	3	1582	66
ex.brunch	3	0	0
ex.brush	3	2442	28
ex.buck	3	3499	10
ex.buckle	3	4478	3
ex.buddy	3	0	0
ex.buffer	2	0	0
ex.buffet	3	4816	1
ex.build	3	240	706
ex.bully	3	3407	11
ex.bumper	3	0	0
ex.bureaucrat	2	4480	3
ex.bus	3	1100	118
ex.businessman	3	1773	54
ex.bust	2	3751	8
ex.busy	3	1167	106
ex.but	3	30	4929
ex.buy	3	258	656
ex.by	3	15	6895
ex.bystander	3	4817	1
ex.cab	3	4310	4
ex.calcium	2	4311	4
ex.calf	3	4818	1
ex.call	3	212	790
ex.calling	3	0	0
ex.calorie	3	1125	113
ex.can	3	27	5333
ex.caption	2	0	0
ex.car	3	227	765
ex.caravan	2	4820	1
ex.carbohydrate	2	3753	8
ex.card	3	695	219
ex.cardboard	3	4661	2
ex.cardinal	2	4662	2
ex.care	3	278	607
ex.carry	3	541	302
ex.carton	2	4314	4
ex.case	3	323	521
ex.cashier	3	4315	4
ex.casino	2	2677	22
ex.cat	3	1594	65
ex.catch	3	696	219
ex.cauliflower	2	0	0
ex.celebrity	2	2130	38
ex.cell-phone	3	0	0
ex.celsius	3	0	0
ex.cemetery	2	4823	1
ex.census	2	2131	38
ex.centimeter	3	4664	2
ex.certify	2	3319	12
ex.chair	3	1408	80
ex.champagne	3	4007	6
ex.chancellor	2	3147	14
ex.change	3	100	1810
ex.chant	2	0	0
ex.chapel	2	4008	6
ex.chat	3	2302	32
ex.cheap	3	892	155
ex.check	3	429	388
ex.chef	3	2368	30
ex.child	3	86	2149
ex.china	3	860	162
ex.choir	2	4665	2
ex.cholesterol	3	4152	5
ex.chopstick	3	4825	1
ex.chore	3	2764	20
ex.chunk	2	3320	12
ex.cinema	3	2443	28
ex.city	3	214	789
ex.civic	2	3634	9
ex.clan	2	4011	6
ex.clarity	3	3077	15
ex.class	3	247	682
ex.classroom	3	957	141
ex.clause	3	3412	11
ex.clean	3	703	217
ex.cleanse	2	4667	2
ex.clear	3	518	316
ex.clear-cut	3	0	0
ex.clearance	2	4828	1
ex.clench	2	0	0
ex.clergy	2	4668	2
ex.cliche	2	3635	9
ex.click	3	2407	29
ex.clog	2	4670	2
ex.clone	3	1372	84
ex.close	3	372	448
ex.clothes	3	0	0
ex.cloud	3	2013	43
ex.cocaine	2	3321	12
ex.cockpit	2	0	0
ex.cocktail	2	3000	16
ex.coconut	2	4831	1
ex.coexist	2	0	0
ex.coffee	3	1352	87
ex.cohesion	3	0	0
ex.college	3	187	885
ex.colon	3	0	0
ex.come	3	127	1430
ex.comet	2	4832	1
ex.comic	2	3508	10
ex.comma	3	0	0
ex.commemorate	2	4486	3
ex.commune	3	4833	1
ex.company	3	136	1267
ex.compartment	2	4319	4
ex.compassion	2	4321	4
ex.complacent	2	4488	3
ex.complexion	2	4834	1
ex.concurrent	2	0	0
ex.condolence	2	4838	1
ex.conducive	2	3079	15
ex.confederation	2	4674	2
ex.confide	2	4489	3
ex.confucian	3	0	0
ex.congregate	2	4839	1
ex.connotation	2	4155	5
ex.conscientious	3	4156	5
ex.conspire	2	4322	4
ex.consulate	2	4840	1
ex.contagious	2	4676	2
ex.contingent	2	4973	1
ex.convoy	2	4677	2
ex.cook	3	711	214
ex.cookie	3	3227	13
ex.cool	3	1409	80
ex.cop	3	3762	8
ex.copy	3	1240	98
ex.copyright	3	2162	37
ex.coral	2	2891	18
ex.cork	2	4678	2
ex.corner	3	2078	40
ex.cornerstone	3	4158	5
ex.corporal	2	0	0
ex.corpse	2	0	0
ex.cosmetic	2	4323	4
ex.cosmopolitan	2	4842	1
ex.cost	3	248	682
ex.could	3	124	1479
ex.countdown	3	4843	1
ex.counterfeit	2	4679	2
ex.country	3	144	1204
ex.countryside	3	2252	34
ex.coup	2	0	0
ex.coupon	3	3083	15
ex.courtyard	3	3516	10
ex.cover	3	700	218
ex.cowboy	3	2769	20
ex.crackdown	2	0	0
ex.cracker	3	4844	1
ex.cram	2	4018	6
ex.crate	2	4680	2
ex.crave	2	4162	5
ex.credible	2	3517	10
ex.credit	3	736	207
ex.crocodile	3	0	0
ex.crouch	2	4325	4
ex.crumble	2	4326	4
ex.crunch	2	3882	7
ex.cry	3	858	163
ex.cub	2	0	0
ex.cuisine	2	3519	10
ex.cult	2	4167	5
ex.cup	3	1933	46
ex.curfew	2	0	0
ex.curtail	2	0	0
ex.custody	2	3644	9
ex.customs	3	0	0
ex.cut	3	459	355
ex.cute	3	4327	4
ex.cyberspace	3	2770	20
ex.dad	3	2680	22
ex.dance	3	1551	68
ex.dark	3	1331	89
ex.dart	2	4683	2
ex.database	3	1873	49
ex.date	3	937	145
ex.daughter	3	1367	85
ex.day	3	148	1194
ex.dead	3	1482	73
ex.deadline	3	2108	39
ex.deadlock	2	0	0
ex.dear	3	2893	18
ex.debris	2	2410	29
ex.debut	2	4684	2
ex.december	3	0	0
ex.decide	3	265	632
ex.deep	3	740	206
ex.defer	3	4491	3
ex.delude	2	0	0
ex.demographic	2	2681	22
ex.dent	3	4848	1
ex.dental	3	3418	11
ex.deplete	2	3770	8
ex.deplore	2	4686	2
ex.deport	2	4687	2
ex.depot	2	3886	7
ex.depreciate	2	0	0
ex.derail	2	4171	5
ex.deregulate	2	4849	1
ex.desk	3	1674	59
ex.desktop	3	4493	3
ex.deter	2	4172	5
ex.detergent	2	4494	3
ex.detriment	2	4850	1
ex.devastate	2	2840	19
ex.develop	3	215	788
ex.diabetes	3	2841	19
ex.dictionary	3	1965	45
ex.die	3	677	227
ex.differentiate	2	3888	7
ex.difficult	3	355	473
ex.dig	3	2637	23
ex.digit	3	3524	10
ex.dime	3	3889	7
ex.dinner	3	969	138
ex.dinosaur	2	3890	7
ex.diplomat	3	4174	5
ex.disarm	2	4853	1
ex.disco	3	0	0
ex.discord	2	0	0
ex.discreet	2	4497	3
ex.discriminate	3	3230	13
ex.discuss	3	932	146
ex.dish	3	1986	44
ex.disintegrate	3	3892	7
ex.dismantle	2	4175	5
ex.dissent	2	4177	5
ex.dissertation	2	4854	1
ex.dissident	2	0	0
ex.distill	2	0	0
ex.dividend	2	3649	9
ex.do	3	22	5932
ex.doctor	3	468	349
ex.dodge	2	4690	2
ex.dog	3	1070	123
ex.dogma	2	4498	3
ex.dole	2	3651	9
ex.doll	3	3893	7
ex.dollar	3	784	187
ex.dolphin	3	2283	33
ex.door	3	1007	132
ex.double	3	1030	129
ex.dough	2	4691	2
ex.down	3	231	748
ex.downgrade	2	4692	2
ex.download	3	2512	26
ex.downtown	3	2684	22
ex.doze	2	3894	7
ex.draw	3	527	310
ex.dress	3	1573	67
ex.dressing	2	0	0
ex.drink	3	661	235
ex.drive	3	341	490
ex.dropout	3	3007	16
ex.dry	3	1257	97
ex.dual	3	2845	19
ex.dub	2	3653	9
ex.during	3	218	780
ex.dynasty	3	4500	3
ex.each	3	54	2924
ex.ear	3	2110	39
ex.early	3	241	704
ex.earth	3	485	337
ex.east	3	1553	68
ex.easter	2	0	0
ex.easy	3	356	470
ex.easy-going	3	0	0
ex.eat	3	298	571
ex.egg	3	1344	88
ex.eggplant	3	0	0
ex.eight	3	1082	121
ex.eighth	3	4179	5
ex.either	3	594	269
ex.electoral	2	4338	4
ex.eleven	3	2897	18
ex.else	3	723	211
ex.email	3	1286	94
ex.emancipate	2	4858	1
ex.embargo	2	4859	1
ex.embed	2	3530	10
ex.eminent	2	4340	4
ex.empty	3	1520	70
ex.emulate	2	4027	6
ex.enact	2	4028	6
ex.encyclopedia	2	4974	1
ex.end	3	134	1303
ex.endorse	2	4029	6
ex.enjoy	3	460	355
ex.enlist	2	4180	5
ex.enough	3	327	511
ex.enquire	3	4860	1
ex.entrust	2	4861	1
ex.envelop	2	4862	1
ex.envoy	2	0	0
ex.epic	2	4181	5
ex.equity	2	4031	6
ex.erase	3	3332	12
ex.erode	2	3657	9
ex.err	3	4183	5
ex.escalate	2	4504	3
ex.esteem	2	2306	32
ex.ethic	3	1891	48
ex.etiquette	2	2285	33
ex.euro	3	4696	2
ex.evade	2	3423	11
ex.even	3	125	1465
ex.evening	3	1258	97
ex.ever	3	396	417
ex.every	3	223	769
ex.everybody	3	1521	70
ex.everyone	3	593	270
ex.everything	3	616	258
ex.everywhere	3	1554	68
ex.example	3	202	822
ex.except	3	652	239
ex.excerpt	2	1498	72
ex.excuse	3	1741	56
ex.exercise	3	669	229
ex.expect	3	360	463
ex.exponent	2	0	0
ex.expressway	3	4698	2
ex.eye	3	436	384
ex.eyebrow	3	3537	10
ex.fabulous	2	4185	5
ex.face	3	301	567
ex.factory	3	893	155
ex.fail	3	450	363
ex.fall	3	338	492
ex.family	3	166	1070
ex.far	3	210	794
ex.farm	3	583	274
ex.fascist	2	4701	2
ex.fast	3	437	383
ex.fat	3	1102	118
ex.father	3	601	265
ex.feat	2	3901	7
ex.february	3	0	0
ex.federation	3	2846	19
ex.feel	3	165	1077
ex.few	3	173	1011
ex.field	3	519	316
ex.fifteen	3	2081	40
ex.fifth	3	1499	72
ex.fifty	3	1574	67
ex.fill	3	411	400
ex.film	3	846	167
ex.find	3	88	2070
ex.fine	3	1146	110
ex.fingerprint	3	3788	8
ex.finish	3	737	207
ex.fire	3	741	206
ex.fireworks	3	0	0
ex.first	3	106	1659
ex.fiscal	2	3166	14
ex.fish	3	1196	103
ex.fit	3	674	228
ex.five	3	359	467
ex.flavor	3	3427	11
ex.flip	2	3428	11
ex.flirt	2	4865	1
ex.floor	3	979	136
ex.flower	3	1743	56
ex.fly	3	1083	121
ex.foe	2	4346	4
ex.folklore	2	4866	1
ex.food	3	143	1217
ex.foot	3	903	153
ex.football	3	1575	67
ex.footprint	3	2483	27
ex.for	3	8	13733
ex.foreign	3	602	265
ex.foresight	3	4703	2
ex.foretell	2	4513	3
ex.forfeit	2	0	0
ex.forget	3	820	174
ex.form	3	290	585
ex.format	3	2257	34
ex.fortify	2	4868	1
ex.forty	3	2309	32
ex.forward	3	1010	132
ex.four	3	108	1617
ex.fourteen	3	2562	25
ex.franchise	2	0	0
ex.frantic	2	3908	7
ex.free	3	374	445
ex.freeway	3	4516	3
ex.freshman	3	2167	37
ex.friday	3	0	0
ex.friend	3	287	589
ex.from	3	18	6455
ex.front	3	981	136
ex.fruit	3	1515	71
ex.fuck	3	0	0
ex.full	3	506	325
ex.fun	3	1375	84
ex.fusion	2	4871	1
ex.futile	2	4037	6
ex.future	3	273	613
ex.gadget	3	2452	28
ex.game	3	474	347
ex.garden	3	1300	93
ex.gate	3	2228	35
ex.gender	3	1000	133
ex.genre	2	3791	8
ex.get	3	80	2258
ex.gift	3	1031	129
ex.giggle	2	4874	1
ex.girl	3	668	230
ex.give	3	76	2373
ex.given	3	0	0
ex.glacier	2	4351	4
ex.glad	3	2780	20
ex.glamor	2	0	0
ex.gland	2	4875	1
ex.glass	3	1536	69
ex.gloom	3	4518	3
ex.go	3	74	2394
ex.good	3	113	1571
ex.goodbye	3	3794	8
ex.gorge	2	4876	1
ex.gospel	2	0	0
ex.grade	3	574	279
ex.gram	3	3012	16
ex.grandchild	3	2415	29
ex.grandparent	3	2378	30
ex.grass	3	1644	61
ex.gravitation	3	4877	1
ex.great	3	154	1166
ex.green	3	785	187
ex.grid	2	3104	15
ex.grill	2	4878	1
ex.ground	3	813	176
ex.group	3	249	681
ex.grow	3	233	734
ex.guess	3	2258	34
ex.guest	3	1111	117
ex.guideline	3	1626	62
ex.gut	3	3342	12
ex.gym	3	2848	19
ex.habitat	3	2260	34
ex.hack	3	2605	24
ex.hair	3	1522	70
ex.half	3	371	450
ex.halfway	3	2782	20
ex.hand	3	332	502
ex.handicraft	2	3913	7
ex.happy	3	738	207
ex.harass	2	4707	2
ex.hard	3	246	686
ex.hat	3	2564	25
ex.have	3	6	15599
ex.haven	2	1610	64
ex.havoc	2	4356	4
ex.haze	3	4041	6
ex.he	3	17	6542
ex.head	3	563	285
ex.health	3	209	796
ex.hear	3	75	2376
ex.heart	3	642	243
ex.heartfelt	3	4879	1
ex.heavy	3	869	161
ex.hectare	3	3916	7
ex.hectic	2	4194	5
ex.hello	3	3797	8
ex.help	3	107	1637
ex.her	3	71	2437
ex.here	3	522	314
ex.hereby	3	0	0
ex.heroin	2	3548	10
ex.hers	3	3798	8
ex.herself	3	1126	113
ex.hi	3	3017	16
ex.hibernate	2	4708	2
ex.high	3	111	1585
ex.high-tech	3	0	0
ex.hijack	3	3175	14
ex.hill	3	1555	68
ex.him	3	0	0
ex.himself	3	663	233
ex.his	3	40	3761
ex.hive	2	4709	2
ex.hobby	3	2486	27
ex.hockey	2	3176	14
ex.hold	3	324	518
ex.holiday	3	843	168
ex.home	3	174	1009
ex.homeland	3	4046	6
ex.homework	3	1279	95
ex.homosexual	3	0	0
ex.hope	3	587	272
ex.horse	3	1878	49
ex.hospitable	3	4196	5
ex.hospital	3	765	194
ex.hot	3	1017	131
ex.hotdog	3	0	0
ex.hotel	3	770	192
ex.hour	3	236	728
ex.house	3	309	550
ex.housework	3	2196	36
ex.how	3	87	2125
ex.humane	2	4710	2
ex.humiliate	2	4530	3
ex.hundred	3	687	221
ex.hurdle	2	0	0
ex.hurry	3	2169	37
ex.husband	3	830	172
ex.hybrid	2	3178	14
ex.hygiene	2	3672	9
ex.hyphen	3	0	0
ex.hypocrisy	2	4711	2
ex.i	3	28	5332
ex.ice	3	966	139
ex.iceberg	2	3018	16
ex.icon	2	4532	3
ex.idea	3	219	780
ex.idol	2	4197	5
ex.if	3	57	2794
ex.ill	3	859	163
ex.illicit	2	0	0
ex.imminent	2	4198	5
ex.important	3	204	816
ex.impromptu	2	0	0
ex.in	3	5	28481
ex.inborn	2	3674	9
ex.incumbent	2	4712	2
ex.indebted	2	4713	2
ex.indict	2	0	0
ex.indigenous	2	3919	7
ex.influenza	3	0	0
ex.infringe	2	4714	2
ex.inmate	2	0	0
ex.innovate	3	3347	12
ex.instead	3	426	390
ex.intangible	3	4363	4
ex.interrogate	2	0	0
ex.into	3	90	2016
ex.intrude	3	3922	7
ex.irrational	3	3022	16
ex.irrigate	3	4206	5
ex.isle	2	4717	2
ex.its	3	62	2572
ex.itself	3	634	245
ex.january	3	0	0
ex.jargon	2	4054	6
ex.jeep	3	0	0
ex.jetlag	3	4055	6
ex.job	3	109	1606
ex.jockey	2	4887	1
ex.join	3	933	146
ex.journalism	3	2116	39
ex.judicial	2	4719	2
ex.judiciary	2	4888	1
ex.juice	3	2908	18
ex.july	3	0	0
ex.jump	3	1346	88
ex.june	3	0	0
ex.jurisdiction	2	4367	4
ex.just	3	85	2152
ex.juvenile	2	3438	11
ex.keep	3	184	919
ex.key	3	693	220
ex.kind	3	286	593
ex.kindergarten	3	2789	20
ex.kitchen	3	1336	89
ex.knife	3	4369	4
ex.knock	3	2347	31
ex.know	3	119	1511
ex.knowhow	3	0	0
ex.lad	2	4538	3
ex.lake	3	1841	51
ex.land	3	612	260
ex.landmark	2	3554	10
ex.language	3	182	928
ex.laptop	3	2489	27
ex.large	3	213	790
ex.lash	2	0	0
ex.lass	3	0	0
ex.last	3	176	982
ex.late	3	398	416
ex.laugh	3	1538	69
ex.lavish	2	4893	1
ex.league	3	2963	17
ex.learn	3	110	1597
ex.leave	3	224	769
ex.left	3	0	0
ex.leg	3	2170	37
ex.legislate	3	4722	2
ex.lend	3	1842	51
ex.lenient	2	4723	2
ex.lesbian	2	0	0
ex.lesson	3	923	147
ex.let	3	580	275
ex.letter	3	130	1422
ex.levy	2	3677	9
ex.library	3	877	159
ex.lie	3	706	216
ex.life	3	102	1722
ex.light	3	441	378
ex.like	3	93	1918
ex.limelight	2	0	0
ex.listen	3	189	883
ex.little	3	244	688
ex.live	3	118	1524
ex.livelihood	3	3353	12
ex.logo	3	3925	7
ex.long	3	103	1714
ex.look	3	156	1145
ex.loom	2	3110	15
ex.loophole	3	4725	2
ex.loot	2	0	0
ex.lot	3	315	536
ex.lotion	2	0	0
ex.lottery	2	3557	10
ex.love	3	497	329
ex.low	3	280	604
ex.lucrative	2	3926	7
ex.lunch	3	1302	93
ex.lure	2	2793	20
ex.lyric	2	4896	1
ex.machine	3	517	317
ex.mail	3	959	141
ex.mainstream	3	2457	28
ex.make	3	38	3882
ex.malignant	2	4729	2
ex.mandate	2	3680	9
ex.maneuver	2	0	0
ex.many	3	67	2493
ex.map	3	1993	44
ex.mar	2	1695	58
ex.march	3	1725	57
ex.march.month	3	0	0
ex.market	3	282	600
ex.massage	3	3808	8
ex.match	3	939	145
ex.maternal	2	4730	2
ex.math	3	789	185
ex.matter	3	401	411
ex.may	3	65	2528
ex.may.month	3	0	0
ex.maybe	3	1558	68
ex.me	3	4546	3
ex.meal	3	795	184
ex.mean	3	128	1424
ex.meat	3	1218	101
ex.mechanize	3	4547	3
ex.medicare	3	0	0
ex.medication	2	2727	21
ex.medicine	3	760	197
ex.meet	3	442	374
ex.meeting	3	683	224
ex.member	3	458	356
ex.memorandum	3	3928	7
ex.mend	3	2966	17
ex.mention	3	881	158
ex.mentor	2	3681	9
ex.menu	3	2020	43
ex.metabolism	2	3258	13
ex.metaphor	2	3929	7
ex.meter	3	2090	40
ex.meticulous	2	0	0
ex.metro	3	4064	6
ex.middle	3	572	281
ex.middle-class	3	0	0
ex.midwife	2	0	0
ex.milestone	2	3357	12
ex.militia	2	0	0
ex.milk	3	1646	61
ex.millimeter	3	4903	1
ex.million	3	314	540
ex.mind	3	366	457
ex.mindset	2	3031	16
ex.mine	3	2201	36
ex.minute	3	116	1538
ex.miss	3	478	345
ex.mistake	3	754	198
ex.modern	3	584	274
ex.mold	3	3809	8
ex.mom	3	2021	43
ex.moment	3	743	204
ex.monarchy	2	3933	7
ex.monday	3	0	0
ex.money	3	197	841
ex.monotony	2	4551	3
ex.month	3	422	393
ex.moon	3	2144	38
ex.morale	2	3562	10
ex.more	3	21	6132
ex.morning	3	801	181
ex.most	3	68	2477
ex.mother	3	469	349
ex.mountain	3	1290	94
ex.mouth	3	1897	48
ex.move	3	292	582
ex.mow	2	4906	1
ex.much	3	101	1727
ex.mule	3	4553	3
ex.multilateral	2	4907	1
ex.music	3	453	361
ex.must	3	142	1218
ex.my	3	147	1197
ex.myself	3	1629	62
ex.name	3	400	412
ex.narrate	3	4379	4
ex.nationwide	3	2654	23
ex.navigate	2	2493	27
ex.near	3	637	244
ex.necessary	3	599	266
ex.need	3	105	1667
ex.negate	3	0	0
ex.negligent	2	4911	1
ex.neither	3	1170	106
ex.never	3	294	581
ex.new	3	60	2672
ex.news	3	201	830
ex.newspaper	3	610	261
ex.next	3	384	434
ex.nice	3	1524	70
ex.night	3	495	331
ex.nil	2	0	0
ex.nine	3	1378	84
ex.ninety	3	3033	16
ex.ninth	3	3446	11
ex.no	3	78	2321
ex.nobody	3	1474	74
ex.noise	3	1027	130
ex.none	3	1316	91
ex.noodle	3	4913	1
ex.noon	3	4068	6
ex.nor	3	905	153
ex.north	3	1019	131
ex.nose	3	2204	36
ex.not	3	16	6608
ex.note	3	423	393
ex.noteworthy	2	4555	3
ex.nothing	3	559	287
ex.november	3	0	0
ex.now	3	112	1575
ex.nude	3	0	0
ex.numb	2	4734	2
ex.number	3	162	1090
ex.nurse	3	1060	125
ex.o'clock	3	0	0
ex.observatory	2	4915	1
ex.obsess	2	3564	10
ex.obstruct	2	4735	2
ex.october	3	0	0
ex.odds	3	0	0
ex.off	3	242	700
ex.office	3	378	441
ex.often	3	167	1047
ex.old	3	168	1044
ex.old-fashioned	3	0	0
ex.olympic	3	0	0
ex.on	3	9	12004
ex.once	3	135	1271
ex.one	3	29	5193
ex.ongoing	3	2730	21
ex.online	3	406	409
ex.only	3	72	2425
ex.onset	2	4383	4
ex.open	3	333	501
ex.operative	2	3362	12
ex.opt	3	2611	24
ex.optic	2	3813	8
ex.or	3	26	5362
ex.orange	3	2854	19
ex.ordeal	2	4073	6
ex.order	3	361	462
ex.other	3	56	2891
ex.ought to	3	0	0
ex.our	3	83	2178
ex.ours	3	2612	24
ex.ourselves	3	1104	118
ex.out	3	84	2168
ex.outdated	3	0	0
ex.outfit	2	3939	7
ex.outgoing	3	4917	1
ex.outing	3	4737	2
ex.outside	3	657	236
ex.outskirts	3	0	0
ex.over	3	114	1554
ex.overhaul	2	4560	3
ex.override	2	0	0
ex.oversee	3	4226	5
ex.oversight	3	4919	1
ex.overstate	2	3570	10
ex.overturn	2	3114	15
ex.own	3	164	1078
ex.ozone	3	3940	7
ex.pact	2	4074	6
ex.paddy	3	0	0
ex.page	3	1034	129
ex.pair	3	1662	60
ex.palace	3	2694	22
ex.panorama	2	4741	2
ex.paper	3	364	458
ex.paperback	3	3817	8
ex.paradigm	2	4564	3
ex.parasite	2	0	0
ex.pardon	3	4227	5
ex.parent	3	169	1044
ex.parish	2	0	0
ex.park	3	1035	129
ex.parole	2	4742	2
ex.parrot	2	4920	1
ex.partisan	2	4743	2
ex.party	3	658	236
ex.pass	3	520	315
ex.passage	3	24	5643
ex.passerby	2	4921	1
ex.passport	3	2800	20
ex.password	3	4388	4
ex.past	3	351	476
ex.pasta	2	3693	9
ex.pastry	2	4567	3
ex.pay	3	181	934
ex.payroll	3	3450	11
ex.peanut	3	4924	1
ex.peddle	2	4925	1
ex.peg	2	0	0
ex.pen	3	2658	23
ex.pencil	3	2613	24
ex.pending	2	0	0
ex.penguin	2	2570	25
ex.people	3	32	4812
ex.per	3	622	255
ex.perfect	3	1117	115
ex.person	3	270	620
ex.pessimism	3	3943	7
ex.pesticide	2	2571	25
ex.petrochemical	2	0	0
ex.pharmacy	2	4078	6
ex.photo	3	1269	96
ex.piano	3	2390	30
ex.pick	3	974	137
ex.picture	3	590	271
ex.piece	3	878	159
ex.pioneer	3	2023	43
ex.pity	3	4230	5
ex.pizza	3	3267	13
ex.place	3	180	943
ex.plaintiff	2	0	0
ex.plan	3	302	564
ex.plane	3	1197	103
ex.plant	3	447	369
ex.plate	3	1489	73
ex.play	3	256	660
ex.plaza	2	4576	3
ex.please	3	561	286
ex.plight	2	4232	5
ex.plumber	2	4393	4
ex.plumbing	2	0	0
ex.podcast	3	0	0
ex.poise	2	4233	5
ex.polite	3	2289	33
ex.polytechnic	2	0	0
ex.poor	3	375	445
ex.pork	3	4578	3
ex.portfolio	2	4234	5
ex.possible	3	325	518
ex.post	3	715	214
ex.postcard	3	3946	7
ex.potato	3	2506	27
ex.potent	2	4396	4
ex.pottery	2	3574	10
ex.practitioner	2	2803	20
ex.predator	2	2973	17
ex.preoccupy	2	4579	3
ex.present	3	353	474
ex.preview	3	1446	77
ex.price	3	250	677
ex.problem	3	137	1246
ex.proofread	2	2097	40
ex.prop	2	4930	1
ex.prosecute	2	3822	8
ex.prosper	2	3460	11
ex.protocol	2	4083	6
ex.proximate	2	0	0
ex.psychiatry	2	4398	4
ex.pub	3	3272	13
ex.pull	3	1188	104
ex.pupil	3	1137	112
ex.push	3	848	167
ex.put	3	192	867
ex.pyramid	2	2394	30
ex.quake	3	3576	10
ex.quarter	3	1270	96
ex.query	2	4086	6
ex.question	3	31	4834
ex.quick	3	1086	121
ex.quiet	3	1379	84
ex.quite	3	513	319
ex.quota	3	2531	26
ex.radio	3	991	135
ex.railway	3	1953	46
ex.rain	3	1071	123
ex.raincoat	3	4750	2
ex.raise	3	405	410
ex.rape	2	4088	6
ex.ratify	3	0	0
ex.ration	2	4089	6
ex.read	3	69	2475
ex.ready	3	896	155
ex.reason	3	274	611
ex.recede	2	4582	3
ex.receive	3	418	396
ex.red	3	1237	99
ex.referendum	2	0	0
ex.refund	2	3954	7
ex.rehabilitate	2	0	0
ex.rehearse	2	3826	8
ex.relentless	2	4240	5
ex.relic	2	4091	6
ex.relish	2	4933	1
ex.remember	3	611	261
ex.reminiscent	2	4934	1
ex.renovate	3	3123	15
ex.renown	2	4585	3
ex.report	3	206	810
ex.repress	2	4752	2
ex.repute	2	4406	4
ex.reshuffle	2	0	0
ex.restaurant	3	750	201
ex.retaliate	2	0	0
ex.retarded	2	0	0
ex.return	3	502	328
ex.reunite	3	3828	8
ex.rhetoric	2	4409	4
ex.rice	3	2042	42
ex.rich	3	488	333
ex.ride	3	1728	57
ex.right	3	205	813
ex.rigor	2	4094	6
ex.ring	3	2043	42
ex.river	3	1357	87
ex.road	3	625	254
ex.room	3	508	325
ex.round	3	1012	132
ex.rumor	3	3830	8
ex.run	3	350	477
ex.runway	3	3464	11
ex.résumé	3	0	0
ex.sad	3	1857	50
ex.salon	2	4937	1
ex.salvage	2	3042	16
ex.same	3	203	820
ex.sanctuary	2	2978	17
ex.sanitation	2	4590	3
ex.sarcasm	2	4938	1
ex.satire	2	4245	5
ex.saturday	3	0	0
ex.say	3	42	3372
ex.scenario	2	3374	12
ex.school	3	96	1862
ex.science	3	221	773
ex.sea	3	816	175
ex.season	3	1563	68
ex.seat	3	1080	122
ex.second	3	188	885
ex.secretary	3	1177	105
ex.secular	2	4940	1
ex.seduce	2	4594	3
ex.see	3	131	1402
ex.seem	3	199	833
ex.sell	3	421	394
ex.send	3	542	302
ex.september	3	0	0
ex.sergeant	2	0	0
ex.serial	2	0	0
ex.serve	3	644	243
ex.set	3	254	665
ex.seven	3	1036	129
ex.several	3	471	348
ex.shall	3	1859	50
ex.she	3	52	2960
ex.sheep	3	3376	12
ex.shine	3	2735	21
ex.ship	3	1139	111
ex.shipyard	2	0	0
ex.shirt	3	2210	36
ex.shit	3	0	0
ex.shoe	3	1201	103
ex.shop	3	443	374
ex.short	3	229	756
ex.should	3	46	3190
ex.shout	3	2736	21
ex.show	3	151	1177
ex.showcase	2	4759	2
ex.shred	2	4941	1
ex.sick	3	1505	72
ex.side	3	462	355
ex.silk	3	3378	12
ex.similar	3	597	267
ex.simple	3	689	221
ex.since	3	268	622
ex.sing	3	2536	26
ex.single	3	163	1084
ex.sinister	2	4420	4
ex.sip	3	4421	4
ex.sir	3	2468	28
ex.sister	3	1476	74
ex.sit	3	618	258
ex.situate	3	3281	13
ex.six	3	734	208
ex.sixteen	3	3044	16
ex.size	3	751	201
ex.skirt	3	2240	35
ex.skull	2	4760	2
ex.sky	3	1828	52
ex.skyline	3	0	0
ex.slash	2	1564	68
ex.sleep	3	369	454
ex.slow	3	735	208
ex.slump	2	3380	12
ex.small	3	261	647
ex.smartphone	3	1667	60
ex.smell	3	1389	83
ex.smile	3	1219	101
ex.smoke	3	840	169
ex.snow	3	1592	66
ex.so	3	79	2281
ex.socket	2	4762	2
ex.soldier	3	1750	56
ex.solicit	2	4597	3
ex.some	3	55	2923
ex.somebody	3	2431	29
ex.someone	3	588	272
ex.something	3	255	662
ex.sometimes	3	627	252
ex.somewhere	3	2101	40
ex.son	3	1042	128
ex.song	3	1980	45
ex.soon	3	498	329
ex.soothe	2	4763	2
ex.sorry	3	2272	34
ex.sound	3	499	329
ex.south	3	841	169
ex.spaghetti	2	4764	2
ex.spare	3	1702	58
ex.speak	3	200	832
ex.specialty	2	0	0
ex.spend	3	243	689
ex.spine	2	0	0
ex.sport	3	606	264
ex.spotlight	2	4252	5
ex.sprawl	2	4106	6
ex.spring	3	1526	70
ex.squad	2	4945	1
ex.stagnate	2	4601	3
ex.stamp	3	2433	29
ex.stance	2	4108	6
ex.stand	3	551	295
ex.standby	2	0	0
ex.staple	3	3590	10
ex.star	3	1229	100
ex.stark	2	4109	6
ex.start	3	216	786
ex.station	3	944	144
ex.statistic	3	1140	111
ex.stay	3	407	404
ex.stifle	2	4427	4
ex.stigma	2	4602	3
ex.still	3	183	926
ex.stipulate	2	4770	2
ex.stop	3	482	342
ex.store	3	428	389
ex.story	3	490	333
ex.straight	3	1958	46
ex.strand	2	3841	8
ex.strange	3	1119	115
ex.strangle	2	4603	3
ex.streak	2	4950	1
ex.street	3	564	285
ex.strong	3	413	400
ex.student	3	82	2205
ex.study	3	104	1669
ex.stump	2	4952	1
ex.subject	3	391	424
ex.subsistence	2	3202	14
ex.such	3	129	1424
ex.sugar	3	1021	131
ex.suggest	3	264	637
ex.suite	2	4115	6
ex.summer	3	874	160
ex.sun	3	1045	127
ex.sunday	3	0	0
ex.superintendent	2	4258	5
ex.supermarket	3	1924	47
ex.supper	3	4117	6
ex.sure	3	503	327
ex.surf	3	2926	18
ex.surface	3	1282	95
ex.surprise	3	1507	72
ex.surveillance	2	3842	8
ex.swap	2	3843	8
ex.sweet	3	2071	41
ex.swim	3	2870	19
ex.swipe	3	4118	6
ex.syndicate	2	4773	2
ex.syndrome	2	2579	25
ex.synonym	2	3976	7
ex.table	3	1107	118
ex.taboo	2	3715	9
ex.tactic	2	2987	17
ex.take	3	66	2496
ex.takeoff	3	4774	2
ex.talk	3	225	768
ex.tall	3	1685	59
ex.tangible	3	3051	16
ex.taxi	3	1908	48
ex.tea	3	2704	22
ex.teach	3	283	598
ex.teen	3	1708	58
ex.telecommunications	3	0	0
ex.telephone	3	1305	93
ex.television	3	514	319
ex.tell	3	253	671
ex.teller	3	3716	9
ex.temporal	2	4956	1
ex.ten	3	334	500
ex.tennis	3	2324	32
ex.tenure	2	3476	11
ex.tertiary	2	4776	2
ex.text	3	178	975
ex.than	3	39	3795
ex.thank	3	1130	113
ex.that	3	7	14916
ex.the	3	1	86015
ex.their	3	14	7050
ex.theirs	3	3053	16
ex.them	3	0	0
ex.themselves	3	305	556
ex.then	3	115	1539
ex.there	3	34	4126
ex.these	3	121	1504
ex.they	3	10	11942
ex.thin	3	1830	52
ex.thing	3	155	1151
ex.think	3	97	1845
ex.third	3	481	343
ex.thirteen	3	3477	11
ex.thirty	3	811	177
ex.this	3	25	5481
ex.those	3	133	1332
ex.though	3	383	435
ex.thousand	3	690	221
ex.three	3	132	1345
ex.thrift	2	4262	5
ex.through	3	94	1912
ex.throw	3	1326	90
ex.thursday	3	0	0
ex.ticket	3	1061	125
ex.till	3	2178	37
ex.time	3	41	3396
ex.to	3	3	44609
ex.today	3	252	672
ex.together	3	570	283
ex.toil	2	3721	9
ex.toll	3	2816	20
ex.tomorrow	3	1425	79
ex.tonight	3	3602	10
ex.too	3	157	1138
ex.tooth	3	2005	44
ex.topple	2	0	0
ex.tornado	2	4958	1
ex.tournament	2	3979	7
ex.town	3	680	226
ex.train	3	479	344
ex.transcript	3	0	0
ex.trash	3	3132	15
ex.trauma	2	4778	2
ex.travel	3	379	441
ex.treasury	2	3605	10
ex.tree	3	897	155
ex.trek	2	4265	5
ex.tribune	2	4781	2
ex.trickle	2	4123	6
ex.trillion	2	3134	15
ex.trip	3	775	190
ex.trophy	2	4612	3
ex.trouble	3	667	231
ex.true	3	399	414
ex.try	3	196	846
ex.tuesday	3	0	0
ex.tumor	3	4268	5
ex.turnout	2	4782	2
ex.twelve	3	2359	31
ex.twenty	3	849	167
ex.twice	3	1131	113
ex.two	3	81	2241
ex.ultra	2	3980	7
ex.umbrella	3	3723	9
ex.uncle	3	2817	20
ex.under	3	346	487
ex.underdeveloped	3	4614	3
ex.underground	3	2361	31
ex.underlie	2	2545	26
ex.understand	3	259	655
ex.unemployed	3	1927	47
ex.unilateral	2	4442	4
ex.unleash	2	4784	2
ex.until	3	416	397
ex.unveil	2	3982	7
ex.up	3	70	2454
ex.upload	3	3853	8
ex.uprising	2	0	0
ex.urine	2	4444	4
ex.us	3	0	0
ex.use	3	49	3066
ex.vaccine	2	2931	18
ex.vapor	3	3208	14
ex.vegetable	3	1603	65
ex.vendor	3	3854	8
ex.venue	2	4125	6
ex.very	3	153	1167
ex.viable	2	4128	6
ex.village	3	1755	56
ex.visit	3	575	279
ex.vogue	2	4785	2
ex.volatile	2	4964	1
ex.voucher	2	4619	3
ex.wait	3	681	226
ex.waive	2	0	0
ex.wake	3	1210	102
ex.walk	3	646	242
ex.wall	3	953	142
ex.want	3	141	1234
ex.warm	3	728	210
ex.warranty	2	4620	3
ex.warrior	3	4621	3
ex.wary	3	4272	5
ex.wash	3	2328	32
ex.watch	3	531	308
ex.water	3	276	610
ex.way	3	89	2033
ex.we	3	23	5808
ex.wear	3	778	189
ex.weather	3	756	198
ex.webcast	3	0	0
ex.website	3	1436	78
ex.wed	3	4623	3
ex.wednesday	3	0	0
ex.week	3	330	505
ex.weekend	3	1359	87
ex.weird	3	2934	18
ex.welcome	3	1179	105
ex.well	3	35	4065
ex.well-being	3	0	0
ex.well-off	3	0	0
ex.west	3	1029	130
ex.wet	3	2625	24
ex.what	3	33	4554
ex.when	3	45	3272
ex.where	3	185	899
ex.whereabouts	2	0	0
ex.whether	3	272	615
ex.which	3	44	3351
ex.while	3	175	1003
ex.white	3	533	307
ex.who	3	53	2954
ex.wholesale	2	2749	21
ex.whom	3	1046	127
ex.whose	3	699	219
ex.why	3	190	880
ex.wide	3	764	195
ex.wife	3	822	174
ex.wilderness	3	3300	13
ex.wildlife	3	2155	38
ex.will	3	20	6253
ex.willpower	3	2363	31
ex.wind	3	1508	72
ex.window	3	1162	108
ex.winter	3	1360	87
ex.wish	3	912	152
ex.witch	2	4969	1
ex.with	3	12	9006
ex.without	3	235	731
ex.woman	3	95	1908
ex.word	3	63	2552
ex.work	3	43	3364
ex.workforce	3	1396	82
ex.workout	3	4132	6
ex.world	3	98	1842
ex.worry	3	797	184
ex.worth	3	835	171
ex.would	3	73	2396
ex.write	3	59	2693
ex.wrong	3	538	305
ex.year	3	58	2791
ex.yellow	3	2668	23
ex.yes	3	1251	98
ex.yesterday	3	2007	44
ex.yet	3	289	587
ex.yoga	3	2245	35
ex.yoghurt	3	0	0
ex.you	3	11	10015
ex.young	3	211	793
ex.your	3	48	3121
ex.yours	3	0	0
ex.yourself	3	812	177
ex.zero	3	2364	31
ex.zigzag	2	0	0
ex.zip	2	4787	2
ex.zoo	3	3139	15
ex.zoology	3	4627	3
ex.zoom	2	0	0
exact	3	885	156
exaggerate	3	2600	24
examine	3	972	137
exceed	3	1938	46
excel	3	2640	23
excellent	3	1535	69
exception	3	1806	53
excess	3	2112	39
exchange	3	1138	111
excite	3	4506	3
exclaim	3	3898	7
exclude	3	1939	46
excursion	3	3533	10
execute	3	3899	7
exempt	2	3659	9
exert	3	2017	43
exhaust	3	2192	36
exhibit	3	1217	101
exile	3	4032	6
exist	3	607	263
exit	3	2899	18
exotic	2	2641	23
expand	3	819	174
expedition	2	2514	26
expel	3	3534	10
expend	3	4033	6
expense	3	898	154
experience	3	263	639
experiment	3	617	258
expert	3	539	304
expertise	3	2165	37
expire	2	3236	13
explain	3	461	355
explicit	3	3425	11
explode	3	3535	10
exploit	3	2060	41
explore	3	1051	126
export	3	1514	71
expose	3	1058	125
exposition	2	4697	2
express	3	686	222
exquisite	2	4507	3
extend	3	938	145
extent	3	1345	88
exterior	3	4699	2
external	3	1892	48
extinct	2	3237	13
extinguish	3	3536	10
extra	3	868	161
extract	2	2482	27
extraordinary	3	2449	28
extravagant	2	3162	14
extreme	3	1400	81
eyesight	3	3098	15
fable	3	0	0
fabric	3	3099	15
fabricate	2	4700	2
facet	2	3660	9
facility	3	1094	119
fact	3	308	551
faction	2	0	0
factor	3	525	311
faculty	3	1430	78
fade	3	2137	38
faint	3	3010	16
fair	3	1113	116
faith	3	1989	44
fake	3	2138	38
false	3	1661	60
fame	3	2193	36
familiar	3	1114	116
famine	3	3900	7
fan	3	1676	59
fancy	3	2166	37
fantasy	3	2954	17
fare	3	2286	33
farewell	3	4343	4
farther	3	0	0
fascinate	3	4186	5
fashion	3	730	209
fasten	3	3786	8
fatal	3	1876	49
fate	3	2307	32
fatigue	3	2035	42
fault	3	1392	82
favor	3	1321	90
fax	3	3538	10
fear	3	628	251
feasible	3	2642	23
feast	2	4508	3
feather	3	4187	5
feature	3	684	223
federal	3	752	200
fee	3	1313	91
feeble	2	3787	8
feed	3	1194	103
feedback	3	1854	50
fellow	3	1807	53
female	3	950	143
feminine	2	3163	14
fence	3	3902	7
ferry	3	3426	11
fertile	3	2601	24
festival	3	2450	28
fetch	3	3539	10
fever	3	2955	17
fiber	3	3164	14
fiction	3	1195	103
fierce	3	2227	35
fight	3	794	184
figure	3	624	254
file	3	1780	54
filter	3	3238	13
final	3	1287	94
finance	3	1625	62
finger	3	1720	57
finite	2	3165	14
fireman	3	3903	7
fireplace	3	4282	5
firm	3	528	310
fist	3	4509	3
fix	3	915	150
flag	3	2716	21
flame	3	3904	7
flank	2	0	0
flap	2	3905	7
flare	2	4510	3
flash	3	2256	34
flat	3	1835	51
flatter	2	3661	9
flaw	3	2717	21
flee	3	3011	16
fleet	3	3540	10
flesh	3	3906	7
flexible	3	1599	65
fling	2	4344	4
float	3	2602	24
flock	3	3167	14
flood	3	1742	56
flour	3	4034	6
flourish	3	2375	30
flow	3	1205	102
fluctuate	3	3335	12
fluent	3	4345	4
fluid	3	3239	13
flush	2	3789	8
flutter	2	4511	3
foam	2	4702	2
focus	3	393	419
fog	3	3662	9
foil	2	4512	3
fold	3	2603	24
folk	3	2113	39
follow	3	51	3014
fond	3	2114	39
fool	3	2604	24
forbid	3	2308	32
force	3	457	357
forecast	3	2139	38
forehead	3	4867	1
foremost	3	3663	9
foresee	3	2515	26
forest	3	941	144
forever	3	2140	38
forge	3	3336	12
forgive	3	2956	17
fork	3	3907	7
formal	3	1115	116
former	3	980	136
formidable	2	4188	5
formula	3	2900	18
formulate	3	2718	21
fort	2	4514	3
forth	3	2061	41
forthcoming	3	4035	6
fortnight	2	4515	3
fortune	3	1855	50
forum	3	1893	48
fossil	3	1894	48
foster	2	2062	41
foul	2	3664	9
found	3	1808	53
foundation	3	1299	93
fountain	3	4189	5
fox	3	2082	40
fraction	3	2779	20
fracture	2	3665	9
fragile	2	3100	15
fragment	3	3101	15
fragrant	2	0	0
frame	3	2376	30
framework	3	3168	14
frank	3	2451	28
fraud	2	2719	21
freeze	3	1836	51
freight	3	3666	9
frequent	3	1837	51
fresh	3	1182	104
friction	2	4347	4
fright	3	4869	1
fringe	2	4870	1
frog	3	4190	5
frontier	3	2720	21
frost	3	4348	4
frown	2	4036	6
frustrate	3	2957	17
fry	3	2563	25
fuel	3	872	160
fulfil	3	2194	36
function	3	614	259
fund	3	826	173
fundamental	3	1259	97
funeral	3	3337	12
fur	3	3338	12
furnace	3	3909	7
furnish	3	2685	22
furniture	3	1721	57
further	3	0	0
furthermore	3	2168	37
fury	2	4191	5
fuse	2	4349	4
fuss	3	3541	10
gain	3	649	241
galaxy	2	3790	8
gallery	3	2083	40
gallon	3	1916	47
gamble	3	1763	55
gang	3	4872	1
gaol	3	0	0
gap	3	579	275
garage	3	3169	14
garbage	3	3102	15
garlic	2	4873	1
garment	3	3667	9
gas	3	942	144
gasoline	3	2342	31
gasp	2	3668	9
gather	3	1164	107
gauge	2	4517	3
gay	3	0	0
gaze	3	2377	30
gear	3	3103	15
gene	3	1265	96
general	3	464	352
generate	3	1095	119
generation	3	487	333
generous	3	1819	52
genius	3	1856	50
gentle	3	3170	14
gentleman	3	2413	29
genuine	3	1781	54
geography	3	2484	27
geology	3	3339	12
geometry	3	4350	4
germ	3	4192	5
gesture	3	2063	41
ghost	3	3429	11
giant	3	1333	89
glance	3	1940	46
glare	2	3910	7
gleam	2	4352	4
glide	2	4193	5
glimpse	3	2958	17
glitter	2	3792	8
globe	3	2084	40
glory	3	3171	14
glossary	2	0	0
glove	3	3542	10
glow	3	3340	12
glue	3	3793	8
goal	3	568	283
goat	3	4704	2
god	3	1643	61
gold	3	1103	118
golf	3	3172	14
goodness	3	4038	6
goods	3	0	0
goose	3	4705	2
gorgeous	3	4519	3
gossip	3	3430	11
govern	3	2085	40
gown	3	4706	2
grab	3	2781	20
grace	3	3240	13
gradual	3	2414	29
graduate	3	475	346
grain	3	1500	72
grammar	3	1225	100
grand	3	1877	49
grant	3	894	155
grape	3	3543	10
graph	3	3341	12
grasp	3	1990	44
grateful	3	2686	22
gratitude	3	2901	18
grave	3	2516	26
gravity	3	2902	18
gray	3	2687	22
graze	2	3669	9
grease	2	0	0
greed	2	3795	8
greenhouse	3	1677	59
greet	3	2343	31
grief	3	2903	18
grim	2	4353	4
grin	3	3911	7
grind	3	4520	3
grip	3	2847	19
groan	2	3796	8
grocer	3	4354	4
groove	2	0	0
grope	2	4355	4
gross	3	2453	28
guarantee	3	1301	93
guard	3	1820	52
guide	3	1134	112
guilt	3	2259	34
guitar	3	4521	3
gulf	3	3241	13
gum	3	3173	14
gun	3	2454	28
guy	3	2287	33
habit	3	596	267
hail	3	3431	11
hall	3	1722	57
halt	3	2517	26
ham	3	4522	3
hamburger	3	3242	13
hammer	3	3912	7
hamper	2	3174	14
handbook	3	4523	3
handicap	3	3105	15
handle	3	1011	132
handsome	3	3243	13
handwriting	3	3544	10
handy	3	4039	6
hang	3	1588	66
happen	3	337	493
harbor	3	3914	7
hardly	3	862	162
hardship	3	2518	26
hardware	3	3013	16
hardy	2	3244	13
harm	3	982	136
harmony	3	3014	16
harness	3	3015	16
harsh	3	2195	36
harvest	3	2086	40
haste	3	3915	7
hatch	3	4040	6
hate	3	1967	45
haul	3	3545	10
haunt	3	3546	10
hawk	2	3245	13
hazard	3	1968	45
headache	3	2344	31
heading	3	4357	4
headline	3	2485	27
headmaster	3	4524	3
headquarters	3	0	0
heal	3	3343	12
heap	3	4042	6
heat	3	1084	121
heave	2	4043	6
heaven	3	2783	20
hedge	3	4525	3
heel	3	2310	32
height	3	1334	89
heir	3	4195	5
helicopter	3	1809	53
hell	3	3547	10
helmet	2	3016	16
hemisphere	2	2311	32
hen	3	4358	4
hence	3	2141	38
henceforth	2	4880	1
herald	2	4526	3
herb	2	4527	3
herd	3	2606	24
heritage	3	2261	34
hero	3	1537	69
hesitate	3	2345	31
hide	3	1516	71
hierarchy	2	2904	18
highlight	3	1611	64
highway	3	1441	77
hike	2	4044	6
hinder	3	2115	39
hinge	2	4359	4
hint	3	2643	23
hip	3	2644	23
hire	3	769	192
history	3	386	429
hit	3	1059	125
hitherto	2	3344	12
hoist	2	4528	3
hole	3	2784	20
hollow	3	4045	6
holy	3	3345	12
homogeneous	2	3917	7
honest	3	1821	52
honey	3	3432	11
honeymoon	3	4881	1
honour	3	1764	55	honor
hook	3	3106	15
hop	2	2785	20
horizon	3	2229	35
horn	3	4360	4
horror	3	2905	18
horsepower	3	0	0
hose	2	4529	3
host	3	1589	66
hostage	2	4361	4
hostile	3	2230	35
hound	2	0	0
household	3	1135	112
housewife	3	2721	21
hover	2	3670	9
however	3	269	621
howl	2	0	0
huddle	2	4047	6
hug	3	3246	13
huge	3	767	193
hum	2	3671	9
human	3	139	1245
humble	3	2849	19
humid	2	4362	4
humor	3	1969	45
hunger	3	2036	42
hunt	3	989	135
hurl	2	4531	3
hurricane	2	2688	22
hurt	3	1206	102
hut	3	3177	14
hydrogen	3	3247	13
hypothesis	2	2519	26
hysterical	2	0	0
ice cream	3	0	0	ice-cream
ideal	3	1024	130
identify	3	403	410
identity	3	1085	121
ideology	2	3248	13
idiom	3	4533	3
idiot	2	4882	1
idle	3	3019	16
ignite	2	3799	8
ignorant	3	2416	29
ignore	3	870	161
illegal	3	1645	61
illiterate	2	2645	23
illuminate	2	3020	16
illusion	3	2722	21
illustrate	3	1158	108
image	3	692	220
imagine	3	967	139
imitate	3	1941	46
immediate	3	1368	85
immense	3	2906	18
immerse	2	3433	11
immigrate	3	4534	3
immune	3	1970	45
impact	3	511	322
impair	2	3673	9
impart	2	3434	11
impatient	3	3179	14
imperative	2	2850	19
imperial	3	3180	14
impetus	2	3918	7
implement	3	1942	46
implicit	3	3181	14
imply	3	990	135
import	3	1235	99
impose	3	1243	98
impossible	3	1066	124
impress	3	2037	42
imprison	2	4048	6
improve	3	277	608
impulse	3	2064	41
inaugurate	2	4883	1
incentive	3	1456	76
inch	3	2379	30
incidence	3	2689	22
incident	3	1810	53
incline	3	2262	34
include	3	291	582
income	3	548	297
incorporate	2	2520	26
increase	3	170	1040
incredible	3	2380	30
incur	2	3549	10
indeed	3	904	153
indefinite	2	3800	8
independent	3	1322	90
index	3	2346	31
indicate	3	731	209
indifferent	3	1384	83
indignant	2	4199	5
indispensable	3	2263	34
individual	3	331	503
indoor	3	2565	25
induce	3	1879	49
indulge	2	2907	18
industry	3	304	559
inertia	2	3021	16
inevitable	3	1501	72
infant	3	1576	67
infect	3	2786	20
infer	3	759	197
inferior	3	2142	38
infinite	3	3182	14
inflate	3	3550	10
inflict	2	0	0
influence	3	452	362
inform	3	1127	113
infrastructure	3	1678	59
ingenious	2	3551	10
ingredient	3	1693	58
inhabit	3	3107	15
inherent	2	2487	27
inherit	3	2607	24
inhibit	2	4200	5
initial	3	1782	54
initiate	3	2787	20
inject	2	3108	15
injure	3	1694	58
ink	3	3346	12
inland	3	4049	6
inn	3	4201	5
inner	3	1822	52
innocent	3	2646	23
innumerable	2	4202	5
input	3	2647	23
inquire	3	2231	35
insane	3	4715	2
insect	3	1838	51
insert	3	1765	55
inside	3	1025	130
insight	3	1839	51
insist	3	1376	84
inspect	3	4203	5
inspire	3	1335	89
install	3	2279	34
installment	3	3435	11
instance	3	983	136
instant	3	1783	54
instinct	3	2264	34
institute	3	1377	84
institution	3	880	158
instruct	3	2197	36
instrument	3	1523	70
insulate	2	4050	6
insult	3	2959	17
insure	3	3249	13
intact	3	3920	7
intake	3	1917	47
integral	2	3250	13
integrate	3	1943	46
integrity	3	2232	35
intellect	2	2455	28
intellectual	3	827	173
intelligent	3	1136	112
intelligible	2	4535	3
intend	3	886	156
intense	3	1944	46
intensive	3	1945	46
interact	3	1612	64
intercourse	2	4884	1
interest	3	342	490
interfere	3	2018	43
interim	2	4885	1
interior	3	2417	29
intermediate	3	4051	6
intermittent	2	4364	4
internal	3	1621	63
international	3	465	352
internet	3	0	0
interpret	3	1183	104
interrupt	3	1840	51
interval	3	1723	57
intervene	2	2723	21
interview	3	480	343
intimate	3	2608	24
intimidate	2	3436	11
intricate	2	3251	13
intrigue	2	3921	7
intrinsic	2	3183	14
introduce	3	724	211
intuition	2	3184	14
invade	3	2724	21
invalid	3	3552	10
invaluable	3	4052	6
invariably	3	2521	26
invent	3	1556	68
inventory	2	4053	6
invert	2	4716	2
invest	3	1226	100
investigate	3	1784	54
invisible	3	2418	29
invite	3	998	134
involve	3	404	410
inward	3	4204	5
iron	3	2648	23
irony	3	3801	8
irregular	3	3437	11
irrespective	2	4205	5
irritate	2	3348	12
island	3	1314	91
isolate	3	3802	8
issue	3	343	489
item	3	455	358
ivory	2	4886	1
jack	2	1946	46
jacket	3	2198	36
jail	3	2960	17
jam	3	1485	73
jar	3	3349	12
jaw	3	4365	4
jazz	3	4207	5
jealous	3	4536	3
jeans	3	0	0
jelly	2	0	0
jeopardize	2	3350	12
jerk	2	4537	3
jet	3	2690	22
jewel	3	3803	8
jog	3	4366	4
joint	3	1971	45
joke	3	2488	27
jolly	2	4718	2
journal	3	895	155
journey	3	1627	62
joy	3	1442	77
judge	3	984	136
junction	2	4208	5
jungle	3	4056	6
junior	3	2381	30
junk	3	2382	30
jury	3	1972	45
justice	3	1288	94
justify	3	1486	73
keen	3	1811	53
kettle	3	4889	1
keyboard	3	4057	6
kick	3	2788	20
kid	3	365	457
kidnap	2	4209	5
kidney	2	3804	8
kill	3	803	179
kilogram	3	3439	11
kilometer	3	3856	8
kin	3	4210	5
king	3	1289	94
kingdom	3	2019	43
kiss	3	3553	10
kit	3	3023	16
kite	3	4890	1
knee	3	3675	9
kneel	3	4368	4
knight	2	2609	24
knit	3	1973	45
knob	2	4891	1
knot	3	3676	9
label	3	1147	110
laboratory	3	1724	57
lace	3	4720	2
lack	3	412	400
ladder	3	2143	38
lady	3	1895	48
lag	3	2522	26
lamb	3	3440	11
lame	3	4892	1
lamp	3	2961	17
landlord	3	2790	20
landscape	3	1679	59
lane	3	1991	44
lap	3	3923	7
laser	3	3252	13
lately	3	3024	16
latitude	2	4058	6
latter	3	1785	54
launch	3	1052	126
laundry	3	2233	35
lavatory	3	4721	2
law	3	363	459
lawn	3	2962	17
lawsuit	2	2419	29
lawyer	3	1184	104
lay	3	815	175
layer	3	2087	40
layman	2	4059	6
layoff	3	3555	10
layout	3	3253	13
lazy	3	2649	23
lead	3	239	707
leaf	3	2650	23
leaflet	2	4370	4
leak	3	2651	23
lean	3	1823	52
leap	3	2456	28
lease	3	3805	8
least	3	300	570
leather	3	2851	19
lecture	3	524	312
legacy	2	3254	13
legal	3	831	172
legend	3	3025	16
legitimate	2	2791	20
leisure	3	1469	75
lemon	3	3351	12
lens	3	3026	16
less	3	149	1190
lest	3	2523	26
level	3	348	481
lever	2	3255	13
liable	3	2524	26
liberal	3	1369	85
liberate	3	2312	32
liberty	3	3352	12
license	3	1628	62
lick	3	4724	2
lid	3	4894	1
lieutenant	2	0	0
lift	3	1992	44
lightning	3	2420	29
likewise	3	2691	22
lily	3	4371	4
limb	3	3256	13
lime	2	0	0
limit	3	626	252
limp	2	3806	8
line	3	120	1511
linen	2	0	0
liner	2	4539	3
linger	2	2692	22
linguistic	2	2199	36
link	3	832	172
lion	3	2234	35
lip	3	2652	23
lipstick	2	0	0
liquid	3	2088	40
liquor	3	4060	6
list	3	432	386
liter	3	4372	4
literal	3	3807	8
literary	3	1557	68
litter	3	2792	20
lively	3	3109	15
liver	3	3678	9
livestock	2	3556	10
living-room	3	0	0
load	3	1947	46
loaf	3	4373	4
loan	3	1244	98
lobby	3	1880	49
local	3	394	419
locate	3	1457	76
lock	3	1948	46
locomotive	2	0	0
lodge	3	2964	17
lofty	2	3924	7
log	3	2909	18
logic	3	3185	14
logistics	2	0	0
lonely	3	1918	47
longevity	2	2610	24
longitude	2	4895	1
loop	2	4211	5
loose	3	3111	15
lord	3	2725	21
lorry	3	3027	16
lose	3	317	530
loud	3	2490	27
lounge	2	3558	10
loyal	3	2910	18
lubricate	2	4540	3
luck	3	1896	48
luggage	3	2726	21
luminous	2	4726	2
lump	3	3028	16
lunar	3	4374	4
lung	3	2383	30
luxury	3	1680	59
mad	3	3112	15
madam	3	4727	2
magazine	3	873	160
magic	3	1974	45
magistrate	2	0	0
magnet	3	3927	7
magnificent	3	2852	19
magnify	2	3029	16
magnitude	2	4212	5
maid	3	4213	5
maiden	3	4728	2
main	3	496	330
mainland	3	3679	9
maintain	3	679	226
majesty	2	0	0
major	3	380	440
makeup	3	3441	11
male	3	844	168
malice	2	4897	1
mall	3	2384	30
malpractice	2	4375	4
mammal	3	3354	12
manage	3	766	194
manifest	2	2653	23
manipulate	3	2421	29
mankind	3	2200	36
manner	3	1053	126
mansion	2	4541	3
manual	3	2566	25
manufacture	3	1018	131
manuscript	2	4061	6
marathon	3	3113	15
marble	2	4542	3
margin	3	2491	27
marine	3	1824	52
maritime	2	4062	6
mark	3	64	2548
marry	3	1116	116
marsh	3	4898	1
marshal	3	4543	3
martyr	2	4899	1
marvel	3	4063	6
marxism	3	0	0
masculine	2	2911	18
mask	3	2265	34
mass	3	1026	130
massacre	2	4544	3
master	3	1207	102
masterpiece	3	3186	14
mat	3	4545	3
mate	3	2794	20
material	3	556	290
mature	3	2385	30
maximum	3	1696	58
mayor	3	2795	20
meadow	2	4376	4
means	3	0	0
meantime	3	3442	11
meanwhile	3	1443	77
measure	3	377	441
mechanic	3	2386	30
medal	3	2965	17
mediate	2	3257	13
medical	3	477	345
medieval	2	3355	12
medium	3	410	401
melody	2	4548	3
melon	3	4900	1
melt	3	2089	40
memorial	3	4214	5
memory	3	529	310
menace	2	4377	4
mental	3	655	237
merchandise	2	3559	10
merchant	3	3443	11
mercury	2	4215	5
mercy	3	3682	9
mere	3	1420	79
merge	2	2728	21
merit	3	1487	73
merry	3	4549	3
mess	3	2796	20
message	3	620	257
metal	3	1843	51
method	3	707	216
metropolitan	2	3030	16
microphone	3	4901	1
microscope	3	3683	9
microwave	3	2422	29
midday	3	3684	9
midnight	3	2967	17
midst	2	3356	12
might	3	194	847
migrate	3	2423	29
mild	3	2525	26
mile	3	924	147
militant	2	4902	1
military	3	1185	104
mill	3	2693	22
mingle	2	3930	7
miniature	2	3931	7
minimum	3	1786	54
minister	3	1559	68
minor	3	1697	58
mint	2	4731	2
minus	3	4378	4
miracle	3	3685	9
mirror	3	1766	55
miserable	3	2797	20
misfortune	3	2458	28
mislead	3	1600	65
missile	3	4732	2
missing	3	0	0
mission	3	1444	77
missionary	2	4216	5
mist	3	4904	1
mister	3	4550	3
mistress	3	0	0
misunderstand	3	4217	5
mix	3	2235	35
moan	2	3932	7
mobile	3	1385	83
mobilize	2	4065	6
mock	2	3560	10
mode	3	2091	40
model	3	537	305
moderate	3	2729	21
modest	3	1844	51
modify	3	1647	61
moist	3	4218	5
molecule	2	3032	16
momentum	2	2459	28
monitor	3	1337	89
monkey	3	1881	49
monopoly	2	2460	28
monster	3	3561	10
monument	3	2968	17
mood	3	1386	83
mop	3	3934	7
moral	3	951	142
moreover	3	1266	96
mortal	2	4552	3
mortgage	3	2348	31
mosquito	2	4905	1
motel	3	4066	6
motion	3	1975	45
motivate	3	1994	44
motive	3	2202	36
motor	3	1744	56
motorway	3	3358	12
mount	3	2266	34
mourn	2	4733	2
mouse	3	2092	40
movie	3	925	147
mud	3	3187	14
mug	3	0	0
multiple	3	821	174
multitude	2	3359	12
municipal	3	2912	18
murder	3	2492	27
murmur	2	4219	5
muscle	3	1539	69
museum	3	744	204
mushroom	3	4908	1
mute	2	4067	6
mutter	2	4909	1
mutual	3	2313	32
mystery	3	1648	61
myth	3	1898	48
nail	3	3259	13
naive	2	3686	9
naked	3	4220	5
namely	3	3563	10
nap	3	2203	36
napkin	3	4910	1
narrow	3	1245	98
nasty	3	3260	13
nation	3	387	428
native	3	999	134
nature	3	466	350
naughty	3	0	0
navy	3	2853	19
nearby	3	1845	51
neat	3	3444	11
necessity	3	1458	76
neck	3	3188	14
necklace	3	4221	5
needle	3	3261	13
neglect	3	1393	82
negligible	2	3687	9
negotiate	3	1976	45
neighbour	3	1787	54	neighbor
nephew	3	4912	1
nerve	3	2314	32
nest	3	2969	17
net	3	1315	91
network	3	709	215
neutral	3	2093	40
nevertheless	3	1577	67
nickel	3	4380	4
nickname	2	3935	7
niece	3	3936	7
nightmare	3	3445	11
nineteen	3	4554	3
nitrogen	2	4381	4
noble	3	2288	33
nod	3	3360	12
nominal	2	3810	8
nominate	2	3688	9
nonetheless	2	2655	23
nonsense	3	2656	23
norm	3	1977	45
normal	3	714	214
northeast	3	3689	9
northwest	3	0	0
notebook	3	4069	6
notice	3	1291	94
notify	3	3811	8
notion	3	1323	90
notorious	2	3690	9
notwithstanding	2	4556	3
noun	3	4382	4
nourish	3	3937	7
novel	3	1032	129
nowadays	3	1186	104
nowhere	3	2567	25
nuclear	3	1067	124
nuisance	3	3938	7
numerical	2	3447	11
numerous	3	1978	45
nursery	3	2526	26
nurture	2	2315	32
nut	3	3034	16
nutrition	3	2065	41
oak	2	3812	8
oar	2	0	0
oath	2	4914	1
obese	3	2387	30
obey	3	2657	23
object	3	762	195
objective	3	1148	110
oblige	3	2066	41
obscene	2	0	0
obscure	2	1995	44
observe	3	906	153
obstacle	3	1726	57
obtain	3	1112	117
obvious	3	926	147
occasion	3	1488	73
occupation	3	1812	53
occupy	3	1949	46
occur	3	675	228
ocean	3	1020	131
odd	3	1590	66
odor	3	4070	6
offend	3	2568	25
offer	3	260	649
officer	3	1387	83
official	3	768	193
offset	2	3361	12
offspring	2	2798	20
oil	3	605	264
okay	3	4071	6
olive	2	2799	20
omit	3	3448	11
oneself	3	2494	27
onion	3	4557	3
onto	3	1788	54
onward	3	4916	1
opaque	2	4736	2
opera	3	2349	31
operate	3	934	146
opinion	3	549	297
opportunity	3	431	387
oppose	3	2145	38
opposite	3	1421	79
oppress	2	3565	10
optimism	3	2424	29
optimum	2	4072	6
oral	3	3566	10
orbit	3	2461	28
orchestra	3	3567	10
ordinary	3	1267	96
ore	3	3568	10
organ	3	2388	30
organic	3	1412	80
organism	3	2171	37
organize	3	1033	129
orient	3	1950	46
origin	3	1260	97
ornament	3	3449	11
orphan	3	4558	3
orthodox	2	4384	4
otherwise	3	1236	99
ounce	3	3363	12
outbreak	3	3569	10
outcome	3	1280	95
outdoor	3	2527	26
outer	3	2569	25
outlaw	2	4738	2
outlet	3	2425	29
outline	3	1041	128
outlook	3	2316	32
output	3	2038	42
outrage	2	4222	5
outset	3	3691	9
outstanding	3	2146	38
outward	3	3364	12
oval	3	4559	3
oven	3	3035	16
overall	3	973	137
overcoat	3	4223	5
overcome	3	1919	47
overdue	3	4224	5
overflow	2	4225	5
overhead	3	3814	8
overhear	3	4918	1
overlap	2	3815	8
overlook	3	1920	47
overnight	3	3036	16
overseas	3	1355	87
overt	2	0	0
overtake	3	3262	13
overthrow	3	4561	3
overtime	3	2855	19
overwhelm	3	1789	54
owe	3	1846	51
owl	2	4562	3
ox	3	4739	2
oxide	2	4740	2
oxygen	3	2350	31
pace	3	1246	98
pack	3	2389	30
package	3	1790	54
packet	3	4385	4
pad	3	4386	4
pain	3	962	140
paint	3	887	156
pale	3	3816	8
palm	3	4075	6
pamphlet	2	3692	9
pan	3	3115	15
panda	3	3941	7
panel	3	1767	55
panic	3	2172	37
pant	2	3189	14
pants	3	0	0
parachute	2	4563	3
parade	3	3263	13
paradise	2	2913	18
paradox	3	2856	19
paragraph	3	171	1031
parallel	3	2267	34
paralyze	2	0	0
parameter	2	4387	4
parcel	3	3365	12
parliament	3	1996	44
part	3	47	3133
participate	3	1247	98
particle	3	3037	16
particular	3	732	209
partition	2	4565	3
partly	3	1308	92
partner	3	985	136
passenger	3	927	147
passion	3	1997	44
passive	3	2236	35
paste	3	4566	3
pastime	3	3571	10
pasture	2	3818	8
pat	3	2801	20
patch	3	2695	22
patent	3	899	154
path	3	1363	86
pathetic	2	4744	2
patient	3	414	399
patriot	2	4228	5
patrol	2	3264	13
patron	2	4389	4
pattern	3	633	246
pause	3	546	298
pave	3	3265	13
paw	3	4922	1
pea	3	4923	1
peace	3	1227	100
peach	3	4568	3
peak	3	1540	69
pear	3	2970	17
pearl	3	3116	15
peasant	3	3366	12
peck	2	4745	2
peculiar	3	2317	32
pedal	2	4569	3
pedestrian	3	3367	12
peel	2	4746	2
peep	2	0	0
peer	3	845	168
penalty	3	1998	44
pendulum	2	4570	3
penetrate	3	3942	7
peninsula	2	4571	3
penny	3	3694	9
pension	3	1951	46
pepper	3	4390	4
perceive	3	1445	77
percent	3	368	454
perch	2	4572	3
perform	3	771	191
perfume	2	4747	2
perhaps	3	560	286
peril	3	4076	6
period	3	512	320
perish	2	3695	9
permanent	3	1681	59
permeate	2	3572	10
permit	3	1813	53
perpetual	2	3451	11
perplex	2	3819	8
persecute	2	0	0
persevere	3	4077	6
persist	3	2318	32
personnel	3	1847	51
perspective	3	1324	90
persuade	3	1268	96
pest	2	3190	14
pet	3	1999	44
petition	2	4573	3
petrol	3	2857	19
petroleum	3	3452	11
petty	3	4391	4
phase	3	1952	46
phenomenon	3	1347	88
philosophy	3	1649	61
phrase	3	615	259
physical	3	554	293
physician	3	1348	88
physics	3	0	0
physiological	2	3696	9
picnic	3	3266	13
pie	3	2659	23
pierce	3	3820	8
pig	3	3117	15
pigeon	3	2858	19
pile	3	2147	38
pilgrim	2	3453	11
pill	3	2971	17
pillar	3	4392	4
pillow	3	4926	1
pilot	3	2022	43
pin	3	2660	23
pinch	3	4229	5
pine	3	3944	7
pink	3	2802	20
pint	3	3821	8
pipe	3	2914	18
pirate	3	4574	3
pistol	3	0	0
pit	3	3118	15
pitch	3	3454	11
plague	3	3368	12
plain	3	2024	43
planet	3	1118	115
plastic	3	1388	83
plateau	2	4575	3
platform	3	2039	42
plausible	2	2915	18
playground	3	2462	28
plea	2	4231	5
plead	2	3573	10
pledge	3	2731	21
plenty	3	1601	65
plot	3	2528	26
plough	3	4079	6
plug	3	2972	17
plunge	3	2351	31
plural	3	4394	4
plus	3	1768	55
pocket	3	1899	48
poem	3	2391	30
poet	3	2025	43
point	3	177	982
poison	3	2859	19
poke	2	3945	7
pole	3	2205	36
police	3	847	167
policy	3	456	358
polish	3	2463	28
politics	3	0	0
poll	3	1900	48
pollute	3	2290	33
pond	3	4577	3
ponder	2	3455	11
pool	3	1882	49
pop	3	2094	40
popular	3	552	294
population	3	408	402
porcelain	2	4927	1
porch	2	4395	4
porridge	2	4928	1
port	3	3456	11
portion	3	1883	49
portray	2	2495	27
pose	3	1413	80
position	3	515	318
positive	3	656	237
possess	3	1422	79
postpone	3	2860	19
pot	3	3119	15
potential	3	545	299
poultry	2	3120	15
pound	3	1317	91
pour	3	2117	39
powder	3	4080	6
power	3	311	547
practical	3	839	169
practise	3	3038	16
praise	3	1431	78
pray	3	4235	5
preach	3	3457	11
precaution	3	2804	20
precede	2	2529	26
precious	3	2206	36
precise	3	2237	35
predecessor	2	3369	12
predict	3	802	181
predominate	2	4748	2
preface	3	4081	6
prefer	3	852	166
pregnant	3	3458	11
prejudice	3	1769	55
preliminary	3	3268	13
premature	2	3269	13
premier	3	3270	13
premise	2	3039	16
premium	2	2268	34
prepare	3	651	240
preposition	3	4929	1
prerequisite	2	4580	3
prescribe	3	2572	25
preserve	3	1208	102
preside	2	3947	7
president	3	643	243
press	3	1091	120
prestige	2	2573	25
presume	2	4082	6
pretend	3	2496	27
pretext	2	4397	4
pretty	3	1159	108
prevail	3	1884	49
prevent	3	631	247
previous	3	1076	122
prey	2	2530	26
pride	3	1901	48
priest	3	2861	19
primary	3	1077	122
prime	3	1745	56
primitive	3	2095	40
prince	3	2916	18
principal	3	1791	54
principle	3	960	141
print	3	807	177
prior	3	2148	38
prison	3	1663	60
private	3	562	286
privilege	3	1664	60
prize	3	1078	122
probable	3	2917	18
probe	2	2974	17
procedure	3	1490	73
proceed	3	2096	40
process	3	306	554
procession	3	3575	10
proclaim	3	3271	13
produce	3	344	489
product	3	262	644
profession	3	1423	79
professor	3	381	440
proficient	3	3697	9
profile	2	2392	30
profit	3	774	190
profound	3	1746	56
program	3	281	603
progress	3	753	199
prohibit	3	2173	37
project	3	486	334
prolong	2	2040	42
prominent	3	2291	33
promise	3	708	216
promote	3	623	255
prompt	3	1541	69
prone	2	2975	17
pronoun	3	3191	14
pronounce	3	2862	19
proof	3	1792	54
propaganda	2	4236	5
propagate	2	4581	3
propel	2	3121	15
proper	3	1228	100
property	3	1171	106
proportion	3	1349	88
propose	3	1187	104
prose	3	3459	11
prospect	3	1198	103
protect	3	523	314
protein	3	1414	80
protest	3	1630	62
prototype	2	4237	5
prove	3	558	289
proverb	3	3948	7
provide	3	172	1013
provided	3	0	0
province	3	2149	38
provoke	3	2696	22
psychology	3	1199	103
public	3	208	800
publish	3	653	238
pudding	2	4084	6
pulse	3	3273	13
pump	3	2393	30
pumpkin	2	4749	2
punch	3	3698	9
punctual	3	4238	5
punish	3	2026	43
purchase	3	805	178
pure	3	2319	32
purple	3	4085	6
purpose	3	507	325
purse	3	3699	9
pursue	3	1350	88
puzzle	3	1560	68
qualify	3	2805	20
quality	3	354	474
quantify	3	3274	13
quantity	3	1885	49
quarrel	3	2269	34
quart	2	0	0
queen	3	2697	22
quest	2	2464	28
queue	3	2661	23
quit	3	1338	89
quiver	2	0	0
quiz	3	3949	7
quote	3	1793	54
rabbit	3	4399	4
race	3	763	195
rack	3	4400	4
radar	3	3950	7
radiate	2	3951	7
radical	3	1747	56
radioactive	2	4931	1
rag	3	3952	7
rage	3	2732	21
raid	3	3823	8
rail	3	1921	47
rainbow	3	2532	26
rally	3	3461	11
ranch	2	4087	6
random	2	2041	42
range	3	727	210
rank	3	1172	106
rap	2	3370	12
rapid	3	1309	92
rare	3	1380	84
rash	2	4401	4
rat	3	1698	58
rate	3	307	553
rather	3	295	581
ratio	3	2976	17
rational	3	2320	32
rattle	2	3953	7
raw	3	1591	66
ray	3	1848	51
reach	3	483	340
react	3	1902	48
real	3	388	426
realistic	3	2150	38
realize	3	697	219
realm	3	3192	14
reap	3	2806	20
rear	3	2321	32
reassure	2	3462	11
rebel	3	3463	11
recall	3	1356	87
recent	3	370	453
reception	3	2352	31
recession	3	1096	119
recipe	2	3122	15
reciprocal	2	4583	3
recite	3	4402	4
reckless	2	3275	13
reckon	3	2863	19
recognize	3	888	156
recommend	3	1261	97
reconcile	2	3193	14
record	3	420	395
recover	3	1475	74
recreation	3	2426	29
recruit	3	1502	72
rectify	2	3700	9
recur	2	3577	10
recycle	3	1517	71
reduce	3	357	469
redundant	2	4239	5
reel	2	4932	1
refer	3	676	228
referee	2	2207	36
refine	3	2427	29
reflect	3	833	172
reform	3	1001	133
refrain	3	2574	25
refresh	3	2977	17
refreshment	3	4403	4
refrigerator	3	2733	21
refuge	2	3824	8
refuse	3	1105	118
refute	2	3371	12
regard	3	638	244
regarding	3	0	0
regardless	3	1525	70
regime	2	3825	8
regiment	2	0	0
region	3	828	173
register	3	1561	68
regret	3	1727	57
regular	3	928	147
regulate	3	1613	64
reign	2	3701	9
rein	2	3955	7
reinforce	3	1922	47
reject	3	1339	89
rejoice	2	4584	3
relate	3	630	248
relative	3	1189	104
relax	3	2238	35
relay	3	4090	6
release	3	986	136
relevant	3	1415	80
relieve	3	1794	54
religion	3	1401	81
reluctant	3	1650	61
rely	3	987	136
remain	3	382	438
remark	3	1614	64
remedy	3	2395	30
remind	3	1699	58
remnant	2	4404	4
remote	3	1424	79
remove	3	992	135
renaissance	2	3194	14
render	3	2098	40
renew	3	2099	40
rent	3	1151	109
repair	3	1087	121
repay	3	3827	8
repeat	3	1416	80
repel	2	3276	13
repertoire	2	4751	2
replace	3	808	177
reply	3	1700	58
represent	3	929	147
reproach	2	4405	4
reproduce	3	2465	28
republic	3	4241	5
reputation	3	1394	82
request	3	1303	93
require	3	226	767
rescue	3	2000	44
research	3	160	1115
resemble	3	2533	26
resent	3	3195	14
reserve	3	1072	123
reservoir	2	4242	5
reside	3	4092	6
resign	3	2614	24
resist	3	1825	52
resolve	3	1748	56
resort	3	1849	51
restless	2	4407	4
restore	3	1665	60
restrain	3	2918	18
restrict	3	1826	52
result	3	195	846
resume	3	1562	68
retail	3	1503	72
retain	3	1903	48
retell	3	4753	2
retire	3	1370	85
retort	2	4754	2
retreat	3	2428	29
retrieve	2	2662	23
retrospect	2	4586	3
reveal	3	836	170
revenge	2	2919	18
revenue	3	1128	113
reverse	3	1470	75
review	3	853	166
revise	3	1954	46
revive	2	2534	26
revolt	3	4408	4
revolution	3	1079	122
revolve	3	3040	16
reward	3	716	214
rhythm	3	2864	19
rib	3	4587	3
ribbon	3	3196	14
rid	3	2001	44
riddle	3	4935	1
ridge	2	4093	6
ridicule	3	3702	9
rifle	3	3956	7
rig	2	4243	5
rigid	2	2807	20
rim	2	0	0
riot	3	3277	13
rip	3	3957	7
ripe	3	4410	4
rise	3	319	528
risk	3	409	402
ritual	2	2865	19
rival	3	1795	54
roar	3	3958	7
roast	3	4095	6
rob	3	2466	28
robot	3	755	198
robust	2	3703	9
rock	3	1682	59
rocket	3	2615	24
rod	3	3578	10
role	3	329	507
roll	3	1904	48
romance	3	2663	23
roof	3	1923	47
root	3	1402	81
rope	3	4411	4
rose	3	4755	2
rot	2	3959	7
rotate	2	2920	18
rough	3	2174	37
rouse	3	4244	5
route	3	1631	62
routine	3	1200	103
row	3	2322	32
royal	3	1615	64
rub	3	3579	10
rubber	3	3041	16
rubbish	3	2353	31
rude	3	2429	29
rug	3	3829	8
ruin	3	1729	57
rule	3	415	397
rural	3	1651	61
rush	3	1616	64
rust	2	4096	6
ruthless	2	4936	1
sack	3	3831	8
sacred	2	3704	9
sacrifice	3	1701	58
saddle	2	4588	3
safe	3	907	153
safeguard	2	3465	11
sail	3	3372	12
saint	3	4412	4
sake	3	2208	36
salad	3	3373	12
salary	3	1292	94
sale	3	573	280
salesman	3	2430	29
salmon	2	4413	4
salt	3	1749	56
salute	2	0	0
salvation	2	4589	3
sample	3	1106	118
sanction	2	3197	14
sand	3	3466	11
sandwich	3	4097	6
satellite	3	1293	94
satisfy	3	1504	72
saturate	2	3467	11
sauce	3	4098	6
sausage	3	4591	3
savage	2	3832	8
save	3	470	348
scale	3	917	149
scan	3	1054	126
scandal	3	3198	14
scar	3	4592	3
scarce	3	3468	11
scare	3	3833	8
scatter	3	2396	30
scene	3	1518	71
scent	3	4099	6
schedule	3	1160	108
scheme	3	1617	64
scholar	3	1381	84
scissors	3	0	0
scold	3	3375	12
scope	3	2175	37
score	3	930	147
scorn	2	4414	4
scout	3	4756	2
scramble	2	4593	3
scrap	2	3834	8
scrape	2	3469	11
scratch	3	2616	24
scream	3	2866	19
screen	3	814	176
screw	3	4246	5
script	3	3580	10
scrub	2	4939	1
scrutiny	2	2979	17
sculpture	2	2617	24
seal	3	2734	21
search	3	635	245
second-hand	3	0	0
secondary	3	2270	34
secret	3	1271	96
section	3	61	2670
sector	3	1129	113
secure	3	1325	90
seed	3	1632	62
seek	3	621	257
segment	3	1683	59
segregate	2	3960	7
seize	3	2664	23
seldom	3	1403	81
select	3	698	219
self	3	340	491
semester	3	2118	39
seminar	3	2354	31
senate	3	3043	16
senior	3	971	138
sensation	2	3961	7
sense	3	316	535
sensitive	3	1165	107
sentence	3	234	732
sentiment	2	2921	18
separate	3	943	144
sequence	3	2239	35
series	3	1121	114
serious	3	639	244
servant	3	2209	36
session	3	2119	39
setback	3	2120	39
setting	3	2698	22
settle	3	1382	84
seventeen	3	4415	4
seventy	3	2922	18
severe	3	1404	81
sew	3	4757	2
sex	3	1190	104
shabby	2	4247	5
shade	3	2867	19
shadow	3	2497	27
shaft	2	4595	3
shake	3	1858	50
shallow	3	3705	9
shame	3	2292	33
shape	3	809	177
share	3	312	545
shark	2	3470	11
sharp	3	1652	61
shatter	2	3835	8
shave	3	4248	5
shed	3	1886	49
sheer	3	2535	26
sheet	3	92	1929
shelf	3	1955	46
shell	3	2575	25
shelter	3	2067	41
shepherd	2	4758	2
shield	2	3278	13
shift	3	688	221
shiver	3	4416	4
shock	3	2002	44
shoot	3	1979	45
shore	3	2699	22
shortcoming	3	2980	17
shorthand	2	4417	4
shortly	3	2498	27
shot	3	3581	10
shoulder	3	1827	52
shove	2	4418	4
shower	3	2923	18
shrewd	2	4100	6
shrimp	3	3199	14
shrink	3	1542	69
shrub	2	0	0
shrug	3	3706	9
shut	3	2044	42
shuttle	3	2271	34
shy	3	2467	28
sideways	3	4419	4
siege	3	4942	1
sigh	3	3962	7
sight	3	1281	95
sightseeing	3	3377	12
sign	3	484	338
signal	3	1097	119
significant	3	810	177
signify	2	3471	11
silent	3	2808	20
silicon	3	2045	42
silver	3	2293	33
simulate	2	3472	11
simultaneous	2	3279	13
sin	3	3280	13
sincere	3	3963	7
singular	3	3964	7
sink	3	1956	46
site	3	745	204
situation	3	472	348
sixty	3	2499	27
skate	3	3282	13
skeleton	3	3836	8
skeptical	2	2100	40
sketch	3	3124	15
ski	3	2868	19
skill	3	288	588
skim	2	1471	75
skin	3	1506	72
skip	3	2576	25
skyscraper	3	3045	16
slack	2	3200	14
slam	2	4596	3
slap	3	4101	6
slaughter	2	4761	2
slave	3	1666	60
sleeve	3	3965	7
slender	3	3966	7
slice	3	2500	27
slide	3	3125	15
slight	3	2469	28
slim	3	2924	18
slip	3	1905	48
slogan	3	2737	21
slope	3	3379	12
slot	2	4102	6
slum	2	4103	6
smart	3	1044	127
smash	3	3582	10
smog	3	3967	7
smooth	3	2241	35
smuggle	2	4422	4
snack	3	1684	59
snail	2	3283	13
snake	3	3201	14
snap	2	2738	21
snatch	2	3968	7
sneak	2	4249	5
sniff	2	0	0
snob	2	4943	1
so-called	3	0	0
soak	3	3583	10
soap	3	3707	9
soar	3	2537	26
sob	2	3381	12
sober	2	3837	8
soccer	3	1906	48
socialism	3	0	0
society	3	228	761
sociology	3	2925	18
sock	3	3969	7
soda	3	2027	43
sodium	2	4944	1
sofa	3	3970	7
soft	3	1860	50
software	3	1272	96
soil	3	1152	109
solar	3	1358	87
sole	3	2809	20
solemn	3	3584	10
solid	3	1633	62
solidarity	2	3708	9
solitary	2	3585	10
solo	2	4598	3
solve	3	613	260
somehow	3	2151	38
sometime	3	3586	10
somewhat	3	1477	74
sophisticated	3	1861	50
sore	3	4250	5
sorrow	3	3473	11
sort	3	1013	132
soul	3	2028	43
soup	3	3838	8
sour	3	4423	4
source	3	577	276
southeast	3	3587	10
southwest	3	3971	7
souvenir	3	3709	9
sovereign	2	3710	9
sow	3	3126	15
space	3	322	523
spaceship	3	3972	7
spade	3	4599	3
span	3	1981	45
spark	3	2810	20
sparkle	3	4600	3
spear	2	3711	9
special	3	589	272
species	3	0	0
specific	3	806	178
specify	3	2501	27
specimen	3	4424	4
spectacle	2	3588	10
spectator	2	2739	21
spectrum	2	2981	17
speculate	3	2538	26
speech	3	650	241
speed	3	569	283
spell	3	2618	24
sphere	3	3474	11
spice	2	4104	6
spider	2	2982	17
spill	3	3284	13
spin	3	3046	16
spiral	2	4765	2
spirit	3	1543	69
spit	3	4251	5
spite	3	2176	37
splash	3	4105	6
splendid	3	3285	13
split	3	2577	25
spoil	3	2273	34
spokesman	3	3286	13
sponge	2	0	0
sponsor	3	1796	54
spontaneous	3	3382	12
spoon	3	4425	4
sportsman	3	2811	20
spot	3	1098	119
spouse	3	2068	41
spray	3	3287	13
spread	3	900	154
sprinkle	2	0	0
spur	3	2323	32
spy	3	2619	24
square	3	1862	50
squeeze	3	2432	29
stab	2	4766	2
stable	3	1653	61
stack	3	2983	17
stadium	3	3475	11
staff	3	911	152
stage	3	804	179
stagger	2	4946	1
stain	3	3047	16
stair	3	3288	13
staircase	3	4767	2
stake	3	3127	15
stale	3	4107	6
stalk	2	4253	5
stall	2	3839	8
stammer	2	4768	2
standard	3	489	333
standpoint	3	3589	10
stare	3	2470	28
startle	3	3973	7
starve	3	2740	21
state	3	140	1234
statesman	3	3712	9
static	2	4947	1
stationery	2	4769	2
statue	3	3840	8
status	3	670	229
statute	2	4426	4
steady	3	2102	40
steak	3	4254	5
steal	3	1273	96
steam	3	2620	24
steel	3	1703	58
steep	3	2434	29
steer	3	2741	21
stem	3	1318	91
step	3	595	268
stereotype	2	2355	31
stern	2	4255	5
steward	2	4110	6
stick	3	1491	73
stiff	3	4256	5
stimulate	3	1432	78
sting	3	0	0
stir	3	2665	23
stitch	2	4428	4
stock	3	1088	121
stocking	3	0	0
stomach	3	3128	15
stone	3	1433	78
stool	3	4948	1
stoop	2	4429	4
storm	3	1957	46
stout	2	4949	1
stove	3	3129	15
straightforward	3	2274	34
strain	3	1751	56
strait	2	0	0
strap	3	4111	6
strategy	3	889	156
straw	3	4112	6
stray	2	0	0
stream	3	2121	39
streamline	2	4951	1
stress	3	402	411
stretch	3	1814	53
strict	3	1492	73
stride	3	4113	6
strike	3	975	137
string	3	3591	10
strip	3	2621	24
stripe	3	3592	10
strive	3	2003	44
stroke	3	2700	22
stroll	2	3593	10
structure	3	619	258
struggle	3	817	175
stubborn	2	4430	4
studio	3	2539	26
stuff	3	1704	58
stumble	2	3594	10
stun	2	4604	3
stupid	3	2540	26
sturdy	2	4257	5
style	3	796	184
subjective	3	2812	20
submarine	2	4431	4
submerge	2	4114	6
submit	3	1634	62
subordinate	2	2984	17
subscribe	2	2985	17
subsequent	3	2869	19
subsidy	2	2152	38
substance	3	1383	84
substitute	3	2294	33
subtle	2	2069	41
subtract	3	4432	4
suburb	3	2070	41
subway	3	2397	30
succeed	3	976	137
success	3	397	417
suck	3	3595	10
sudden	3	2004	44
sue	2	2356	31
suffer	3	654	238
suffice	2	4433	4
sufficient	3	1220	101
suicide	2	2211	36
suit	3	1340	89
suitcase	3	3289	13
sulphur	2	4771	2	sulfur
sum	3	1705	58
summary	3	2435	29
summit	3	3048	16
summon	2	3383	12
sunlight	3	2578	25
sunrise	3	3596	10
sunset	3	4772	2
sunshine	3	3713	9
super	3	2701	22
superb	3	4116	6
superficial	3	2702	22
superior	3	1706	58
superstition	2	3384	12
supervise	3	2541	26
supplement	3	2177	37
supply	3	629	251
support	3	284	596
suppose	3	837	170
suppress	2	2242	35
supreme	3	1829	52
surge	3	2703	22
surgery	3	2046	42
surname	3	2436	29
surpass	2	2927	18
surplus	3	2542	26
surrender	3	3714	9
surround	3	1622	63
survey	3	591	271
survive	3	871	161
susceptible	2	3597	10
suspect	3	1544	69
suspend	3	2295	33
suspicion	3	2543	26
sustain	3	1527	70
swallow	3	3130	15
swamp	2	4259	5
sway	3	3598	10
swear	3	3974	7
sweat	3	3290	13
sweep	3	2275	34
swell	3	3049	16
swift	3	3975	7
swing	3	3291	13
switch	3	1178	105
sword	3	3050	16
symbol	3	1304	93
symmetry	2	4953	1
sympathy	3	1907	48
symphony	2	4260	5
symposium	2	4434	4
symptom	3	1390	83
synthesis	2	4605	3
system	3	191	878
tablet	3	2986	17
tack	2	4954	1
tackle	3	1707	58
tact	2	0	0
tag	3	2502	27
tail	3	3385	12
tailor	3	2580	25
tale	3	2581	25
talent	3	1202	103
tame	3	2988	17
tan	2	4606	3
tangle	2	3844	8
tank	3	3052	16
tanker	2	0	0
tap	3	1635	62
tape	3	2357	31
target	3	1161	108
tariff	2	4607	3
task	3	445	373
taste	3	968	139
tax	3	685	223
team	3	555	293
tear	3	1089	121
tease	2	4261	5
technical	3	1203	103
technique	3	1209	102
technology	3	232	746
tedious	3	2742	21
teenager	3	1173	106
telescope	3	2871	19
temper	3	2212	36
temperament	2	3599	10
temperature	3	952	142
temple	3	3845	8
tempo	2	4955	1
temporary	3	1887	49
tempt	2	2743	21
tenant	2	2471	28
tend	3	358	469
tender	3	3203	14
tense	3	2813	20
tent	3	2989	17
tentative	2	3717	9
term	3	335	497
terminal	3	3386	12
terminate	2	3292	13
terrace	2	4775	2
terrain	2	4435	4
terrible	3	1730	57
terrific	3	3846	8
territory	3	2103	40
terror	3	3600	10
test	3	266	627
testify	2	2705	22
testimony	2	3601	10
textbook	3	863	162
textile	3	3977	7
texture	2	3131	15
thanksgiving	3	0	0
theatre	3	2398	30	theater
theft	3	1815	53
theme	3	1863	50
theory	3	694	220
therapy	3	2153	38
thereby	3	2814	20
therefore	3	664	233
thermal	2	4608	3
thermometer	3	4436	4
thesis	3	2358	31
thick	3	2296	33
thief	3	1925	47
thigh	2	0	0
thirst	3	3718	9
thorn	2	0	0
thorough	3	2872	19
thought	3	1274	96
thread	3	3204	14
threat	3	919	148
threshold	2	2928	18
thrill	2	2622	24
thrive	3	1752	56
throat	3	2873	19
throne	2	4609	3
throughout	3	879	159
thrust	3	4437	4
thumb	3	3478	11
thunder	3	3479	11
thus	3	718	212
tick	3	3719	9
tickle	2	4957	1
tide	3	2744	21
tidy	3	2874	19
tie	3	1310	92
tiger	3	2029	43
tight	3	2437	29
tile	2	3720	9
tilt	2	4119	6
timber	3	3480	11
timid	2	4610	3
tin	3	3481	11
tiny	3	1753	56
tip	3	1405	81
tire	3	2875	19	tyre
tissue	3	2815	20
title	3	855	165
toast	3	3978	7
tobacco	3	1797	54
toe	3	4263	5
toilet	3	2243	35
token	3	3482	11
tolerate	3	2325	32
tomato	3	2990	17
ton	3	2030	43
tone	3	1709	58
tongue	3	2503	27
tool	3	798	182
top	3	526	311
topic	3	0	0
torch	3	4120	6
torture	3	4121	6
toss	3	3054	16
total	3	864	162
touch	3	1174	106
tough	3	1230	100
tour	3	1710	58
tow	2	3293	13
toward	3	719	212
towel	3	0	0
tower	3	2154	38
toxic	2	2544	26
toy	3	1327	90
trace	3	1731	57
track	3	865	162
tract	2	4777	2
tractor	3	3603	10
trade	3	662	235
trademark	3	4122	6
tradition	3	993	135
traffic	3	645	242
tragedy	3	2047	42
trail	3	2472	28
trait	2	1711	58
tram	3	4438	4
tranquil	2	0	0
transaction	3	1770	55
transcend	2	3847	8
transfer	3	1248	98
transform	3	1395	82
transient	2	3848	8
transistor	2	3604	10
transit	3	3294	13
transition	2	1545	69
translate	3	504	327
transmit	3	2104	40
transparent	3	3483	11
transplant	3	3205	14
transport	3	1328	90
trap	3	1798	54
tray	3	4264	5
tread	2	4611	3
treasure	3	1519	71
treat	3	772	191
treaty	3	3133	15
tremble	3	3387	12
tremendous	3	2276	34
trench	2	4779	2
trend	3	704	217
trial	3	1602	65
triangle	3	4780	2
tribe	2	2623	24
tribute	2	3388	12
trick	3	1888	49
trifle	3	4959	1
trigger	3	2244	35
trim	2	4124	6
triple	3	3389	12
triumph	3	2122	39
trivial	2	2745	21
trolley	3	4439	4
troop	3	2624	24
tropic	2	3849	8
trousers	3	0	0
truck	3	1799	54
trumpet	2	3850	8
trunk	3	4440	4
trust	3	856	164
truth	3	1062	125
tub	2	4960	1
tube	3	2929	18
tuck	2	4266	5
tug	2	4267	5
tuition	3	1712	58
tumble	2	3295	13
tune	3	2504	27
tunnel	3	2438	29
turbulent	2	3722	9
turkey	3	2991	17
turmoil	2	4269	5
turnover	2	3055	16
turtle	2	2992	17
tutor	3	1926	47
twin	3	2360	31
twist	3	2399	30
type	3	467	350
typewriter	3	3390	12
typical	3	1341	89
ugly	3	3484	11
ultimate	3	2123	39
unanimous	2	4783	2
uncertain	3	2048	42
uncover	3	3296	13
underestimate	3	2473	28
undergo	3	2326	32
undergraduate	3	1447	77
underline	3	834	171
undermine	3	2297	33
underneath	3	3851	8
undertake	3	2546	26
underwear	3	4441	4
undo	3	3981	7
undoubtedly	3	2746	21
uneasy	3	3297	13
unfold	2	3391	12
uniform	3	1668	60
unify	2	3206	14
union	3	920	148
unique	3	945	144
unit	3	1593	66
unite	3	3852	8
universe	3	1546	69
university	3	138	1246
unless	3	916	150
unprecedented	2	2930	18
up-to-date	3	0	0
update	3	2031	43
upgrade	3	2179	37
uphold	2	3724	9
upon	3	717	213
upper	3	2006	44
upright	3	3207	14
upset	3	1669	60
upstairs	3	3983	7
upward	3	2362	31
uranium	2	4443	4
urban	3	1002	133
urge	3	1364	86
urgent	3	1578	67
usage	3	1618	64
used	3	0	0
usual	3	1459	76
utility	3	2072	41
utilize	3	2706	22
utmost	3	3135	15
utter	3	2876	19
vacant	3	3056	16
vacation	3	1579	67
vacuum	3	3984	7
vague	3	2582	25
vain	3	3136	15
valid	3	1754	56
valley	3	1528	70
value	3	328	510
valve	2	4961	1
van	3	2932	18
vanish	3	2877	19
various	3	671	229
vary	3	1249	98
vast	3	1122	114
vegetation	2	3725	9
vehicle	3	1028	130
veil	3	4615	3
vein	2	0	0
velocity	2	4616	3
velvet	2	0	0
vent	2	4445	4
ventilate	2	4270	5
venture	3	1850	51
verb	3	2073	41
verdict	2	3726	9
verge	2	3727	9
verify	3	2818	20
versatile	2	4126	6
verse	2	3606	10
version	3	1434	78
versus	3	2819	20
vertical	3	3485	11
vessel	3	2747	21
vest	2	4962	1
veteran	3	3057	16
veto	3	4127	6
via	3	1909	48
vibrate	2	4963	1
vice	2	2124	39
vicinity	2	4446	4
vicious	2	3728	9
victim	3	1460	76
victory	3	1864	50
video	3	1153	109
view	3	275	610
viewpoint	3	3607	10
vigor	3	4617	3
vinegar	3	0	0
violate	3	2820	20
violent	3	2032	43
violin	3	3058	16
virgin	2	3137	15
virtual	3	1493	73
virtue	3	1713	58
virus	3	2213	36
visa	3	2748	21
visible	3	2277	34
vision	3	1221	101
visual	3	1686	59
vital	3	1417	80
vitamin	3	1771	55
vivid	3	2666	23
vocabulary	3	994	135
vocal	2	2933	18
vocation	3	4271	5
voice	3	931	147
void	2	3608	10
volcano	3	2583	25
volleyball	3	4618	3
volt	3	4965	1
volume	3	1565	68
volunteer	3	1435	78
vote	3	1250	98
vow	2	4129	6
voyage	3	3298	13
vulgar	2	3209	14
vulnerable	3	1580	67
wage	3	1222	101
wagon	3	4447	4
waist	3	4130	6
wallet	3	2327	32
wander	3	2474	28
war	3	491	333
ward	3	2821	20
wardrobe	2	3609	10
ware	3	3729	9
warehouse	3	3486	11
warfare	3	3392	12
warn	3	866	162
warrant	2	3487	11
waste	3	799	182
waterproof	3	4622	3
watertight	3	0	0
watt	2	4966	1
wave	3	1275	96
wax	3	4967	1
weak	3	1448	77
wealth	3	854	166
weapon	3	1756	56
weary	2	4273	5
weave	3	3299	13
web	3	1092	120
wedge	2	4624	3
weed	3	3610	10
weekday	3	3855	8
weep	3	3059	16
weigh	3	1604	65
welfare	3	1132	113
well-known	3	0	0
whale	3	2584	25
wharf	2	0	0
wheat	3	2049	42
wheel	3	2180	37
whereas	3	1636	62
whereby	2	3393	12
whip	3	4274	5
whirl	2	4968	1
whisky	3	4625	3
whisper	3	3138	15
whistle	3	4275	5
whole	3	530	310
wholesome	2	4626	3
wicked	2	0	0
widespread	3	1319	91
widow	3	4131	6
wield	2	4448	4
wild	3	1547	69
win	3	352	476
wine	3	2547	26
wing	3	2750	21
wink	2	0	0
wipe	3	2400	30
wire	3	2878	19
wise	3	1889	49
wit	3	3488	11
withdraw	3	2278	34
wither	2	4786	2
withhold	2	4449	4
within	3	440	379
withstand	3	3301	13
witness	3	1566	68
wolf	3	4276	5
wonder	3	946	144
wood	3	1757	56
wool	3	4970	1
workshop	3	2667	23
worldwide	3	1365	86
worm	3	2935	18
worse	3	0	0
worship	3	3302	13
worst	3	0	0
worthwhile	3	2505	27
worthy	3	2181	37
wound	3	2214	36
wrap	3	2822	20
wreck	3	3611	10
wrench	2	4971	1
wrestle	2	4277	5
wretched	2	0	0
wrinkle	3	4972	1
wrist	3	4278	5
x-ray	3	0	0
yacht	2	4450	4
yard	3	2751	21
yawn	2	4451	4
yearn	2	4279	5
yell	3	2752	21
yield	3	1154	109
youngster	3	2401	30
youth	3	1342	89
zeal	2	4280	5
zone	3	1654	61`;
const EXAM_ADDITIONS = `a	3	5	art.	不定冠词	指示代词	形容词	a small dog		ex.a	ei	一个|加法器|区域|地址|异步|振幅|模拟|汇编|第一个字母A|第一的|累加器|组件|面积
able	3	385	adj.	能干的	积雪的	偷懒的			ex.able	'eibl	能够的
abort	2	12402	v.	流产	扭动	缩短			ex.abort	ә'bɒ:t	中途失败|使中止|使失败|使流产
about	3	46	prep.	关于	沿着	跨过	a book about trains		ex.about	ә'baut	周围|四处|在…周围|在附近|大约|有关
above	3	893	prep.	在上方	比着	经过			ex.above	ә'bʌv	上述的|上面的|在上面|超出
abreast	2	16406	adv.	并肩地	意外地	偶然地			ex.abreast	ә'brest	并列地
abroad	3	3363	adv.	往国外	悄悄地	意外地			ex.abroad	ә'brɒ:d	到处|到室外|在室外的|广泛四散的|往国外的
acclaim	2	12422	n.	喝彩	草稿	小船			ex.acclaim	ә'kleim	欢呼|称赞|赞同
according to	3		n.	根据	绿茶	硬币			ex.according to		取决于|按照|据…所说
accountable	3	5713	adj.	负有责任的	带磁性的	折叠式的			ex.accountable	ә'kauntәbl	可解释的|可说明的
ace	3	13343	n.	幺点	书架	渔网			ex.ace	eis	一流的|发球得分|好手|少许|应答允许|杰出的|自动呼叫设备|自动执行控制|自适应计算机试验
across	3	377	prep.	越过	比着	关于			ex.across	ә'krɒs	与…相交叉|交叉|到另一边|在…的对面|在对面|成十字|穿过
activate	2	6113	v.	启动	削弱	打印	activate an account		ex.activate	'æktiveit	使活动|使激活|有活力|正式建成
acupuncture	2	15282	n.	针灸	年鉴	贝壳			ex.acupuncture	'ækju.pʌŋktʃә	施以针灸|针刺|针刺疗法
administer	3	3661	v.	管理	填满	褪色			ex.administer	әd'ministә	执行|执行遗产管理人的职责|料理|给予帮助
advent	2	8129	n.	来到	座垫	窗框			ex.advent	'ædvәnt	来临
adversary	2	7244	n.	敌手	闪电	船票			ex.adversary	'ædvәsәri	对手|敌对的|敌手的
affix	2	13876	v.	使附于	做记录	打瞌睡			ex.affix	ә'fiks	盖印于|粘贴|署名|词缀|附加物
afloat	2	11249	adj.	飘浮着的	不均匀的	折叠式的			ex.afloat	ә'flәut	在海上|在海上的|在进行中|在进行中的|浸满水|浸满水的|飘浮着
afraid	3	1400	adj.	害怕的	透明的	刺耳的			ex.afraid	ә'freid	恐怕的|遗憾的
after	3	120	prep.	在…之后	与…同在	夹在中间			ex.after	'ɑ:ftә	后来|由于
aftermath	2	5655	n.	结果	螺帽	小船			ex.aftermath	'ɑ:ftәmæθ	后果
afternoon	3	1191	n.	午后	月票	硬币			ex.afternoon	'ɑ:ftә'nu:n	下午
again	3	184	adv.	再一次	意外地	横向地			ex.again	ә'gein	到原处|又
age	3	386	n.	年龄	肩膀	窗框			ex.age	eidʒ	变老|寿命|成年|成熟|时代|时期|老年
agenda	3	2130	n.	议程	肩膀	车厢			ex.agenda	ә'dʒendә	待议事件|日常工作事项
aggregate	2	12841	n.	合计	螺帽	玫瑰			ex.aggregate	'ægrigәt	合计的|合计达|总计|聚合体|聚集|聚集体|聚集的|集合
agitate	2	12134	v.	使摇动	打瞌睡	做记录			ex.agitate	'ædʒiteit	使不安|使激动|搅动|煽动|鼓动
ago	3	316	adv.	以前	迟早	格外			ex.ago	ә'gәu	
agree	3	514	v.	同意	排队	缝补			ex.agree	ә'gri:	应允|承认|认定|赞成|适合
ahead	3	1025	adj.	领先的	防水的	破旧的			ex.ahead	ә'hed	向前|向前的|在前面|在将来|胜于|预先|预先的|领先
aide	2	3035	n.	助手	窗框	皮革			ex.aide	eid	副官|数据输入的可说明性
AIDS	3	1793	n.	艾滋病	截面图	指南针			ex.aids	eidz	信息自动显示系统|先进交互调试系统|爱滋病|美国决策学学会|自动图解文档编制系统|自动综合调试系统|高级综合数据系统
ail	2	15923	v.	使苦恼	做记录	打瞌睡			ex.ail	eil	处境困难|数组互联逻辑|生病
air	3	370	n.	空气	玫瑰	电源			ex.air	єә	使通风|夸耀|态度|旋律|晾
air-conditioning	3		n.	空调	卷轴	草稿			ex.air-conditioning		空气调节
airborne	2	7134	adj.	升空的	积雪的	密封的			ex.airborne	'єәbɒ:n	空中传播的|空运的|空降的
airport	3	1765	n.	飞机场	截面图	指南针			ex.airport	'єәpɒ:t	机场|航空站
aisle	3	4484	n.	走廊	硬币	年鉴			ex.aisle	ail	侧廊|走道|过道
akin	2	7884	adj.	同类的	狭窄的	偷懒的			ex.akin	ә'kin	同族的|同源的
ale	2	12830	n.	麦芽酒	指南针	截面图			ex.ale	eil	
align	2	5939	v.	排列	旋转	翻译			ex.align	ә'lain	使成一行|使结盟|排成一行|校正|结盟
all	3	43	det.	所有	任何	那个			ex.all	ɒ:l	一切的|全然|全部|全部的|所有的
allergic	2	9143	adj.	对…过敏的	不均匀的	带磁性的			ex.allergic	ә'lә:dʒik	变应性的|极反感的
alley	3	4340	n.	小路	贝壳	讲义			ex.alley	'æli	巷
allot	2	13192	v.	分配	缝补	催促			ex.allot	ә'lɒt	分摊指定|规定|配给
allude	2	8601	v.	暗指	退还	排队			ex.allude	ә'lu:d	提及
allure	2	11876	v.	引诱	旋转	盘起			ex.allure	ә'luә	吸引|诱惑力|魅力
almighty	2	11894	adj.	万能的	发亮的	弯曲的			ex.almighty	ɒ:l'maiti	全能的
almost	3	291	adv.	几乎	悄然	格外			ex.almost	'ɒ:lmәust	差不多
aloft	2	12541	adv.	在高处	横向地	快速地			ex.aloft	ә'lɒft	在上
along	3	447	adv.	平行地	偶然地	分别地			ex.along	ә'lɒŋ	向前|沿着
already	3	334	adv.	已经	远远	至今			ex.already	ɒ:l'redi	早已
also	3	87	adv.	也	独自	始终			ex.also	'ɒ:lsәu	同样地|并且
always	3	206	adv.	总是	迟早	常常			ex.always	'ɒ:lweiz	始终
am	3	1192	v.	是	卸货	校准	I am a pilot		ex.am	æm	变址数|地址标记|存取管理程序|寻址方式|的单数第一人称|调幅|辅助存储器
amass	2	9638	v.	积聚	擦亮	削弱			ex.amass	ә'mæs	堆积
amend	2	7371	v.	修改	卸货	染红			ex.amend	ә'mend	改善|改良|改过自新
amiable	2	15763	adj.	亲切的	脆弱的	密封的			ex.amiable	'eimjәbl	亲和的|和蔼可亲的
ammunition	2	6837	n.	军火	草稿	小船			ex.ammunition	.æmju'niʃәn	弹药
among	3	279	prep.	在…之中	位于上方	夹在中间			ex.among	ә'mʌŋ	
and	3	3	conj.	和	假如	除非	red and white		ex.and	ænd	与
anecdote	2	8925	n.	轶事	草稿	电源			ex.anecdote	'ænikdәut	奇闻
anew	3	10363	adv.	重新	早先	斜着			ex.anew	ә'nju:	再
angry	3	1705	adj.	生气的	油腻的	昂贵的			ex.angry	'æŋgri	愤怒的
anguish	2	8411	n.	剧痛	温度	岩浆			ex.anguish	'æŋgwiʃ	使极痛苦|感到痛苦|痛苦
animal	3	728	n.	动物	电源	样本			ex.animal	'ænimәl	
animate	2	12412	v.	使有生气	倒车入库	追踪来源			ex.animate	'ænimeit	有生命的|有生气的|赋予生命
annex	2	14676	n.	附加物	温度计	调色板			ex.annex	ә'neks	并吞|盖|附加|附属建筑物
annoy	3	9844	v.	使恼怒	打瞌睡	做记录			ex.annoy	ә'nɒi	骚扰
another	3	145	det.	另一个	这几种	某个			ex.another	ә'nʌðә	不同的|再一的|又一个|另外的|类似的另一个
answer	3	767	n.	答案	小船	样本			ex.answer	'ɑ:nsә	反驳|响应|回报|回答|成功|用户问题及答案新闻组|符合|答应|答辩|负责|适应
antagonism	2	13988	n.	对立	肩膀	窗框			ex.antagonism	æn'tægәnizm	拮抗作用|敌对|敌意|消效作用
antibiotic	2	5080	n.	抗生素	洗衣机	截面图			ex.antibiotic	.æntibai'ɒtik	抗生的
antonym	2	35473	n.	反义词	指南针	收音机			ex.antonym	'æntәunim	
any	3	109	det.	任何的	这几种	三个			ex.any	'eni	任何
anybody	3	1380	pron.	任何人	所有人	每一样			ex.anybody	'enibɒdi	重要人物
anything	3	331	pron.	任何事	他自己	其他人			ex.anything	'eniθiŋ	
ape	2	8577	n.	无尾猿	截面图	温度计			ex.ape	eip	应用程序评价
app	3	16510	n.	应用程序	冷却装置	跨海大桥			ex.app		应用|相联并行处理器
appal	2	11526	v.	使惊骇	打瞌睡	做记录			ex.appal	ә'pɒ:l	使吓坏
appease	2	12426	v.	抚慰	卸货	奔跑			ex.appease	ә'pi:z	使和缓|使满足|姑息|平息|缓解
apple	3	2695	n.	苹果	窗帘	木椅			ex.apple	'æpl	家伙
apprentice	2	8593	n.	学徒	沙漏	船票			ex.apprentice	ә'prentis	使做学徒|生手
April	3	684	n.	四月	肩膀	小船			ex.april	'eiprәl	
apron	2	8084	n.	围裙	问号	书签			ex.apron	'eiprәn	
aptitude	3	12448	n.	资质	餐桌	窗帘			ex.aptitude	'æptitju:d	才能|自然倾向
arbitrate	2	28357	v.	仲裁	订阅	分装			ex.arbitrate	'ɑ:bitreit	公断|进行仲裁
archive	2	6515	v.	把…存档	剪断绳索	倒车入库			ex.archive	'ɑ:kaiv	存档|挡案库|档案文件|档案馆
ardent	2	10839	adj.	热心的	发亮的	遮光的			ex.ardent	'ɑ:dnt	激动的|灼热的|燃烧般的
arena	2	3590	n.	角斗场	洗衣机	垃圾桶			ex.arena	ә'ri:nә	场地|尿沉渣|尿沙|脑沙|舞台
aristocrat	2	14099	n.	贵族	草原	绿茶			ex.aristocrat	'æristәkræt	
arm	3	491	n.	手臂	肩膀	食堂			ex.arm	ɑ:m	异步应答方式|武器|武装|武装起来|狭长港湾|自动货品销路管理|袖子|装备
armor	2	5785	n.	盔甲	卷轴	肩膀			ex.armor	'ɑ:mә	为…装甲|潜水服|装甲
around	3	264	prep.	包围	比着	绕过			ex.around	ә'raund	兜着圈子|到处|四处|在…周围|在附近
arrive	3	810	v.	到达	绕行	染红			ex.arrive	ә'raiv	抵达
artery	2	5962	n.	动脉	浓雾	船票			ex.artery	'ɑ:tәri	干道|要道
artifact	2	4559	n.	人工制品	跨海大桥	售票窗口			ex.artifact	'ɑ:tifækt	人为现象|人工产物
artillery	2	6538	n.	火炮	书签	渔网			ex.artillery	ɑ:'tilәri	炮兵|炮术
as	3	33	prep.	作为	经过	紧靠	work as a guide		ex.as	æz	以…的方式|例如|做为|像…一样|先进系统|同样地|因为|当…之时|当作|自治系统|辅助存储器|高级系统
ask	3	131	v.	问	排队	延误			ex.ask	ɑ:sk	要求|邀请|需要
aspire	2	7829	v.	渴望	缝补	校准			ex.aspire	ә'spaiә	立志于
assorted	2	9756	adj.	各种各样的	半透明的	不均匀的			ex.assorted	ә'sɒ:tid	分类的
assortment	2	8790	n.	分类	座垫	铅笔			ex.assortment	ә'sɒ:tmәnt	各种各样|配列
astray	2	16756	adv.	迷途地	仓促地	偶然地			ex.astray	ә'strei	入歧途地|离开正道地|误入歧途地
asylum	2	7774	n.	庇护	绿茶	浓雾			ex.asylum	ә'sailәm	养育院|收容所
at	3	22	prep.	在	比着	紧靠	at the station		ex.at	æt	向|地址转换器|对|异常传输|自动订票
atlas	2	15805	n.	地图集	马蹄铁	截面图			ex.atlas	'ætlәs	图表集
atop	3	4600	adv.	在顶上	横向地	意外地			ex.atop	ә'tɒp	在…的顶上
atrocity	2	8040	n.	残暴	木椅	餐桌			ex.atrocity	ә'trɒsiti	凶恶|暴行|残忍|残酷
attic	3	7194	n.	阁楼	玻璃	鼓槌			ex.attic	'ætik	顶楼|鼓室上隐窝
auction	2	4632	n.	拍卖	温度	闪电			ex.auction	'ɒ:kʃәn	
audit	2	5503	n.	审计	草稿	毛毯			ex.audit	'ɒ:dit	审查|旁听|查|查帐|查账|检查
auditorium	3	9580	n.	听众席	洗衣机	收音机			ex.auditorium	.ɒ:di'tɒ:riәm	大会堂|大讲堂|礼堂
August	3	22206	n.	八月	问号	河床			ex.august	ɒ:'gʌst. 'ɒ:gәst	令人敬畏的|威严的
aunt	3	4166	n.	阿姨	小船	插座			ex.aunt	ɑ:nt	伯母|姑妈|姨妈|舅妈
authorize	3	4767	v.	授权	跳跃	加热			ex.authorize	'ɒ:θәraiz	委任|委托|批准|认可
autonomous	2	7499	adj.	自治的	破旧的	狭窄的			ex.autonomous	ɒ:'tɒnәmәs	自主的
autumn	3	5010	n.	秋天	船票	课表			ex.autumn	'ɒ:tәm	成熟期
avenge	3	15208	v.	为…报复	涂抹颜料	通风散热			ex.avenge	ә'vendʒ	报仇
away	3	269	adv.	离去	常常	始终			ex.away	ә'wei	
awe	3	7103	n.	敬畏	夕阳	灯笼			ex.awe	ɒ:	使敬畏
awesome	3	6337	adj.	引起敬畏的	半透明的	可溶解的			ex.awesome	'ɒ:sәm	可怕的
axe	3	11388	n.	斧	鞋跟	鼓槌			ex.axe		削减|斧头
baby	3	588	n.	婴孩	皮革	螺帽			ex.baby	'beibi	婴儿
baby boom	3		n.	生育高峰	移动硬盘	售票窗口			ex.baby boom	ˈbeibi bu:m	
backup	3	5476	n.	倒车	年鉴	书架			ex.backup	'bækʌp	DOS外部命令|候补的|做备份|后援|后退|备份|支持|支持的|阻塞
backyard	3	4387	n.	后院	毛毯	草原			ex.backyard	'bæk'jɑ:d	后庭
bad	3	282	adj.	坏的	干燥	透明			ex.bad	bæd	坏|坏地
bag	3	1008	n.	袋子	闪电	卷轴			ex.bag	bæg	使膨大|猎获|袋状物|装袋
bail	3	7956	n.	保释	鞋带	河床			ex.bail	beil	拎环|杓|栅栏|舀水
ball	3	912	n.	球	台阶	书架			ex.ball	bɒ:l	捏成球形|球状物|舞会
banana	3	4677	n.	香蕉	灯笼	月票			ex.banana	bә'nɑ:nә	
bank	3	663	n.	银行	车灯	卷轴			ex.bank	bæŋk	堤|岸|库
banknote	3	28997	n.	钞票	鼓槌	水闸			ex.banknote	'bæŋknәut	
barbecue	3	6778	n.	烤肉	工资	岩浆			ex.barbecue	'bɑ:bikju:	烧烤
barracks	2	8841	n.	兵营	毛毯	水闸			ex.barracks		简陋的房子|营房|警察所
basket	3	3255	n.	篮	卷轴	年鉴			ex.basket	'bɑ:skit	篮子|装入篮
basketball	3	1799	n.	篮球	灯笼	玫瑰			ex.basketball	'bɑ:skitbɒ:l	
bass	2	5126	n.	低沉的声音	冷却装置	跨海大桥			ex.bass	bæs	低音的|椴树|男低音
battalion	3	8735	n.	营	浓雾	鞋带			ex.battalion	bә'tæljәn	军队|集团
batter	2	7225	v.	连续猛打	倒车入库	涂抹颜料			ex.batter	'bætә	击球员|打击手|猛击|面糊
beak	2	11092	n.	鸟嘴	台灯	肩膀			ex.beak	bi:k	喙|嘴
bear	3	1619	n.	熊	灯笼	座垫			ex.bear	bєә	产生|压挤|忍受|怀有|支承|结果实|行进|转向|通过卖空使跌价
beat	3	1036	n.	心跳	车票	台阶			ex.beat	bi:t	打|打败|拍|拍子|拍打|敲打声|疲乏的|的过去式|节拍|颓废的
because	3	89	conj.	因为	要不	除非			ex.because	bi'kɒ:z	
beckon	2	8776	v.	招手示意	剪断绳索	通风散热			ex.beckon	'bekәn	召唤|吸引|表召唤的点头
become	3	139	v.	变成	搭建	翻译			ex.become	bi'kʌm	变得|适合
bed	3	683	n.	床	月票	夕阳			ex.bed	bed	一层|安装|底座|形成坚实的一层|提供宿处|栽种|河床|睡|睡眠处|路基
beef	3	3505	n.	牛肉	河床	座垫			ex.beef	bi:f	养|告发|宰|抱怨|肌肉
beer	3	1902	n.	啤酒	鞋带	石灰			ex.beer	biә	
before	3	219	prep.	在…之前	夹在中间	与…同在			ex.before	bi'fɒ:	在前
begin	3	164	v.	开始	减速	绕行			ex.begin	bi'gin	
believe	3	212	v.	相信	颤动	催促			ex.believe	bi'li:v	
bell	3	2646	n.	铃	肩膀	鼓槌			ex.bell	bel	响铃命令|钟
belly	3	3805	n.	腹部	温度	夕阳			ex.belly	'beli	使鼓起|匍匐前进|食欲|鼓起
below	3	1450	prep.	在下面	源自	比着			ex.below	bi'lәu	
benevolent	2	11475	adj.	善意的	偷懒的	发霉的			ex.benevolent	bi'nevәlәnt	慈善的
beset	2	13356	v.	围绕	订阅	旋转			ex.beset	bi'set	使苦恼|镶嵌
beside	3	1981	prep.	在旁边	沿着	靠近			ex.beside	bi'said	
besiege	2	14890	v.	围攻	遮挡	褪色			ex.besiege	bi'si:dʒ	包围
best	3	309	adj.	最好的	无效的	狭窄的			ex.best	best	最好地|最好的人
best-seller	3		n.	畅销书或唱片	移动硬盘	跨海大桥			ex.best-seller	ˌbestˈselə(r)	畅销书作者
better	3	452	adj.	较好的	结实的	斜向的			ex.better	'betә	比较好
between	3	140	prep.	在…之间	与…同在	夹在中间			ex.between	bi'twi:n	
beverage	3	6831	n.	饮料	硬币	工资			ex.beverage	'bevәridʒ	
bibliography	2	14033	n.	参考书目	跨海大桥	售票窗口			ex.bibliography	.bibli'ɒgrәfi	书目|文献目录
big	3	162	adj.	大的	耐磨	干燥			ex.big	big	大量地|重要的
bilateral	2	6869	adj.	有两边的	折叠式的	带磁性的			ex.bilateral	bai'lætәrәl	两侧的|双方的|双边的
bin	3	5370	n.	容器	书签	浓雾			ex.bin	bin	二进制|商业信息网|箱子
binoculars	2	7607	n.	双目镜	调色板	指南针			ex.binoculars	bi'nɒkjulәs	双筒镜
biochemistry	3	17884	n.	生物化学	跨海大桥	售票窗口			ex.biochemistry	.baiәu'kemistri	生化
biography	3	4875	n.	传记	卷轴	餐桌			ex.biography	bai'ɒgrәfi	
biotechnology	3	9499	n.	生物工艺学	售票窗口	移动硬盘			ex.biotechnology	.baiәutek'nɔlәdʒi	生物技术
bird	3	1122	n.	鸟	鼓槌	台灯			ex.bird	bә:d	打鸟|羽毛球
birthday	3	2433	n.	生日	餐桌	树叶			ex.birthday	'bә:θdei	
bit	3	952	n.	少量	餐桌	灯笼			ex.bit	bit	二进制数位|控制|机内测试|比特|的过去式和过去分词|给马上嚼子|辅币|马嚼子
bitch	3	5650	n.	母狗	鞋带	硬币			ex.bitch	bitʃ	母狐|母狼
black	3	253	n.	黑色	车票	台阶			ex.black	blæk	黑色的|黑颜料
blackboard	3	13322	n.	黑板	窗帘	年鉴			ex.blackboard	'blækbɒ:d	
blackmail	2	17169	n.	勒索	灯笼	座垫			ex.blackmail	'blækmeil	
bloc	2	8313	n.	集团	闪电	河床			ex.bloc	blɒk	
block	3	1314	n.	街区	河床	鞋跟			ex.block	blɒk	使成块状|块|封锁|数据块|木块|石块|阻塞
blog	3	7748	n.	博客	课表	渔网			ex.blog		网络日志|部落格
blow	3	1414	n.	吹	鞋跟	车灯			ex.blow	blәu	吹响|开花|打击|殴打|花开|风吹
blue	3	842	n.	蓝色	水闸	肩膀			ex.blue	blu:	下流的|变蓝|忧郁的|染成蓝色|蓝色的
blueprint	3	7570	n.	蓝图	卷轴	车灯			ex.blueprint	'blu:'print	制成蓝图|计划|设计图
bluff	2	7842	n.	断崖	岩浆	石灰			ex.bluff	blʌf	吓唬|欺骗|直率的|绝壁
boat	3	1231	n.	船	餐桌	青苔			ex.boat	bәut	乘船|以船运
body	3	313	n.	身体	鼓槌	插座			ex.body	'bɒdi	主要部分|人|体|团体|尸体|赋以形体
bolster	2	6692	n.	支持	台灯	小船			ex.bolster	'bәulstә	支撑|长枕
book	3	241	n.	书	铅笔	工资			ex.book	buk	书籍|名册|工作簿|帐簿|登记|预订
boom	3	3171	n.	繁荣	年鉴	鞋带			ex.boom	bu:m	使兴旺|发隆隆声|急速发展|隆隆声
borrow	3	3214	v.	借	校准	卸货			ex.borrow	'bɒrәu	借位|借位数|借入|借用
botany	2	20491	n.	植物学	小提琴	洗衣机			ex.botany	'bɒtәni	
both	3	255	det.	两者都	这几种	每个	both sides		ex.both	bәuθ	两者|两者的
bother	3	2189	v.	烦扰	点燃	褪色			ex.bother	'bɒðә	操心|烦恼|纠纷|讨厌的人|迷惑|麻烦
bottle	3	1740	n.	瓶子	车厢	渔网			ex.bottle	'bɒtl	围困|抑制|装瓶|酒瓶
bouquet	2	9088	n.	花束	鞋跟	绿茶			ex.bouquet	bu'kei	丛|末梢分极|酒香
bout	2	5865	n.	一回	窗帘	浓雾			ex.bout	baut	发作|回合|较量
bowel	3	9380	n.	肠	台灯	螺帽			ex.bowel	'bauәl	内脏|内部|挖…的内脏
box	3	795	n.	盒子	灯笼	贝壳			ex.box	bɒks	一巴掌|打耳光|拳击|方框|箱|装…入盒中|装箱
boxing	3	5637	n.	拳击	台灯	皮革			ex.boxing	'bɒksiŋ	围模
boy	3	382	n.	男孩	水闸	皮革			ex.boy	bɒi	儿子|少年
bracket	3	7618	n.	支架	餐桌	书签			ex.bracket	'brækit	托架|括入括弧|括号|括弧|方括号|装托架
brag	3	8048	n.	吹牛	皮革	窗框			ex.brag	bræg	
brand-new	3		adj.	崭新的	酸甜的	光滑的			ex.brand-new		
breach	2	7862	n.	裂口	肩膀	书架			ex.breach	bri:tʃ	攻破|破坏|破裂|突破|跳出水面|违反|违背
bread	3	2113	n.	面包	河床	电源			ex.bread	bred	生计|裹以面包屑|食物
break	3	494	n.	休息	渔网	沙漏			ex.break	breik	DOS内部命令|中断|决裂|分隔符|削弱|变弱|弄坏|弄破|打断|打破|放弃|暂停|破坏|破晓|破碎|破裂处|突变|绝交|违反
breakfast	3	2382	n.	早餐	玫瑰	书签			ex.breakfast	'brekfәst	
breakthrough	3	5308	n.	突破	台阶	年鉴			ex.breakthrough	'breikθru:	新发现|新进展
brew	2	10422	n.	酿造酒	小提琴	指南针			ex.brew	bru:	酝酿|酿造
bride	3	4871	n.	新娘	卷轴	讲义			ex.bride	braid	
bridge	3	1687	n.	桥	车厢	船票			ex.bridge	bridʒ	架桥于|桥接器|桥梁|桥牌|网桥|舰桥|跨越
briefcase	3	7660	n.	公事包	温度计	调色板			ex.briefcase	'bri:fkeis	
brigade	2	9282	n.	旅	螺帽	年鉴			ex.brigade	bri'geid	团体|组|队
bright	3	1308	adj.	明亮的	弯曲的	光滑的			ex.bright	brait	明亮地|欢快地|欢快的|聪明的|鲜明的
bring	3	215	v.	带来	奔跑	绕行			ex.bring	briŋ	产生|促使|提出|生产
brink	2	7663	n.	边缘	车票	座垫			ex.brink	briŋk	陡岸
brochure	3	6585	n.	小册子	收音机	洗衣机			ex.brochure	'brәuʃә	小册
broke	3	10154	adj.	一文不名的	折叠式的	带磁性的			ex.broke	brәuk	的过去式
broker	3	4073	n.	掮客	小船	索道			ex.broker	'brәukә	经纪人
brother	3	614	n.	兄弟	玻璃	浓雾			ex.brother	'brʌðә	
brown	3	1769	n.	褐色	石灰	贝壳			ex.brown	braun	变褐色|褐色的
brunch	3	13712	n.	早午餐	小提琴	洗衣机			ex.brunch	brʌntʃ	
brush	3	3223	n.	刷子	座垫	列车			ex.brush	brʌʃ	争吵|刷|掠过|擦过|毛笔|电刷
buck	3	2493	n.	元	年鉴	餐桌			ex.buck	bʌk	反对|吹牛|培克|用碱水洗|碱水|纨绔子弟|自夸|谈话|闲聊|雄的|雄鹿|鞍马|马背突然拱起
buckle	3	8961	n.	皮带扣	指南针	收音机			ex.buckle	'bʌkl	使弯曲|变弯曲|屈服|扣住|扣子
buddy	3	4109	n.	好朋友	马蹄铁	收音机			ex.buddy	'bʌdi	伙伴
buffer	2	8759	n.	缓冲器	垃圾桶	马蹄铁			ex.buffer	'bʌfә	缓冲|缓冲区
buffet	3	8330	n.	自助餐	截面图	小提琴			ex.buffet	'bʌfit	冲击|奋斗|小卖部|搏斗|殴打|碗橱|连续打
build	3	408	v.	建立	眨眼	借阅			ex.build	bild	体格|建筑|构造
bully	3	7398	n.	欺凌弱小者	售票窗口	跨海大桥			ex.bully	'buli	十分|土霸|威胁|恐吓|欺负|特好的|第一流的
bumper	3	10621	n.	缓冲器	指南针	温度计			ex.bumper	'bʌmpә	大胜利的|满杯
bureaucrat	2	6933	n.	官僚作风的人	冷却装置	跨海大桥			ex.bureaucrat	'bjuәrәukræt	官僚|官僚主义者
bus	3	1453	n.	公共汽车	移动硬盘	售票窗口			ex.bus	bʌs	总线|母线|汇流条
businessman	3	3840	n.	商人	食堂	讲义			ex.businessman	'biznismæn	实业家|工商业家
bust	2	6688	n.	半身像	调色板	温度计			ex.bust	bʌst	使爆裂|使破产|失败|操作错|殴打|爆裂|破产|胸部
busy	3	1924	adj.	忙碌的	加厚的	油腻的			ex.busy	'bizi	使忙|忙|忙碌|没空的|热闹的
but	3	23	conj.	但是	否则	因为			ex.but	bʌt	仅仅|除了
buy	3	397	v.	买	排队	绕行			ex.buy	bai	买得的东西|获得|购买
by	3	30	prep.	乘	紧靠	对面	go by train		ex.by	bai	在…之旁|在近处|由|经|经过|被
bystander	3	11928	n.	旁观者	截面图	小提琴			ex.bystander	'baistændә(r)	候补陪审员|目击者
cab	3	4220	n.	出租车	收音机	截面图			ex.cab	kæb	乘出租马车|出租汽车|出租马车
calcium	2	5615	n.	钙	小船	课表			ex.calcium	'kælsiәm	钙C
calf	3	5631	n.	小牛	石灰	台灯			ex.calf	kɑ:f	小牛皮|腓肠
call	3	122	v.	打电话	做记录	打瞌睡	call a friend		ex.call	kɒ:l	DOS内部命令|叫喊|叫牌|召集|号召|呼叫|要求|访问|调用
calling	3	9002	n.	职业	渔网	食堂			ex.calling	'kɒ:liŋ	召集|呼叫|呼唤|行业
calorie	3	13241	n.	卡路里	垃圾桶	截面图			ex.calorie	'kælәri	
can	3	37	aux.	能够	正在	必须	you can swim		ex.can	kæn	作废字符|可以|容器|罐头|能|装罐
caption	2	9117	n.	说明	渔网	灯泡			ex.caption	'kæpʃәn	加上标题|加上说明|字幕|标题
car	3	289	n.	汽车	贝壳	食堂			ex.car	kɑ:	客车|车
caravan	2	10211	n.	旅行队	指南针	马蹄铁			ex.caravan	'kærәvæn	商队|有篷顶的大车|结队商贩
carbohydrate	2	3831	n.	碳水化合物	冷却装置	移动硬盘			ex.carbohydrate	.kɑ:bәu'haidreit	糖类
card	3	892	n.	卡片	夕阳	车票			ex.card	kɑ:d	卡|备置卡片|明信片|梳棉机|梳理|纸牌|节目单|记于卡片上
cardboard	3	7873	n.	薄纸板	截面图	温度计			ex.cardboard	'kɑ:dbɒ:d	卡片纸板|卡纸板|咭纸|特等纸板
cardinal	2	15572	n.	红衣主教	售票窗口	冷却装置			ex.cardinal	'kɑ:dinәl	主要的|深红色的|鲜红色
care	3	434	n.	小心	卷轴	讲义			ex.care	kєә	介意|关心|喜欢|在意|忧虑|照料
carry	3	487	n.	进位	列车	座垫			ex.carry	'kæri	传送|包含|射程|携带|支持|能达到|被携带|运载|运送|进位数
carton	2	9292	n.	硬纸盒	截面图	收音机			ex.carton	'kɑ:tn	卡纸|纸板箱
case	3	186	n.	情形	窗帘	食堂			ex.case	keis	事实|包盖|容器|情况|框子|案例|病例|箱|装箱
cashier	3	11211	n.	出纳员	指南针	截面图			ex.cashier	kæ'ʃiә	司库|收支员
casino	2	4325	n.	卡西诺赌场	售票窗口	移动硬盘			ex.casino	kә'si:nәu	卡西诺牌戏
cat	3	1775	n.	猫	年鉴	台阶			ex.cat	kæt	呕吐|恶妇|计算机辅助排字|计算机辅助排版|计算机辅助教学|计算机辅助教育|计算机辅助测试|计算机辅助翻译
catch	3	586	n.	捕捉	卷轴	岩浆			ex.catch	kætʃ	听清楚|感染|抓|抓住|拉手|捕捉之物|燃着|赶上|陷阱
cauliflower	2	17817	n.	花椰菜	指南针	温度计			ex.cauliflower	'kɒliflauә	
celebrity	2	2960	n.	名声	问号	石灰			ex.celebrity	si'lebrti	名人
cell-phone	3		n.	移动电话	跨海大桥	冷却装置			ex.cell-phone	'self'əʊn	手机
Celsius	3	30514	adj.	摄氏的	积雪的	结实的			ex.celsius	'selsiәs	
cemetery	2	4589	n.	墓地	食堂	灯笼			ex.cemetery	'semitәri	公墓
census	2	6047	n.	户口普查	移动硬盘	售票窗口			ex.census	'sensәs	实施统计调查
centimeter	3	10718	n.	厘米	工资	玻璃			ex.centimeter	'sentimi:tә	
certify	2	7042	v.	证明	扭动	退还			ex.certify	'sә:tifai	保证
chair	3	946	n.	椅子	样本	年鉴			ex.chair	tʃєә	主席|使入座|使就任要职|显要的席位
champagne	3	5400	n.	香槟酒	小提琴	指南针			ex.champagne	ʃæm'pein	香槟酒色
chancellor	2	11335	n.	大臣	浓雾	鞋跟			ex.chancellor	'tʃɑ:nsәlә	司法官|大使馆|大学校长|总理|领事馆的一等秘书|首相
change	3	306	n.	变化	食堂	车灯			ex.change	tʃeindʒ	兑换|找回的零钱|找头|改变|更换
chant	2	6880	n.	圣歌	岩浆	鞋带			ex.chant	tʃænt. tʃɑ:nt	吟唱|诵扬|赞美诗
chapel	2	7252	n.	小教堂	收音机	洗衣机			ex.chapel	'tʃæpәl	礼拜式
chat	3	5055	n.	闲谈	年鉴	贝壳			ex.chat	tʃæt	聊天
cheap	3	1930	adj.	便宜的	刺耳的	无效的			ex.cheap	tʃi:p	不值钱的|便宜地|可鄙的
check	3	854	n.	检查	青苔	草稿			ex.check	tʃek	复选|寄存|寄物牌|开支票|托运|支票|核对|象棋中将军|逐项相符|阻止|阻止物
chef	3	3164	n.	厨师	工资	台灯			ex.chef	ʃef	
child	3	115	n.	孩子	鼓槌	肩膀			ex.child	tʃaild	产物|儿童|追随者
china	3	7946	n.	中国	小船	卷轴			ex.china	'tʃainә	中国的|瓷器
choir	2	5331	n.	唱诗班	指南针	调色板			ex.choir	'kwaiә	合唱|唱诗班的席位
cholesterol	3	3119	n.	胆固醇	截面图	马蹄铁			ex.cholesterol	kә'lestәrɒl	
chopstick	3	35243	n.	筷子	玫瑰	台阶			ex.chopstick	'tʃɔpstik	
chore	3	6028	n.	零工	石灰	浓雾			ex.chore	tʃɒ:	家务
chunk	2	4502	n.	大块	树叶	车厢			ex.chunk	tʃʌŋk	定样|矮胖的人
cinema	3	8165	n.	电影院	截面图	马蹄铁			ex.cinema	'sinәmә	电影
city	3	290	n.	城市	台阶	夕阳			ex.city	'siti	市|都市
civic	2	3970	adj.	市的	干燥	耐磨			ex.civic	'sivik	公民的|公民资格的|市民的
clan	2	5636	n.	氏族	台灯	石灰			ex.clan	klæn	宗族|支|集团
clarity	3	5443	n.	清楚	灯笼	鞋带			ex.clarity	'klærәti	明晰|清晰性|透明度|透明性
class	3	431	n.	班级	工资	帆布			ex.class	klɑ:s	分类|种类|类|类别|类程|课|阶级
classroom	3	1479	n.	教室	车灯	小船			ex.classroom	'klɑ:sru:m	
clause	3	6415	n.	子句	车厢	索道			ex.clause	klɒ:z	条款
clean	3	1514	adj.	干净的	酸甜的	轻柔的			ex.clean	kli:n	使干净|出空|完全地|打扫|清洁地|清理|清白的|简洁的|被搞干净
cleanse	2	10540	v.	使清洁	做记录	打瞌睡			ex.cleanse	klenz	使纯净|净化|精炼|纯化
clear	3	563	adj.	清楚的	干燥的	弯曲的			ex.clear	kliә	变清澈|放晴|明确的|清晰地|清除|清除障碍|澄清|澄清的|空隙
clear-cut	3		adj.	轮廓清晰的	折叠式的	可溶解的			ex.clear-cut		明确的|清晰的|清楚的|轮廓清楚的
clearance	2	8962	n.	清除	插座	课表			ex.clearance	'kliәrәns	空隙|间隙
clench	2	8816	n.	牢牢抓住	跨海大桥	售票窗口			ex.clench	klentʃ	握紧|敲弯|敲弯钉尖|牢牢地抓住|确定|紧握|钉牢|钉紧
clergy	2	6499	n.	牧师	车票	玫瑰			ex.clergy	'klә:dʒi	僧侣|神职人员
cliche	2	8808	n.	陈腔滥调	跨海大桥	冷却装置			ex.cliche	'kli:ʃei	凸印版|陈腐的
click	3	3794	n.	咔哒声	小提琴	垃圾桶			ex.click	klik	作咔哒声|使发咔哒声|单击|啪嗒声
clog	2	9458	n.	障碍	玻璃	皮革			ex.clog	klɒg	脚坠|阻塞
clone	3	9023	n.	无性系	收音机	截面图			ex.clone	klәun	代用件
close	3	649	n.	结束	绿茶	草稿			ex.close	klәuz	严密的|亲密的|亲近的|使接近|使靠近|关|关闭|关闭的|完结|封闭|接近地|狭窄的|秘密的|紧密地|靠近|靠近的
clothes	3	1434	n.	衣服	窗帘	讲义			ex.clothes	klәuðz	
cloud	3	1914	n.	云	玻璃	食堂			ex.cloud	klaud	乌云密布|以云遮敝|使黯然|烟雾|疑团|笼罩|阴暗|阴沉
cocaine	2	4315	n.	可卡因	温度计	调色板			ex.cocaine	kә'kein	古柯碱
cockpit	2	7162	n.	驾驶员座舱	跨海大桥	售票窗口			ex.cockpit	'kɒkpit	战场
cocktail	2	5220	n.	鸡尾酒	马蹄铁	截面图			ex.cocktail	'kɒkteil	开味品|鸡尾酒会的
coconut	2	6812	n.	椰子	卷轴	玫瑰			ex.coconut	'kәukәnәt	
coexist	2	9957	v.	共存	加热	溶解			ex.coexist	.kәuig'zist	
coffee	3	1388	n.	咖啡	浓雾	鞋跟			ex.coffee	'kɒfi	咖啡色|咖啡豆
cohesion	3	10791	n.	结合	闪电	书架			ex.cohesion	kәu'hi:ʒәn	内聚|内聚性|黏聚
college	3	415	n.	学院	索道	皮革			ex.college	'kɒlidʒ	大学|学会
colon	3	8209	n.	冒号	索道	插座			ex.colon	'kәulәn	结肠
come	3	70	v.	过来	扭动	褪色			ex.come	kʌm	出现|到达|喂|开始|来
comet	2	5217	n.	彗星	水闸	年鉴			ex.comet	'kɒmit	
comic	2	5277	n.	连环漫画	跨海大桥	移动硬盘			ex.comic	'kɒmik	喜剧演员|喜剧的|有趣的|滑稽的|滑稽的人
comma	3	18884	n.	逗点	食堂	鞋带			ex.comma	'kɒmә	逗号
commemorate	2	8691	v.	纪念	打印	计数			ex.commemorate	kә'memәreit	
commune	3	14138	n.	恳谈	卷轴	铅笔			ex.commune	kә'mju:n	亲密交谈|公社|社区|融为一体
company	3	189	n.	公司	书架	螺帽			ex.company	'kʌmpәni	一群|交往|友伴|朋友|连队|陪伴
compartment	2	6561	n.	分隔间	指南针	截面图			ex.compartment	kәm'pɑ:tmәnt	卧车包房|防水舱隔|隔室|隔间
compassion	2	4986	n.	同情	水闸	青苔			ex.compassion	kәm'pæʃәn	怜悯
complacent	2	14481	adj.	满足的	光滑的	灰白的			ex.complacent	kәm'pleisnt	得意的|自满的
complexion	2	10375	n.	肤色	铅笔	列车			ex.complexion	kәm'plekʃn	体质|局面|情况|面容|面色
concurrent	2	12234	adj.	同时发生的	不均匀的	带磁性的			ex.concurrent	kәn'kʌrәnt	一致的|共行的|同时发生的事件|并发的|并行的
condolence	2	13549	n.	哀悼	螺帽	石灰			ex.condolence	kәn'dәulәns	吊唁
conducive	2	11002	adj.	有益于…的	折叠式的	不均匀的			ex.conducive	kәn'dju:siv	助长的|有助于…的
confederation	2	18262	n.	同盟	插座	讲义			ex.confederation	kәn.fedә'reiʃәn	组织联盟|联盟
confide	2	7928	v.	吐露	缝补	加热			ex.confide	kәn'faid	信赖|委托
Confucian	3	20527	adj.	孔子的	光滑的	寒冷的			ex.confucian	kәn'fju:ʃ(ә)n	儒家|儒家学说的|儒家的|孔丘的|孔夫子的|孔子的门徒
congregate	2	12537	v.	集合	伸展	缝补			ex.congregate	'kɒŋgrigeit	聚集|集体的|集合在一起的
connotation	2	11350	n.	含蓄	闪电	小船			ex.connotation	.kɒnәu'teiʃәn	内涵
conscientious	3	11605	adj.	有责任心的	不均匀的	可溶解的			ex.conscientious	.kɒnʃi'enʃәs	凭良心做的|有道德感的|本着良心的|负责的
conspire	2	9702	v.	阴谋	敲门	退还			ex.conspire	kәn'spaiә	共谋|协力|图谋
consulate	2	15593	n.	领事	车灯	青苔			ex.consulate	'kɒnsjulit	领事任期|领事馆
contagious	2	11527	adj.	触染性的	可溶解的	半透明的			ex.contagious	kәn'teidʒәs	会蔓延的|触染的
contingent	2	9268	adj.	或许发生的	不均匀的	半透明的			ex.contingent	kәn'tindʒәnt	偶然事件|偶然发生的|分遣队|附随的
convoy	2	8446	n.	护送	书签	车票			ex.convoy	'kɒnvɒi. kәn'vɒi	护卫|护航
cook	3	1419	n.	厨子	餐桌	列车			ex.cook	kuk	加热|厨师|在煮着|烹调|煮饭
cookie	3	3269	n.	饼干	夕阳	铅笔			ex.cookie	'kuki	小甜点|糕点
cool	3	1451	n.	凉爽	座垫	水闸			ex.cool	ku:l	使冷却|使平静|冷却|冷淡的|冷静的|凉爽的|凉爽的空气|平息
cop	3	2199	n.	警官	索道	车灯			ex.cop	kɒp	抓住
copy	3	1927	n.	副本	夕阳	窗框			ex.copy	'kɒpi	DOS内部命令|一册|复制|复制文件|复印|抄袭|摹仿
copyright	3	6066	n.	版权	石灰	样本			ex.copyright	'kɒpirait	著作权
coral	2	6040	n.	珊瑚	铅笔	灯泡			ex.coral	'kɒrәl	珊瑚色
cork	2	12801	n.	软木塞	小提琴	马蹄铁			ex.cork	kɒ:k	木栓|软木|软木树
corner	3	1127	n.	角落	台阶	草稿			ex.corner	'kɒ:nә	使陷入绝境|垄断|相交成角|窘境|转角|边角|迫至一隅
cornerstone	3	9822	n.	奠基石	调色板	温度计			ex.cornerstone	'kɔ:nәstәjn	基础
corporal	2	18525	n.	下士	书架	灯笼			ex.corporal	'kɒ:pәrәl	个人的|肉体的|身体的
corpse	2	5559	n.	尸体	窗帘	帆布			ex.corpse	kɒ:ps	
cosmetic	2	8341	n.	化妆品	指南针	垃圾桶			ex.cosmetic	kɒz'metik	化妆用的
cosmopolitan	2	12655	adj.	世界主义的	折叠式的	可溶解的			ex.cosmopolitan	,kɔzmә'pɔlitәn	不偏狭的|世界主义者|世界性|世界性的|全世界的|卓有见识的|遍生的
cost	3	550	n.	成本	岩浆	书签	the total cost		ex.cost	kɒst	代价|价值|使失去|使花费|值|花费|费用
could	3	71	aux.	能够	本该	不妨	could read at five		ex.could	kud	可以|能
countdown	3	14708	n.	倒计数	马蹄铁	温度计			ex.countdown	'kauntdaun	
counterfeit	2	17208	n.	赝品	台灯	插座			ex.counterfeit	'kauntәfit	仿造|伪装|伪造品|假冒的|假装|假装的
country	3	166	n.	国家	铅笔	帆布			ex.country	'kʌntri	DOS外部命令|乡下的|乡村|农村的|地区|故乡|用于设定国家代码
countryside	3	5320	n.	乡下地方	售票窗口	跨海大桥			ex.countryside	'kʌntrisaid	乡下居民
coup	2	4514	n.	砰然的一击	售票窗口	跨海大桥			ex.coup	'ku:	中|出乎意料的行动|击|发作|妙计|政变
coupon	3	10119	n.	息票	餐桌	鼓槌			ex.coupon	'ku:pɒn	利息单|联票|赠券
courtyard	3	5825	n.	庭院	鞋跟	草原			ex.courtyard	'kɒ:tjɑ:d	天井
cover	3	560	n.	盖子	船票	书签			ex.cover	'kʌvә	保护|包括|封面|掩护|掩饰|藉口|覆盖
cowboy	3	5048	n.	牛仔	样本	肩膀			ex.cowboy	'kaubɒi	牛郎|牧童
crackdown	2	9337	n.	制裁	窗帘	餐桌			ex.crackdown	'krækdaun	痛击|镇压
cracker	3	7634	n.	饼干	列车	鼓槌			ex.cracker	'krækә	爆竹|破袭者
cram	2	7380	v.	塞满	褪色	打印			ex.cram	kræm	填满|极度拥挤|死记硬背|猛吃|贪吃
crate	2	7796	n.	板条箱	指南针	收音机			ex.crate	kreit	筐|篓|装货箱
crave	2	7562	v.	渴望	眨眼	褪色			ex.crave	kreiv	恳求|热望
credible	2	5991	adj.	可信的	静止的	斜向的			ex.credible	'kredәbl	可靠的
credit	3	1125	n.	信用	问号	餐桌			ex.credit	'kredit	信任|信用量|学分|归功于|相信|荣誉|贷款|赞颂
crocodile	3	10171	n.	鳄鱼	列车	河床			ex.crocodile	'krɒkәdail	
crouch	2	6738	n.	蹲伏	座垫	问号			ex.crouch	'krautʃ	低头|缩着|蜷着|蜷缩|蹲下
crumble	2	7038	v.	粉碎	打印	擦亮			ex.crumble	'krʌmbl	崩溃|成为碎屑|瓦解|败落
crunch	2	7540	v.	压碎	盘起	奔跑			ex.crunch	krʌntʃ	咬碎|咬碎声|嘎吱嘎吱地踏过|嘎吱嘎吱的咬嚼
cry	3	1351	n.	叫声	夕阳	渔网			ex.cry	krai	叫|叫喊|哭|哭出|哭声|喊|大叫|大声说
cub	2	10403	n.	幼兽	绿茶	玻璃			ex.cub	kʌb	年轻人
cuisine	2	6403	n.	烹调风格	售票窗口	跨海大桥			ex.cuisine	kwi:'zi:n	厨房|烹调法|烹饪
cult	2	5245	n.	膜拜	草原	窗框			ex.cult	kʌlt	一群信徒|巫术|礼拜式|祭仪|迷信
cup	3	780	n.	杯子	铅笔	毛毯			ex.cup	kʌp	为…拔火罐|优胜杯|使成杯状|茶杯
curfew	2	10454	n.	晚钟	月票	书架			ex.curfew	'kә:fju:	宵禁|宵禁令|打晚钟时刻
curtail	2	9041	v.	缩减	扎紧	填满			ex.curtail	kә:'teil	剥夺|剥夺特权|简略
custody	2	4422	n.	监护	样本	讲义			ex.custody	'kʌstәdi	保护|保管|拘留|照顾|监禁
customs	3		n.	海关	毛毯	闪电			ex.customs		关卡|关税
cut	3	414	n.	切口	月票	小船			ex.cut	kʌt	伤口|停止|关|减少|切|切断|删节|刺痛|削|削减|剪切|剪辑|割|割伤|开辟|抄近路|排斥|显出|相交|砍|经切割的|缩减的|缩短|通路|降低|雕刻
cute	3	4345	adj.	可爱的	结实的	昂贵的			ex.cute	kju:t	伶俐的|品他病|聪明的
cyberspace	3	11760	n.	网络空间	冷却装置	售票窗口			ex.cyberspace		空间|网控空间
dad	3	1814	n.	爸爸	鼓槌	书架			ex.dad	dæd	爹爹
dance	3	1671	n.	跳舞	餐桌	绿茶			ex.dance	dæns. dɑ:ns	舞会|舞蹈
dark	3	857	n.	黑暗	样本	窗帘			ex.dark	dɑ:k	夜|无知的|暗的|模糊|模糊的|深色的|隐密的|黄昏|黑暗的
dart	2	7226	n.	飞镖	插座	贝壳			ex.dart	dɑ:t	投射|疾走|突进
database	3	3638	n.	数据库	收音机	温度计			ex.database	'deitәbeis	
date	3	1201	n.	日期	螺帽	索道			ex.date	deit	定日期|枣椰树|注明日期|约会|过时
daughter	3	634	n.	女儿	木椅	车票			ex.daughter	'dɒ:tә	女儿的
day	3	90	n.	天	沙漏	小船			ex.day	dei	工作日|日|日子|昼|白天
dead	3	726	adj.	死的	透明	干燥			ex.dead	ded	不活泼的|完全地|死者|熄灭的|直接地|麻木的
deadline	3	4032	n.	最后期限	售票窗口	移动硬盘			ex.deadline	'dedlain	截止日期|截止期限
deadlock	2	17906	n.	僵局	水闸	食堂			ex.deadlock	'dedlɒk	停顿|死锁|相持不下
dear	3	3337	n.	亲爱的人	跨海大桥	冷却装置			ex.dear	'diә	严重的|亲爱的|啊|急迫的|昂贵的|深爱地|高价地
debris	2	4572	n.	碎片	铅笔	水闸			ex.debris	'deibri:	残骸|碎屑
debut	2	4455	n.	初次登台	冷却装置	跨海大桥			ex.debut	'deibju:	开张
December	3	1060	n.	十二月	截面图	马蹄铁			ex.december	di'sembә	
decide	3	456	v.	决定	跳跃	遮挡			ex.decide	di'said	判决
deep	3	975	adj.	深的	透明	耐热			ex.deep	di:p	深入地|深处|深渊
defer	3	8699	v.	推迟	缝补	加热			ex.defer	di'fә:	使延期|使推迟|听从|延期
delude	2	17446	v.	迷惑	染红	敲门			ex.delude	di'lu:d	蛊惑
demographic	2	4615	adj.	人口统计的	带磁性的	不均匀的			ex.demographic	.demә'græfik	人口学的
dent	3	9610	n.	凹痕	样本	铅笔			ex.dent	dent	使凹下|削弱|塌陷
dental	3	7161	adj.	牙齿的	潮湿的	沉重的			ex.dental	'dentl	牙的|齿的|齿音|齿音字母
deplete	2	10191	v.	耗尽	退还	翻译			ex.deplete	di'pli:t	使衰竭|减少|排除
deplore	2	13986	v.	悲悼	收割	折返			ex.deplore	di'plɒ:	哀叹|对…深感遗憾
deport	2	10824	v.	举止	扎紧	褪色			ex.deport	di'pɒ:t	放逐|递解|驱逐|驱逐出境
depot	2	10213	n.	停车场	调色板	截面图			ex.depot	'depәu	仓库|积存|贮存|贮藏所|车站
depreciate	2	23823	v.	贬值	颤动	伸展			ex.depreciate	di'pri:ʃieit	贬低|降价
derail	2	10587	v.	使出轨	做记录	打瞌睡			ex.derail	di'reil	脱轨器|转移指令
deregulate	2	16898	v.	解除管制	涂抹颜料	通风散热			ex.deregulate	di:re^jjleit	
desk	3	1659	n.	书桌	车灯	样本			ex.desk	desk	办公桌|工作台
desktop	3	6830	n.	桌面	样本	水闸			ex.desktop	'desktɔp	
deter	2	6645	v.	制止	计数	种植			ex.deter	di'tә:	吓住|威慑
detergent	2	12593	n.	清洁剂	温度计	洗衣机			ex.detergent	di'tә:dʒәnt	洗涤剂
detriment	2	14289	n.	损害	贝壳	硬币			ex.detriment	'detrimәnt	伤害|危害|损害物
devastate	2	6414	v.	毁坏	传染	打印			ex.devastate	'devәsteit	使荒废|掠夺|毁灭
develop	3	484	v.	发展	填满	计数			ex.develop	di'velәp	使发达|显影|洗印|生长|进步
diabetes	3	4089	n.	糖尿病	温度计	马蹄铁			ex.diabetes	daiә'bi:ti:z	多尿症
dictionary	3	8493	n.	字典	讲义	夕阳			ex.dictionary	'dikʃәnәri	词典
die	3	403	v.	死亡	弯腰	传染			ex.die	dai	冲模|平息|死|消逝|渴望|漠然|熄灭|骰子
differentiate	2	6387	v.	区别	扎紧	擦亮			ex.differentiate	.difә'renʃieit	区分
difficult	3	608	adj.	困难的	发亮的	昂贵的			ex.difficult	'difikәlt	
dig	3	2460	v.	挖	扎紧	种植			ex.dig	dig	发掘|挖掘|数位|数字|翻土
digit	3	8519	n.	数字	索道	岩浆			ex.digit	'didʒit	位|位数|指头|数位
dime	3	7518	n.	10分硬币	售票窗口	移动硬盘			ex.dime	daim	
dinner	3	1076	n.	晚餐	绿茶	水闸			ex.dinner	'dinә	宴会|正餐
dinosaur	2	5326	n.	恐龙	玻璃	水闸			ex.dinosaur	'dainәsɒ:	
diplomat	3	4918	n.	外交官	温度计	马蹄铁			ex.diplomat	'diplәmæt	外交家|有外交手腕的人|有权谋的人
disarm	2	8775	v.	解除武装	涂抹颜料	倒车入库			ex.disarm	dis'ɑ:m	放下武器|缓和|裁军
disco	3	10557	n.	夜总会	收音机	指南针			ex.disco	'diskәu	的士高|迪斯科
discord	2	14756	n.	不调和	温度计	截面图			ex.discord	'diskɒ:d	不一致|不和|刺耳
discreet	2	11161	adj.	小心的	直线的	轻柔的			ex.discreet	dis'kri:t	慎重的
discriminate	3	6782	v.	区别	擦亮	旋转			ex.discriminate	dis'krimineit	差别待遇
discuss	3	847	v.	讨论	敲门	收割			ex.discuss	dis'kʌs	论述|辩论
dish	3	1935	n.	盘子	食堂	木椅			ex.dish	diʃ	皿|碟|菜肴
disintegrate	3	10387	v.	分解	盘起	收割			ex.disintegrate	dis'intigreit	分裂|碎裂|蜕变
dismantle	2	7083	v.	拆除…的设备	倒车入库	追踪来源			ex.dismantle	dis'mæntl	分解|去除覆盖物
dissent	2	8162	n.	异议	石灰	课表			ex.dissent	di'sent	不同意|持异议
dissertation	2	9303	n.	论文	车灯	卷轴			ex.dissertation	.disә'teiʃәn	
dissident	2	9680	adj.	意见不同的	可溶解的	折叠式的			ex.dissident	'disidәnt	意见不同的人|持不同政见的|持不同政见者
distill	2	23567	v.	蒸馏	敲门	卸货			ex.distill	dis'til	滴下
dividend	2	5827	n.	被除数	洗衣机	小提琴			ex.dividend	'dividend	股利
do	3	18	v.	做	擦亮	撕破	do your homework		ex.do	du:	完成|进行
doctor	3	570	n.	医生	铅笔	草稿			ex.doctor	'dɒktә	修改|博士|授以博士学位|行医|诊断
dodge	2	6931	v.	避开	翻译	排队			ex.dodge	dɒdʒ	诡计|躲藏|躲避
dog	3	753	n.	狗	帆布	餐桌			ex.dog	dɒg	坏蛋|尾随|跟踪
dogma	2	11758	n.	教条	食堂	螺帽			ex.dogma	'dɒgmә	
dole	2	13250	n.	救济品	马蹄铁	洗衣机			ex.dole	dәul	发放救济|失业救济金
doll	3	3823	n.	洋娃娃	垃圾桶	指南针			ex.doll	dɒl	无头脑的美丽女人
dollar	3	2340	n.	美元	车厢	鞋跟			ex.dollar	'dɒlә	元|纯经济的
dolphin	3	8137	n.	海豚	船票	鼓槌			ex.dolphin	'dɒlfin	
door	3	343	n.	门	温度	河床			ex.door	dɒ:	
double	3	2202	n.	两倍	贝壳	窗框			ex.double	'dʌbl	两倍的|代替|使加倍|加倍|双精度型|双重的|快步走
dough	2	4395	n.	生面团	指南针	马蹄铁			ex.dough	dәu	捏塑体
down	3	118	adv.	向下	常常	至今	look down		ex.down	daun	下|下去|丘陵|向下的|开阔的高地|往下|沿着|软毛|退下命令|降下
downgrade	2	16410	v.	降低	伸展	撕破			ex.downgrade	'dajn^reid	下坡|贬低
download	3	6382	v.	下载	分装	催促	download a file		ex.download		下栽|卸载
downtown	3	3116	n.	市中心区	跨海大桥	冷却装置			ex.downtown	'daun'taun	市中心的|往闹市区
doze	2	11330	v.	打瞌睡	做记录	褪色			ex.doze	dәuz	假寐|打瞌睡度过|瞌睡
draw	3	592	v.	拉	敲门	卸货			ex.draw	drɒ:	制订|吸引|平局|引导|打成平局|抽签|抽签决定|拔出|拔剑|拖|拖拉|挨近|描写|画|绘图|翻牌|草拟|领取
dress	3	1437	n.	服装	螺帽	毛毯			ex.dress	dres	整理|穿着|给…穿衣|覆盖物
dressing	2	5976	n.	调味品	洗衣机	截面图			ex.dressing	'dresiŋ	化妆|穿衣|追肥
drink	3	1232	n.	饮料	树叶	夕阳			ex.drink	driŋk	喝|喝酒|酒
drive	3	490	n.	驾车	夕阳	卷轴			ex.drive	draiv	击球|动力|开车|快车道|推动|推进力|猛击|飞跑|驱使|驱动|驱动器|驾驶
dropout	3	7969	n.	退学学生	售票窗口	冷却装置			ex.dropout	'drɒpaut	中途退学|离去
dry	3	1561	adj.	干的	耐热	透明			ex.dry	drai	变干|干|干涸|干燥的|把…弄干|无酒的|枯燥无味的
dual	3	5602	adj.	双重的	加厚的	平滑的			ex.dual	'dju:әl	双数|双的
dub	2	6064	v.	配音	弯腰	旋转			ex.dub	dʌb	一下击鼓声|击|授予称号|笨蛋|轻点
during	3	198	prep.	在…期间	夹在中间	与…同在	during the lesson		ex.during	'djuәriŋ	在…的时候
dynasty	3	10552	n.	朝代	车票	草稿			ex.dynasty	'dainæsti	王朝
each	3	192	adj.	每个	透明	耐磨			ex.each	i:tʃ	个人|各自|每一
ear	3	1337	n.	耳朵	窗帘	车票			ex.ear	iә	倾听|听觉|抽穗|穗
early	3	365	adj.	早的	耐热	干燥			ex.early	'ә:li	初|很早|早熟的
earth	3	1547	n.	地球	草原	岩浆			ex.earth	ә:θ	世界|埋入土中|尘世|泥土|赶入洞内|躲入洞内
east	3	733	n.	东方	窗框	车厢			ex.east	i:st	东|东方的|向东方|向东的|朝东方
Easter	2	5893	n.	复活节	截面图	马蹄铁			ex.easter	'i:stә	
easy	3	549	adj.	容易的	酸甜的	密封的			ex.easy	'i:zi	从容的|容易地|宽容的|慢慢地|流畅的|疲软的|缓缓的|自在的|舒适的|随便的
easy-going	3		adj.	随和的	浑浊的	生锈的			ex.easy-going		
eat	3	543	v.	吃	染红	卸货			ex.eat	i:t	腐蚀
egg	3	1376	n.	蛋	车票	硬币			ex.egg	eg	卵|挑唆|煽动|调蛋黄
eggplant	3	10618	n.	茄子	台阶	毛毯			ex.eggplant	'egplɑ:nt	
eight	3	739	num.	八	两亿	四十			ex.eight	eit	八个
eighth	3	4425	num.	第八	两亿	六万			ex.eighth	eitθ	八分之一
either	3	558	adj.	任一的	灰白的	发亮的			ex.either	'i:ðә	任一|各一的|或|要么
electoral	2	5088	adj.	选举人的	不均匀的	半透明的			ex.electoral	i'lektәrәl	由选举人组成的|选举的
eleven	3	4273	num.	十一	两亿	第八			ex.eleven	i'levn	十一个
else	3	440	adj.	别的	干燥	耐热			ex.else	els	不然|其他的|另外|否则
email	3		n.	电子信函	跨海大桥	售票窗口			ex.email	'i:'meil	
emancipate	2	23235	v.	释放	擦干	翻译			ex.emancipate	i'mænsipeit	解放
embargo	2	6354	n.	封港令	收音机	截面图			ex.embargo	im'bɑ:gәu	禁止出入港口|禁运
embed	2	6007	v.	使插入	做记录	打瞌睡			ex.embed	im'bed	使嵌入|使深留脑中|嵌入
eminent	2	11109	adj.	显赫的	偷懒的	斜向的			ex.eminent	'eminәnt	有名的|杰出的
empty	3	1644	adj.	空的	透明	耐热			ex.empty	'empti	使变空|使排出|倒空|流空|空|空洞的|空的东西|空腹的|空虚的|空车
emulate	2	9025	v.	效法	收割	敲门			ex.emulate	'emjuleit	仿真|同…竞争|尽力赶上
enact	2	4710	v.	制定法律	通风散热	追踪来源			ex.enact	i'nækt	扮演|条例|法令|法规|颁布
encyclopedia	2	10470	n.	百科全书	冷却装置	售票窗口			ex.encyclopedia	in.saiklәu'pi:diә	
end	3	278	n.	结束	鞋跟	灯笼			ex.end	end	末端|梢|死亡|残余|目标|端|终止|终点|终结
endorse	2	3884	v.	支持	缝补	抛掷			ex.endorse	in'dɒ:s	签署|背书|背书于|赞同|赞成
enjoy	3	881	v.	享受	搭建	旋转			ex.enjoy	in'dʒɒi	享有|喜欢|欣赏|获得某种利益
enlist	2	5254	v.	征募	缩短	延误			ex.enlist	in'list	从军|参与|应募|谋取|赞助
enough	3	374	n.	充足	河床	石灰			ex.enough	i'nʌf	充足的|够|够了|很多|足够
enquire	3	29201	v.	询问	敲门	点燃			ex.enquire	in'kwaiә	
entrust	2	10414	v.	信托	延误	绕行			ex.entrust	in'trʌst	交托|委托
envelop	2	10650	v.	包封	延误	缩短			ex.envelop	in'velәp	信封|包围|遮盖
envoy	2	9956	n.	外交使节	跨海大桥	冷却装置			ex.envoy	'envɒi	代表|使者|使节|特使
epic	2	8602	n.	史诗	小船	书架			ex.epic	'epik	叙事诗|叙事诗的|史诗的
equity	2	3863	n.	公平	树叶	鞋带			ex.equity	'ekwiti	产权|公正|权益
erase	3	5776	v.	抹去	削弱	染红			ex.erase	i'reis	DOS内部命令|抹除|擦掉|擦除|清洗
erode	2	6821	v.	腐蚀	抛掷	计数			ex.erode	i'rәud	侵蚀|受腐蚀
err	3	13165	v.	犯错	扭动	打印			ex.err	ә:	做错|弄错|犯罪|犯错误|陈述
escalate	2	7542	v.	逐步扩大	剪断绳索	倒车入库			ex.escalate	'eskәleit	使逐步上升|逐步升高|逐步增强
esteem	2	11271	n.	尊敬	书架	车灯			ex.esteem	i'sti:m	尊重|认为
ethic	3	7137	n.	道德规范	跨海大桥	移动硬盘			ex.ethic	'eθik	伦理
etiquette	2	11679	n.	礼仪	书签	船票			ex.etiquette	eti'ket	成规|礼节|规则
euro	3	10207	n.	欧元	索道	样本			ex.euro	'juәrәu	
evade	2	9545	v.	逃脱	猜测	订阅			ex.evade	i'veid	规避|逃避
even	3	107	adv.	甚至	宁愿	先前	even a child knows		ex.even	'i:vәn	使平坦|使相等|偶数|偶数的|偶校验|公平的|十分|变平|均等的|完全|实际上|平均的|平坦的|平衡的|恰好的|成为相等|相等的|连贯的
evening	3	961	n.	傍晚	座垫	书签			ex.evening	'i:vniŋ	晚间|末期
ever	3	280	adv.	曾经	非常	独自			ex.ever	'evә	永远|究竟
every	3	172	det.	每个	任何	两者			ex.every	'evri	所有的|每一
everybody	3	799	pron.	每个人	每一样	有些人			ex.everybody	'evribɒdi	人人
everyone	3	529	pron.	每个人	有些人	每一样			ex.everyone	'evriwʌn	人人|系统中的一个组名
everything	3	389	pron.	每件事物	谁也没有	任意一个			ex.everything	'evriθiŋ	所有事物
everywhere	3	1938	adv.	各处	近来	悄声			ex.everywhere	'evrihwєә	到处
example	3	852	n.	例子	玫瑰	索道			ex.example	ig'zæmpl	实例|样本
except	3	1836	v.	除	擦亮	溶解			ex.except	ik'sept	反对|只是|若不是|除了…之外|除外|除非
excerpt	2	6058	n.	摘录	铅笔	玻璃			ex.excerpt	'eksә:pt	引用
excuse	3	3484	v.	原谅	奔跑	着陆			ex.excuse	ik'skju:z	借口|做为…的托辞|理由|申辩|致歉|饶恕
exercise	3	1487	n.	行使	河床	灯泡			ex.exercise	'eksәsaiz	作业|执行|练习|运动|运用|锻炼
expect	3	405	v.	预期	缩短	扭动			ex.expect	iks'pekt	期待|盼望
exponent	2	19547	n.	说明者	温度计	调色板			ex.exponent	ik'spәunәnt	倡导者|指数|说明物|说明的
expressway	3	19642	n.	高速公路	售票窗口	跨海大桥			ex.expressway	ik'spreswei	
eye	3	242	n.	眼睛	餐桌	石灰			ex.eye	ai	注视|看|视力
eyebrow	3	4465	n.	眉毛	插座	车灯			ex.eyebrow	'aibrau	眉
fabulous	2	5757	adj.	传说的	含盐的	偷懒的			ex.fabulous	'fæbjulәs	寓言般的|难以置信的
face	3	330	n.	脸	车票	玫瑰			ex.face	feis	向|外观|朝|正视|正面|现场可改变的控制元件|面临|面容|面对
factory	3	2132	n.	工厂	台灯	电源			ex.factory	'fæktәri	产生地|代理店|商行在国外的代理处
fail	3	808	v.	失败	撕破	扭动			ex.fail	feil	不及格|中断|使…失望|失灵|忘记|缺乏|衰退
fall	3	410	n.	落下	问号	浓雾			ex.fall	fɒ:l	下跌|下降|倒下|倾斜|减弱|变成|垮台|堕落|失守|来临|瀑布|秋天|秋天的|落差|轮到|采伐量|阵亡|降低
family	3	147	n.	家庭	树叶	月票			ex.family	'fæmәli	家人|家庭的|族
far	3	252	adv.	很远	初次	常常	not far away		ex.far	fɑ:	久远的|到很深的程度|到很远的距离|很|甚远地|远的|遥远的
farm	3	1258	n.	农场	车灯	木椅			ex.farm	fɑ:m	农田|种田|耕种
fascist	2	12920	n.	法西斯主义者	售票窗口	移动硬盘			ex.fascist	'fæʃist	法西斯党员
fast	3	1096	adj.	快速的	潮湿的	平滑的			ex.fast	fɑ:st	彻底地|很快地|斋戒|紧的|紧紧地|绝食
fat	3	1575	n.	脂肪	问号	灯泡			ex.fat	fæt	文件分配表|油腻的|肥的|肥肉|胖的|脂油
father	3	267	n.	父亲	列车	台灯			ex.father	'fɑ:ðә	保护|创作|创始者|发明|培养|当…的父亲|祖先|神父|长辈
feat	2	7177	n.	壮举	水闸	插座			ex.feat	fi:t	功绩|合适的|技艺表演|整洁的|灵巧的
February	3	1188	n.	二月	肩膀	木椅			ex.february	'februәri	
federation	3	9044	n.	联邦	窗框	毛毯			ex.federation	fedә'reiʃәn	联合|联盟|联邦政府
feel	3	134	v.	感觉	褪色	搭建			ex.feel	fi:l	以为|同情|摸索|有知觉|觉得|触摸
few	3	185	adj.	很少的	昂贵的	寒冷的			ex.few	fju:	不多的|少数|少数的
field	3	439	n.	领域	木椅	月票			ex.field	fi:ld	使…晒在场上|使上场|场|场地|域|字段|战场|田地|田赛的|田间的|野外的|野生的
fifteen	3	2995	num.	十五	两百	六万			ex.fifteen	'fif'ti:n	十五个
fifth	3	2497	num.	第五	两亿	四十			ex.fifth	fifθ	五分之一
fifty	3	3038	num.	五十	第六	两百			ex.fifty	'fifti	五十个
fill	3	686	v.	装满	催促	排队			ex.fill	fil	供应|供给|充分|充满|变得沉重|填充|填方|弥漫|满足
film	3	593	n.	软片	水闸	书签			ex.film	film	拍摄|拍电影|生薄膜|电影|胶卷|薄膜|覆以薄膜
find	3	95	v.	发现	颤动	填满			ex.find	faind	DOS外部命令|寻找指定的字符串|得到|感到|找到|查找|裁决|认为
fine	3	704	n.	罚款	月票	索道			ex.fine	fain	健康的|变清|变细|好的|很好|晴天|晴朗的|澄清|精炼|精细|精细的|细小的|罚金
fingerprint	3	7263	n.	指纹	列车	工资			ex.fingerprint	'fiŋgәprint	采指纹
finish	3	916	n.	完成	肩膀	河床			ex.finish	'finiʃ	完美|末道漆|毁掉|用完|磨光|结束
fire	3	653	n.	火	岩浆	浓雾			ex.fire	'faiә	使发光|射击|开枪|放枪|激动|火灾|炉火|炮火|点燃|烧制|烧火|热情|电炉|着火|解雇|闪光体
fireworks	3	7823	n.	烟火	问号	灯泡			ex.fireworks	'faiәwә:ks	激烈争论|焰火
first	3	86	adv.	首先	格外	非常			ex.first	fә:st	优先|开始|第一|第一的
fiscal	2	3635	adj.	财政的	沉重的	遮光的			ex.fiscal	'fiskәl	会计的|国库的|财政上的
fish	3	947	n.	鱼	课表	样本			ex.fish	fiʃ	捕鱼|接合板|摸索寻找|查出|用接合板连接|用钩捞取|钓|钓鱼|鱼类|鱼肉
fit	3	1349	n.	适宜	月票	讲义			ex.fit	fit	使合格|使合身|使适应|准备好的|发作|合身|安装|对的|痉挛|符合|适合|适宜的|非特
five	3	299	num.	五	两亿	九百			ex.five	faiv	五个
flavor	3	3118	n.	滋味	草稿	小船			ex.flavor	'fleivә	加味于|调味品
flip	2	3922	v.	掷	加热	遮挡			ex.flip	flip	弹|抛|抽打|无礼的|用指轻弹|空翻|筋斗|翻转|蹦跳|轻击
flirt	2	8036	n.	卖弄风骚的人	售票窗口	跨海大桥			ex.flirt	flә:t	忽然弹出|急动|急扔|挥动|摆动|玩弄|调情|轻快摆动|轻率地对待
floor	3	639	n.	地板	灯笼	浓雾			ex.floor	flɒ:	地面|基底|底价|底部|打倒|楼层|铺地板
flower	3	1489	n.	花	铅笔	沙漏			ex.flower	'flauә	使开花|发育|开花|开花植物|成熟|旺盛|用花装饰|盛时|精华
fly	3	943	n.	苍蝇	月票	鞋跟			ex.fly	flai	两翼昆虫|使飘扬|敏捷的|逃出|逃走|飘扬|飞|飞翔|飞行|飞越
foe	2	7547	n.	仇敌	树叶	青苔			ex.foe	fou	反对者|对手|敌人
folklore	2	11419	n.	民俗学	指南针	收音机			ex.folklore	'fәuklɒ:	民间传说|民间风俗
food	3	366	n.	食物	台灯	铅笔			ex.food	fu:d	养料|食品
foot	3	380	n.	脚	青苔	列车			ex.foot	fut	底部|总计|支付|末尾|步兵|步行|步调|给…换底|英尺|走在…上|跳舞
football	3	1534	n.	足球	毛毯	玻璃			ex.football	'futbɒ:l	橄榄球
footprint	3	8406	n.	足迹	温度	灯笼			ex.footprint	'futprint	印迹
for	3	13	prep.	给	源自	沿着	a gift for you		ex.for	fɒ:	DOS批处理命令|为|因为|至于
foreign	3	689	adj.	外国的	昂贵的	矮小的			ex.foreign	'fɒ:rin	不相关的|外交的|外来的|外省的
foresight	3	14381	n.	远见	列车	岩浆			ex.foresight	'fɒ:sait	先见|深谋远虑|预见|预见的能力
foretell	2	19663	v.	预言	弯腰	卸货			ex.foretell	fɒ:'tel	预告|预示
forfeit	2	12633	n.	没收物	垃圾桶	小提琴			ex.forfeit	'fɒ:fit	丧失|丧失了的|没收|罚金
forget	3	872	v.	忘记	计数	染红			ex.forget	fә'get	忘|忽略
form	3	523	n.	形状	河床	船票			ex.form	fɒ:m	形体|形式|形成|排列|方式|类型|组成|表单|表格
format	3	3730	n.	开本	玻璃	夕阳			ex.format	'fɒ:mæt	DOS外部命令|对磁盘进行格式化|形式|格式|格式化|版式
fortify	2	12751	v.	设要塞于	追踪来源	倒车入库			ex.fortify	'fɒ:tifai	使坚强|加强|增加|筑防御工事
forty	3	3734	num.	四十	九百	第八			ex.forty	'fɒ:ti	四十个
forward	3	815	adj.	向前的	酸甜的	矮小的			ex.forward	'fɒ:wәd	促进…的生长|前推|向前地|在前的|早的|转信|转寄|迅速的|运送|进步的
four	3	247	num.	四	九百	第八			ex.four	fɒ:	四个|四冲程循环
fourteen	3	5498	num.	十四	第六	两亿			ex.fourteen	'fɒ:'ti:n	十四个
franchise	2	4357	n.	公民权	收音机	小提琴			ex.franchise	'fræntʃaiz	免赔额|特权|特许经营权|给以…公民权|给以特权
frantic	2	7445	adj.	狂乱的	生锈的	含盐的			ex.frantic	'fræntik	疯狂的
free	3	473	adj.	自由的	褶皱的	直线的			ex.free	fri:	丰富的|享受政治权力的|使自由|允许的|免费|免费的|自由地|解放|释放
freeway	3	6142	n.	高速公路	跨海大桥	移动硬盘			ex.freeway	'fri:wei	
freshman	3	3699	n.	新手	座垫	船票			ex.freshman		中学一年级学生|大学一年级学生|生手
Friday	3	1621	n.	星期五	洗衣机	马蹄铁			ex.friday	'fraidi	
friend	3	265	n.	朋友	铅笔	插座			ex.friend	frend	友人|支持者|赞助者
from	3	26	prep.	来自	沿着	关于	come from China		ex.from	frɒm	从|根据
front	3	1087	n.	前面	年鉴	座垫			ex.front	frʌnt	前线|对抗|开头|态度|朝向|阵线|面对
fruit	3	1662	n.	水果	窗帘	台阶			ex.fruit	fru:t	果实|果类|种实|结果
fuck	3	5040	v.	与…性交	倒车入库	通风散热			ex.fuck	fʌk	些微|他妈的|性交|杂种|欺骗|混帐|诅咒
full	3	503	n.	全部	草稿	窗帘			ex.full	ful	丰富的|丰满的|充满的|十分|完全地|完全的|完整|完美的|把缝得宽松|整整|漂洗|详尽的
fun	3	1888	n.	乐趣	渔网	车灯			ex.fun	fʌn	供娱乐用的|娱乐|开玩笑|玩笑
fusion	2	7242	n.	熔合物	指南针	截面图			ex.fusion	'fju:ʒәn	熔化|熔合|熔融|结合|聚变
futile	2	9374	adj.	无用的	静止的	遮光的			ex.futile	'fju:tail	不重要的|琐细的
future	3	654	n.	未来	小船	闪电			ex.future	'fju:tʃә	将来|将来的|未来的
gadget	3	9105	n.	小配件	小提琴	收音机			ex.gadget	'gædʒit	小玩意|诡计
game	3	273	n.	比赛	闪电	玻璃			ex.game	geim	关于野味的|勇敢的|博弈|对策|得胜|有胆量的|比分|比赛规则|游戏|玩耍|策略|赌博|跛的|野味
garden	3	1043	n.	花园	鼓槌	窗帘			ex.garden	'gɑ:dn	普通的|果园|栽培花木|花园的|菜园|造园
gate	3	2010	n.	门	岩浆	年鉴			ex.gate	geit	大门|栅|牌楼|装门于|通道|闸
gender	3	1824	n.	性	玻璃	渔网			ex.gender	'dʒendә	产生
genre	2	4496	n.	类型	工资	草原			ex.genre	'ʒɒŋrә	流派
get	3	39	v.	得到	旋转	褪色	get a reply		ex.get	get	使得|到达|取得指令|变得|变成|幼兽|成为|抓住|接通|收获|救球|染上|生殖|获取文件|获得
gift	3	1382	n.	礼物	灯泡	卷轴			ex.gift	gift	天才|赋予|赠予
giggle	2	7352	v.	吃吃地笑	倒车入库	剪断绳索			ex.giggle	'gigl	傻笑|咯咯地笑|咯咯笑
girl	3	363	n.	女孩	皮革	列车			ex.girl	gә:l	女佣|少女
give	3	98	v.	给	擦干	催促	give me a pen		ex.give	giv	产生|付出|供给|发表|弹性|捐赠|授予|支持不住|献出|让出|让步|适应性
given	3	3017	adj.	赠予的	寒冷的	密封的			ex.given	'givәn	沉溺的|的过去分词|约定的
glacier	2	7875	n.	冰川	食堂	台阶			ex.glacier	'gleiʃә	
glad	3	2269	adj.	高兴的	透明的	潮湿的			ex.glad	glæd	喜欢的|情愿的
glamor	2	9073	n.	魅力	灯笼	书架			ex.glamor	'glæmә	迷人的美|迷惑|魔法
gland	2	7991	n.	腺	木椅	插座			ex.gland	glænd	密封垫|密封套|衬片
glass	3	820	n.	玻璃	玫瑰	渔网			ex.glass	glɑ:s	反射|反映|成玻璃状|玻璃杯|装玻璃于|透镜
gloom	3	9432	n.	忧郁	铅笔	车灯			ex.gloom	glu:m	使忧郁|使黑暗|变忧沉|变黑暗|幽暗|暗处
go	3	35	v.	去	收割	折返			ex.go	gou	为被捕者出|以…打赌|出产|剩下|对付|尝试|忍受|打算|放弃|查阅|流传|消失|结束|花费|走|趋于|达到|运转|进行
good	3	110	adj.	好的	耐热	干燥	good advice		ex.good	gud	上等的|优良的|利益|善行|好处|好心的|愉快的|慈善的|有益的|虔诚的
goodbye	3	5578	interj.	再见	真棒	慢着			ex.goodbye	gud'bai	
gorge	2	12154	n.	峡谷	贝壳	餐桌			ex.gorge	gɒ:dʒ	凹槽|咽喉|塞饱|狼吞虎咽|狼吞虎咽地吃
gospel	2	5461	n.	福音	水闸	帆布			ex.gospel	'gɒspәl	信仰|真理
grade	3	1426	n.	等级	草原	木椅			ex.grade	greid	分等|分级|坡度|属于某等级|年级|成绩|斜坡|程度|评分|逐渐变化|阶段
gram	3	9092	n.	克	卷轴	夕阳			ex.gram	græm	绿豆|鹰嘴豆
grandchild	3	4393	n.	孙	食堂	鼓槌			ex.grandchild	'^rændtʃaild	外孙|外孙女|孙女|孙子
grandparent	3	4679	n.	祖父母	指南针	小提琴			ex.grandparent	'grændperәnt	
grass	3	2014	n.	草	列车	索道			ex.grass	græs	牧场|禾本|草原
gravitation	3	26117	n.	引力	车厢	草原			ex.gravitation	.grævi'teiʃәn	沉下|重力
great	3	160	adj.	大的	耐磨	干燥			ex.great	greit	主要的|伟大的|全部|大人物|大师|崇高的|得意地|重大的|非常的|顺利地
green	3	890	n.	绿色	样本	工资			ex.green	gri:n	新鲜的|无经验的|未成熟的|绿色的|绿色颜料|脸色发青的|青春的
grid	2	5479	n.	格子	肩膀	木椅			ex.grid	grid	栅格|网格
grill	2	5395	n.	烤架	食堂	鞋跟			ex.grill	gril	严加盘问|烤|烤肉|烧|给…装栅栏|铁格子
ground	3	522	n.	土地	鼓槌	水闸			ex.ground	graund	使搁浅|土地的|地面|地面上的|场地|基于|战场|打基础|搁浅|放在地上|根据|的过去式和过去分词|磨过的|给…以训练|范围|落地
group	3	163	n.	团体	贝壳	列车			ex.group	gru:p	创建组|团|成群|用户组|组|群|聚合
grow	3	353	v.	生长	遮挡	分装	trees grow slowly		ex.grow	grәu	使长满|发展|变成|种植
guess	3	862	n.	猜测	螺帽	书签			ex.guess	ges	臆测
guest	3	1310	n.	客人	索道	窗框			ex.guest	gest	客体|旅客|来宾
guideline	3	3064	n.	指导路线	冷却装置	售票窗口			ex.guideline	'gaidlain	准则|指标|方针
gut	3	4297	n.	剧情	书签	电源			ex.gut	gʌt	内容|内脏|勇气|取出内脏|毁坏…的内部|海峡|肚子
gym	3	3876	n.	体育馆	小提琴	指南针			ex.gym	dʒim	体操|体育训练|体育课
habitat	3	3221	n.	栖息地	马蹄铁	洗衣机			ex.habitat	'hæbitæt	习生地|产地|居留地|栖所|生境|聚集处|自生地
hack	3	8227	n.	劈	铅笔	螺帽			ex.hack	hæk	出租|出租的|出租车|干咳|晒架|用旧|砍|砍痕|驾驶出租车|鹤嘴锄
hair	3	602	n.	头发	玫瑰	书签			ex.hair	hєә	些微|发|毛|毛发
half	3	547	n.	一半	窗框	讲义			ex.half	hɑ:f	一半地|一半的|不完全|不完全的|几乎|半场|半场的|在某种程度上地|部分地|部分的
halfway	3	4587	adj.	中途的	浑浊的	生锈的			ex.halfway	'hɑ:f'wei	不彻底的|半路地|在中途|在半途|部分的
hand	3	174	n.	手	河床	螺帽			ex.hand	hænd	交给|人手|协助|手艺|手迹|指针|掌握|插手|搀扶|支持|支配|爪
handicraft	2	23494	n.	手工艺	指南针	垃圾桶			ex.handicraft	'hændikræft	手工|手工业|手艺
happy	3	747	adj.	快乐的	矮小的	油腻的			ex.happy	'hæpi	幸福的|恰当的|愉快的
harass	2	7135	v.	使困扰	打瞌睡	做记录			ex.harass	'hærәs	使烦恼|折磨
hard	3	438	adj.	困难的	光滑的	灰白的	a hard question		ex.hard	hɑ:d	努力地|坚固的|坚硬地|坚硬的|接近地|牢固地|猛烈地|猛烈的|硬的|确实的|结实的|艰苦的|艰难的|辛苦地|难的
hat	3	2015	n.	帽子	样本	青苔			ex.hat	hæt	给…戴帽子
have	3	8	v.	拥有	凝结	延误	have a ticket		ex.have	hæv	已经|怀有|拿|有|进行
haven	2	5699	n.	港	夕阳	索道			ex.haven	'heivn	入港|安息所|安置…于港中|庇护|避难所
havoc	2	9540	n.	大破坏	收音机	马蹄铁			ex.havoc	'hævәk	严重破坏|蹂躏
haze	3	8157	n.	薄雾	列车	课表			ex.haze	heiz	使变朦胧|使变糊涂|变朦胧|变糊涂|疑惑|阴霾
he	3	15	pron.	他	谁	两者			ex.he	hi:	男人|男孩|雄性动物
head	3	251	n.	头	皮革	食堂			ex.head	hed	为首|主要的|冲头|前进|在顶端的|头的|头脑|最前的部分|朝向|朝特定方向行进|用头顶|磁头|结穗|脑袋|领袖
health	3	344	n.	健康	毛毯	插座			ex.health	'helθ	健康状态|卫生|蓬勃
hear	3	195	v.	听到	退还	溶解			ex.hear	hiә	倾听|听|听见|听说|审理
heart	3	460	n.	心	贝壳	树叶			ex.heart	hɑ:t	中心|内心|宝贝儿|心情|心脏|感情|精神|鼓励
heartfelt	3	12265	adj.	衷心的	浑浊的	平滑的			ex.heartfelt	'hɑ:tfelt	真心真意的
heavy	3	1005	adj.	重的	耐磨	透明			ex.heavy	'hevi	严肃角色|巨大的|沉重地|沉重的|笨重的|过度的|重物
hectare	3	5902	n.	公顷	电源	沙漏			ex.hectare	'hektɑ:	
hectic	2	12146	adj.	脸上发红	半透明的	不均匀的			ex.hectic	'hektik	发热的|潮热病人|潮热的|肺病的|脸红
hello	3	2238	interj.	喂	唉	嘘			ex.hello	hә'lәu	嘿
help	3	167	n.	帮忙	讲义	船票			ex.help	help	DOS外部命令|帮助|帮助程序|帮助者|招待|接济|救命|有用|有益的东西|款待|治疗|补救办法
her	3	42	det.	她的	所有	一些			ex.her	hә:	她
here	3	96	adv.	在这里	偶然地	快速地			ex.here	hiә	此时|这里
hereby	3	18812	adv.	因此	悄然	暂时			ex.hereby	hiә'bai	据此
heroin	2	5859	n.	海洛因	收音机	截面图			ex.heroin	'herәuin	二乙酰吗啡|二醋吗啡|吗啡
hers	3	3849	pron.	她的	两者	我的			ex.hers	hә:z	
herself	3	792	pron.	她自己	有些人	所有人			ex.herself	hә:'self	她亲自
hi	3	2072	interj.	喂	嘿	哦			ex.hi	hai	
hibernate	2	21924	v.	过冬	打印	溶解			ex.hibernate	'haibәneit	冬眠|避寒
high	3	141	adj.	高的	耐磨	透明	a high price		ex.high	hai	主要的|傲慢的|奢侈地|昂贵的|高原的|高处|高尚的|高度|高度地|高级的|高音的
high-tech	3		n.	高科技	温度计	小提琴			ex.high-tech		
hijack	3	12339	v.	抢劫	点燃	折返			ex.hijack	'haidʒæk	劫持|挡路抢劫|敲诈|绑架
hill	3	1800	n.	小山	夕阳	沙漏			ex.hill	hil	丘陵|作成土堆|堆成小丘|小土堆
him	3	68	pron.	他	谁	各位			ex.him	him	
himself	3	367	pron.	他自己	有些人	每一样			ex.himself	him'self	他亲自
his	3	25	det.	他的	每个	所有			ex.his	hiz	组氨酸
hive	2	11401	n.	蜂房	鞋跟	车票			ex.hive	haiv	使进蜂房|储备|储藏蜜于蜂房|如蜂般群居|蜂巢|蜜蜂群|进入蜂房|闹区
hobby	3	6554	n.	嗜好	玫瑰	草原			ex.hobby	'hɒbi	爱好|癖好
hockey	2	4349	n.	冰球	灯笼	闪电			ex.hockey	'hɒki	曲棍球
hold	3	213	n.	把握	课表	青苔			ex.hold	hәuld	保存|保留|占据|把持力|拥有|拿住|持有|持续|掌握|控制|握住|支持|有效|柄|监禁
holiday	3	1963	n.	假日	样本	台灯			ex.holiday	'hɒlәdi	假期|度假|节日
home	3	224	n.	家	浓雾	电源			ex.home	hәum	国内的|在家|在本国|家庭的|打中目标地|打中目标的|故乡|返回始位|避难所
homeland	3	4149	n.	本国	车厢	食堂			ex.homeland	'hәumlænd	故国
homework	3	4778	n.	家庭作业	移动硬盘	售票窗口			ex.homework	'hәumwә:k	家里做的工作
homosexual	3	6791	adj.	同性恋的	可溶解的	折叠式的			ex.homosexual	.hɒmәu'sekjuәl	同性恋者
hope	3	482	n.	希望	渔网	闪电			ex.hope	hәup	信心|信赖|期待|期望
horse	3	1279	n.	马	车票	灯泡			ex.horse	hɒ:s	使骑马|取笑|系马于|脚架|骑兵|骑马
hospitable	3	14491	adj.	好客的	直线的	灰白的			ex.hospitable	'hɒspitәbl	招待周到的
hospital	3	647	n.	医院	鞋带	绿茶			ex.hospital	'hɒspitәl	
hot	3	721	adj.	热的	透明	干燥			ex.hot	hɒt	激动的|热|热心的|热情的|猛烈的|紧迫地|紧迫的|辣的
hotdog	3	26201	v.	卖弄	校准	抛掷			ex.hotdog		
hotel	3	1002	n.	旅馆	工资	餐桌			ex.hotel	hәu'tel	客栈
hour	3	272	n.	小时	水闸	问号			ex.hour	auә	时间|点钟|课时|钟头
house	3	257	n.	房子	鼓槌	食堂			ex.house	haus	住|住宅|家庭|家族|收藏|机构|给…房子住|议院|躲藏
housework	3	15787	n.	家事	车灯	问号			ex.housework	'hauswә:k	家务
how	3	76	adv.	如何	独自	斜着			ex.how	hau	多么|多少|怎样|方式
humane	2	8511	adj.	有人情的	半透明的	带磁性的			ex.humane	hju:'mein	人道的|仁慈的
humiliate	2	9338	v.	使丢脸	打瞌睡	做记录			ex.humiliate	hju:'milieit	使蒙羞|屈辱
hundred	3	621	n.	百	帆布	餐桌			ex.hundred	'hʌndrәd	一百的|百个|百个东西|许多的
hurdle	2	6611	n.	障碍	灯泡	毛毯			ex.hurdle	'hә:dl	临时活动篱笆|克服|用篱笆围|越过|跳栏
hurry	3	3609	n.	匆忙	贝壳	沙漏			ex.hurry	'hʌri	催促|急促|急忙|急派|赶快
husband	3	637	n.	丈夫	温度	车厢			ex.husband	'hʌzbәnd	使成丈夫|持有|管理人|节俭|节俭的人
hybrid	2	6840	n.	混血儿	马蹄铁	收音机			ex.hybrid	'haibrid	NW的主机实用程序|双重用户建立程序|杂种|杂种的|混合物|混合的|混合语的
hygiene	2	10817	n.	卫生保健	售票窗口	跨海大桥			ex.hygiene	'haidʒi:n	保健法|卫生|卫生学
hyphen	3	27394	n.	连字符	指南针	截面图			ex.hyphen	'haifәn	用连字符连接
hypocrisy	2	9213	n.	伪善	问号	电源			ex.hypocrisy	hi'pɒkrәsi	虚伪
I	3	11	pron.	我	谁	你们			ex.i	ai	中断|指令|指示符|电流
ice	3	1230	n.	冰	课表	草原			ex.ice	ais	使结冰|冰淇淋|冰镇|冷若冰霜|矜持|糖衣|结冰|覆以糖衣|贿赂
iceberg	2	9987	n.	冰山	岩浆	车灯			ex.iceberg	'aisbә:g	冷冰冰的人
icon	2	4354	n.	画像	毛毯	青苔			ex.icon	'aikɒn	偶像|像标|图标|肖像
idea	3	311	n.	主意	小船	餐桌			ex.idea	ai'diә	办法|思想|意见|概念|理想|观念
idol	2	9381	n.	偶像	石灰	肩膀			ex.idol	'aidәl	宠儿|崇拜物|幻象|谬论
if	3	40	conj.	如果	直到	只要			ex.if	if	DOS批处理命令|假设|即使|无论何时|是否|条件
ill	3	2945	n.	疾病	皮革	月票			ex.ill	il	不吉利的|不幸地|不良的|不顺利的|几乎不|坏事|敌意的|有害地|灾难|生病的|罪恶|邪恶的
illicit	2	8764	adj.	不法的	加厚的	酸甜的			ex.illicit	i'lisit	不正当的|禁止的|被禁止的|违法的|违禁的
imminent	2	6712	adj.	即将来临的	带磁性的	可溶解的			ex.imminent	'iminәnt	逼近的
important	3	266	adj.	重要的	寒冷的	光滑的			ex.important	im'pɒ:tәnt	大量的|显要的|有地位的|自负的|要点
impromptu	2	13281	n.	即席演出	售票窗口	跨海大桥			ex.impromptu	im'prɒmptju:	即兴曲|即席|即席的
in	3	6	prep.	在…里	绕过	靠近	in the bag		ex.in	in	交情|从事于|在…之内|在…期间|在屋里|在朝的|在里面|在里面的|处于…之中|执政者|按照|朝里|穿着|进入
inborn	2	23783	adj.	天生的	沉重的	刺耳的			ex.inborn	'inbɔ:n	先天的
incumbent	2	7904	adj.	现任的	热闹的	积雪的			ex.incumbent	in'kʌmbәnt	依靠的|在职者|负有义务的|领圣俸者
indebted	2	14179	adj.	负债的	透明的	浑浊的			ex.indebted	in'detid	受惠的|法律上有义务偿还的
indict	2	6483	v.	起诉	折返	颤动			ex.indict	in'dait	对…起诉|指控|控告|揭发
indigenous	2	3679	adj.	本土的	褶皱的	直线的			ex.indigenous	in'didʒinәs	原产的|固有的|国产的
influenza	3	12570	n.	流行性感冒	冷却装置	跨海大桥			ex.influenza	.influ'enzә	流感
infringe	2	14867	v.	破坏	眨眼	旋转			ex.infringe	in'frindʒ	侵犯|违反
inmate	2	4097	n.	同住者	收音机	小提琴			ex.inmate	'inmeit	内在的|内部的|接近中心的|被收容者
innovate	3	18968	v.	改革	缩短	传染			ex.innovate	'inәuveit	创新
instead	3	994	adv.	作为替代	直截了当	仓促地			ex.instead	in'sted	反而
intangible	3	13879	adj.	难以明了的	不均匀的	带磁性的			ex.intangible	in'tændʒәbl	无形的
interrogate	2	10405	v.	质问	校准	绕行			ex.interrogate	in'terәgeit	审问|讯问
into	3	65	prep.	进入	源自	绕过	go into the room		ex.into	'intu:	成为…状况|朝|深入…之中|进入…之内
intrude	3	10162	v.	闯入	凝结	敲门			ex.intrude	in'tru:d	侵入|强加于
irrational	3	8231	n.	无理数	温度计	截面图			ex.irrational	i'ræʃәnәl	不合理的|无理性的
irrigate	3	16313	v.	灌溉	种植	扭动			ex.irrigate	'irigeit	使清新|冲洗伤口
isle	2	19025	n.	小岛	皮革	索道			ex.isle	ail	住在岛屿上|使成为岛状|群岛
its	3	78	det.	它的	所有	一些			ex.its	its	
itself	3	556	pron.	它本身	其他人	有些人			ex.itself	it'self	它自己
January	3	984	n.	一月	灯泡	皮革			ex.january	'dʒænjuәri	
jargon	2	12425	n.	专门术语	跨海大桥	冷却装置			ex.jargon	'dʒɑ:gәn	土语|梦话|行话
jeep	3	9569	n.	吉普车	指南针	调色板			ex.jeep	dʒi:p	乘吉普车|用吉普车运
jetlag	3		n.	时差综合症	跨海大桥	移动硬盘			ex.jetlag		
job	3	243	n.	工作	温度	帆布			ex.job	dʒɒb	事情|代客买卖|作业|假公济私|做股票经纪|做零工|打杂|批发|承包|欺骗|职业|零活
jockey	2	9512	n.	赛马骑师	售票窗口	冷却装置			ex.jockey	'dʒɒki	当赛马的骑师|操作工|瞒|移动|驾驶|驾驶员|骗
join	3	505	v.	参加	缝补	拆开			ex.join	dʒɒin	加入|接合点|汇合指令|结合|连接
journalism	3	4524	n.	新闻业	马蹄铁	小提琴			ex.journalism	'dʒә:nәlizm	报刊|报章杂志|新闻出版
judicial	2	3930	adj.	法庭的	平滑的	发亮的			ex.judicial	dʒu:'diʃәl	公正的|司法的|审判上的|法官的
judiciary	2	9959	adj.	司法的	加厚的	斜向的			ex.judiciary	dʒu:'diʃiәri	司法系统|司法部|法官|法官的|法院的
juice	3	2310	n.	汁	硬币	车灯			ex.juice	dʒu:s	体液|加汁|挤出汁来|活力
July	3	847	n.	七月	书架	问号			ex.july	dʒu:'lai	
jump	3	1346	n.	跳跃	车厢	石灰			ex.jump	dʒʌmp	使跳跃|惊跳|暴涨|突升|跃过|跳|跳动|跳转|转移
June	3	691	n.	六月	船票	肩膀			ex.june	dʒu:n	
jurisdiction	2	4651	n.	司法权	垃圾桶	马蹄铁			ex.jurisdiction	.dʒuәris'dikʃәn	审判权|法律管辖权|管辖权
just	3	66	adv.	刚刚	迟早	斜着	just arrived		ex.just	dʒʌst	仅仅|合理的|应得的|正好|正直的|正确的
juvenile	2	5261	n.	少年	草稿	讲义			ex.juvenile	'dʒu:vinail	不成熟的|少年的|少年读物|适于少年的
keep	3	156	v.	保留	抛掷	催促	keep the receipt		ex.keep	ki:p	保存|保持|履行|拘留|整理|生计|看守|经营|继续不断|维持|记帐|遵守
key	3	1093	n.	钥匙	问号	肩膀			ex.key	ki:	使用钥匙|关键|基调|密钥|提供线索|暗礁|答案|线索|要害|解答|调音|锁上|键
kind	3	250	n.	种类	温度	讲义			ex.kind	kaind	亲切的|仁慈的|和蔼的|性质|方式
kindergarten	3	6121	n.	幼稚园	调色板	指南针			ex.kindergarten	'kindә.gɑ:tn	
kitchen	3	1051	n.	厨房	台阶	车灯			ex.kitchen	'kitʃin	全套炊具
knife	3	2240	n.	小刀	闪电	样本			ex.knife	naif	伤害|切|切割|劈开|匕首|戳|穿过
knock	3	2087	n.	敲	车厢	闪电			ex.knock	nɒk	互撞|攻击|敲击|敲打|敲门
know	3	47	v.	知道	擦亮	缩短			ex.know	nәu	了解|确信|认识
knowhow	3	38911	n.	情报	硬币	温度			ex.knowhow		专门技术|实际的能力|技巧|诀窍
lad	2	9364	n.	青年	沙漏	帆布			ex.lad	læd	家伙|少年|情人
lake	3	1950	n.	湖	玫瑰	闪电			ex.lake	leik	池|色淀|血球溶解
land	3	566	n.	陆地	木椅	绿茶			ex.land	lænd	使上岸|使到达|使登陆|到达|国土|土地|地产|地界|地面|焊盘|登岸|登陆|连接盘
landmark	2	4715	n.	陆标	温度	车灯			ex.landmark	'lændmɑ:k	划时代的事|地界标|界标
language	3	722	n.	语言	月票	毛毯			ex.language	'læŋgwidʒ	措辞|文字
laptop	3	5866	n.	笔记本电脑	售票窗口	冷却装置			ex.laptop		膝上型的
large	3	220	adj.	大的	透明	耐磨			ex.large	lɑ:dʒ	大大地|大量的|夸大地|宽大的|广博的
lash	2	8455	n.	鞭子	卷轴	玻璃			ex.lash	læʃ	冲击|冲洗|扎捆|摆动|煽动|睫毛|讽刺|责骂|鞭打
lass	3	19382	n.	少女	书架	插座			ex.lass	læs	情妇|爱人
last	3	130	adj.	最后的	脆弱的	加厚的			ex.last	lɑ:st	使维持|后来|够…用|持续|支持|最后|最近的|末尾|末尾的|维持|鞋楦头
late	3	437	adj.	迟的	耐热	透明			ex.late	leit	已故的|很晚|很迟|晚|晚的
laugh	3	861	n.	笑	鞋带	毛毯			ex.laugh	lɑ:f	以笑表示|大笑|笑声
lavish	2	9031	adj.	大方的	加厚的	浑浊的			ex.lavish	'læviʃ	丰富的|慷慨给予|浪费|浪费的|滥用
league	3	1951	n.	同盟	贝壳	螺帽			ex.league	li:g	加盟|盟约|组联盟|联盟
learn	3	304	v.	学习	搭建	分装			ex.learn	lә:n	得知|认识到
leave	3	150	v.	离开	订阅	颤动	leave the station		ex.leave	li:v	丢弃|休假|出发|剩下|告别|委托|生叶|许可|请假|遗忘
left	3	771	adj.	左边的	狭窄的	热闹的			ex.left	left	在左面|左|左侧的|左倾的|左派|左派的|左面|的过去式和过去分词
leg	3	856	n.	腿	食堂	窗帘			ex.leg	leg	假腿|走|跑|路程
legislate	3	12493	v.	制定法律	通风散热	涂抹颜料			ex.legislate	'ledʒisleit	用立法规定
lend	3	3548	v.	借	跳跃	点燃			ex.lend	lend	出租|增添|提供|贷款|贷款给
lenient	2	16056	adj.	宽大的	褶皱的	生锈的			ex.lenient	'li:njәnt	仁慈的|慈悲为怀的|温和的
lesbian	2	6338	adj.	女同性恋的	不均匀的	折叠式的			ex.lesbian	'lezbiәn	女同性恋者
lesson	3	1325	n.	课	样本	石灰			ex.lesson	'lesn	教训|课业
let	3	159	v.	让	遮挡	卸货			ex.let	let	假设|出租|出租屋|妨碍|排放|被承包|障碍
letter	3	628	n.	信	岩浆	玻璃			ex.letter	'letә	写印刷体字|写字母于|出租人|在…上刻字母|字母|字面意义|学问|用字母标明|证书|铅字
levy	2	13303	n.	税款	窗帘	问号			ex.levy	'levi	召集|强求|征收|征税|所征的人数|课税
library	3	2129	n.	图书馆	收音机	温度计			ex.library	'laibrәri	库|藏书
lie	3	751	n.	谎言	闪电	工资			ex.lie	lai	位于|位置|假象|停泊|存在|展现|说谎|谎骗|躺着
life	3	114	n.	生活	电源	座垫			ex.life	laif	一生|世事|人生|寿命|无期徒刑|灵魂|生命|生命力|生存|生物
light	3	464	n.	光	座垫	夕阳			ex.light	lait	偶然碰到|光亮|光源|发光体|变亮|容易的|少量的|日光|明亮的|杰出人物|淡色的|火花|灯|点燃|点着|照亮|眼光|突降|轻地|轻微的|轻快的|轻浮的|轻的
like	3	74	v.	喜欢	种植	点燃	like the film		ex.like	laik	可能|同样的|同样的人|如同|希望|想|愿意|爱好|相似的|象
limelight	2	13746	n.	石灰光	指南针	调色板			ex.limelight	'laimlait	以石灰光灯照射的舞台|使受到注目|使显露头角|石灰光灯
listen	3	609	v.	听	撕破	盘起			ex.listen	'lisn	倾听|听从
little	3	256	det.	很少的	这几种	每个	little time left		ex.little	'litl	一会儿|一点点|完全不|小的|少许|幼小的|很少|琐碎的|短时间|短暂的|矮小的|稍微
live	3	210	v.	居住	旋转	借阅	live near the station		ex.live	liv.laiv	实况地|实况转播的|度过|活|活的|生动的|生存|精力充沛的|经历|过着
livelihood	3	9184	n.	生计	船票	水闸			ex.livelihood	'laivlihud	生活|营生
logo	3	5920	n.	连合活字	售票窗口	冷却装置			ex.logo	'lәugәu	商标|徽标
long	3	254	adj.	长的	耐磨	透明			ex.long	lɒŋ	做多头的|冗长的|始终|极想|渴望|热望|长|长久|长久的|长信号|长整型|长时间
look	3	85	v.	看	减速	种植	look at the map		ex.look	luk	一看|以眼色显示|打量|显得|朝着|期待|样子|注意|看上去与…一样|神色|面容
loom	2	5292	n.	织布机	温度计	垃圾桶			ex.loom	lu:m	可怕地出现|朦胧地出现|若隐若现的景象|隐约可见
loophole	3	9628	n.	枪眼	螺帽	台灯			ex.loophole	'lu:phәul	小窗|换气孔
loot	2	10753	n.	赃物	水闸	车票			ex.loot	lu:t	抢夺|洗劫
lot	3	238	n.	运气	水闸	铅笔			ex.lot	lɒt	一堆|份额|划分|抓阄|抽签|签|许多
lotion	2	10544	n.	洗液	水闸	灯泡			ex.lotion	'lәuʃәn	洗剂
lottery	2	6027	n.	奖券	讲义	插座			ex.lottery	'lɒtәri	彩票|抽彩给奖法|运气
love	3	390	n.	爱	硬币	螺帽			ex.love	lʌv	性爱|恋爱|爱好|爱情|爱慕
low	3	360	n.	低点	窗框	浓雾			ex.low	lәu	低|低下地|低价|低的|低等的|卑贱的|浅的|消沉的|牛叫|牛叫声|谦卑地
lucrative	2	6660	adj.	有利益的	带磁性的	可溶解的			ex.lucrative	'lu:krәtiv	合算的|获利的
lunch	3	1586	n.	午餐	鞋带	硬币			ex.lunch	lʌntʃ	
lure	2	5288	n.	饵	闪电	课表			ex.lure	luә	引诱|诱惑
lyric	2	15249	n.	抒情诗	收音机	垃圾桶			ex.lyric	'lirik	抒情的|歌词
machine	3	1022	n.	机器	玻璃	月票			ex.machine	mә'ʃi:n	以机器制造|机构|机械般工作的人|机械装置|自动售货机
mail	3	2508	n.	邮件	鞋跟	车票			ex.mail	meil	盔甲|给…穿盔甲|邮寄|邮政|邮递
mainstream	3	3528	n.	主流	玫瑰	石灰			ex.mainstream	'meinstri:m	
make	3	45	v.	制作	订阅	搭建	make a card		ex.make	meik	产生|使得|创造|到达|制造|前进|增大|安排|布置|开始|引起|性情|整理|构成|构造|被制造|被处理|进行|造成
malignant	2	12287	adj.	有恶意的	不均匀的	可溶解的			ex.malignant	mә'lignәnt	恶性的|有害的
mandate	2	3724	n.	命令	温度	贝壳			ex.mandate	'mændeit	委任统治|指令|要求
maneuver	2	7199	n.	演习	肩膀	书架			ex.maneuver	mә'nu:vә	用计|策略|调遣
many	3	99	det.	许多	某个	任何			ex.many	'meni	多数|多数人|许多的
map	3	1542	n.	地图	窗框	岩浆			ex.map	mæp	制造自动化协议|天体图|实用程序|映像|映射|绘制…地图|计划
mar	2	8573	v.	损毁	折返	擦亮			ex.mar	mɑ:	三月|损伤|糟蹋
march	3	3483	v.	齐步走	打瞌睡	做记录	march in step		ex.march	mɑ:tʃ	三月|交界|使行军|使行进|前进|步伐|行军|边界|进军|进行|进行曲|长途跋涉
March	3	3483	n.	三月	窗帘	渔网			ex.march.month	mɑ:tʃ	交界|使行军|使行进|前进|步伐|行军|边界|进军|进行|进行曲|长途跋涉
market	3	402	n.	市场	台阶	车厢			ex.market	'mɑ:kit	交易|使上市|在市场上买卖|在市场上交易|市面|推销地区|行情|销售|销路|集市
massage	3	7050	n.	按摩	鼓槌	小船			ex.massage	'mæsɑ:ʒ	揉
match	3	1972	n.	比赛	小船	草原			ex.match	mætʃ	与…竞争|使比赛|使相配|对手|比较|火柴|相配|结婚
maternal	2	7048	adj.	母亲的	脆弱的	积雪的			ex.maternal	mә'tә:nl	属母的|母性的|母方的|母的|母系的
math	3	2983	n.	数学	列车	绿茶			ex.math	mæθ	
matter	3	528	n.	事件	餐桌	问号			ex.matter	'mætә	原因|实体|有关系|物质|素材|重要
may	3	119	aux.	可能	正在	应当	it may rain		ex.may	mei	五月|可以|愿意|愿能
May	3	119	n.	五月	肩膀	水闸			ex.may.month	mei	可以|愿意|愿能
maybe	3	383	adv.	也许	迟早	非常			ex.maybe	'meibi:	可能性|大概
me	3	61	pron.	我	谁	它们			ex.me	mi:	
meal	3	1710	n.	一餐	沙漏	书架			ex.meal	mi:l	粗粉|膳食|进餐
mean	3	154	v.	意思是	打瞌睡	做记录	what does it mean		ex.mean	mi:n	中庸|中间|中间的|低劣的|卑贱的|吝啬的|平均数|平均的|惭愧的|想要|意欲|意谓|普通的|有意义|用意|简陋的|预定
meat	3	1788	n.	肉	样本	小船			ex.meat	mi:t	肉类|食物|餐
mechanize	3	25544	v.	使机械化	倒车入库	涂抹颜料			ex.mechanize	'mekәnaiz	令其机械化|机动化|机械化之|用机械装置
Medicare	3	28290	n.	医疗照顾方案	售票窗口	移动硬盘			ex.medicare	'medi,keә	公办的医疗保险制|医疗照顾项目
medication	2	3149	n.	药物治疗	售票窗口	冷却装置			ex.medication	.medi'keiʃәn	医药|投药法|药物处理|药疗法
medicine	3	1473	n.	药	渔网	灯笼			ex.medicine	'medisin	内科|医学|给…用药
meet	3	288	n.	会	铅笔	灯泡			ex.meet	mi:t	合适的|对付|引见|接触|满足|相遇|认识|适宜的|遇见|集会
meeting	3	772	n.	会议	温度	硬币			ex.meeting	'mi:tiŋ	会谈|会面|集会
member	3	285	n.	成员	木椅	车灯			ex.member	'membә	会员|肢|肢体
memorandum	3	10968	n.	备忘录	收音机	指南针			ex.memorandum	.memә'rændәm	交易备忘录|便函|便笺|外交备忘录
mend	3	10849	n.	改进	岩浆	餐桌			ex.mend	mend	修改|修理|修补|加快|好转|改善
mention	3	971	n.	提到	水闸	螺帽			ex.mention	'menʃәn	提及|言及|陈述
mentor	2	4561	n.	指导者	马蹄铁	小提琴			ex.mentor	'mentɔ:	良师益友
menu	3	3086	n.	菜单	沙漏	鼓槌			ex.menu	'menju:	选择单
metabolism	2	9561	n.	新陈代谢	移动硬盘	跨海大桥			ex.metabolism	mi'tæbәlizm	代谢|变态
metaphor	2	3927	n.	隐喻	青苔	座垫			ex.metaphor	'metәfә	
meter	3	3024	n.	米	问号	硬币			ex.meter	'mi:tә	以仪表计量|仪表|公尺|计量器
meticulous	2	11107	adj.	一丝不苟的	半透明的	可溶解的			ex.meticulous	mә'tikjulәs	精确的|过细的
metro	3	7110	n.	地铁	河床	车票			ex.metro	'metrәu	
middle	3	988	n.	中央	样本	夕阳			ex.middle	'midl	中央的|中庸的|中间|中间的|腰部
middle-class	3		adj.	中层社会的	可溶解的	折叠式的			ex.middle-class	'midl'klɑ:s; -'klæs	中产阶级的
midwife	2	11764	n.	助产士	垃圾桶	温度计			ex.midwife	'midwaif	接生婆
milestone	2	9040	n.	里程碑	指南针	收音机			ex.milestone	'mailstәun	里程标|里程石
militia	2	4998	n.	义勇军	温度计	调色板			ex.militia	mi'liʃә	国民军|民兵组织
milk	3	2033	n.	奶	硬币	沙漏			ex.milk	milk	乳状物|产乳|挤乳|榨取
millimeter	3	12635	n.	毫米	车厢	年鉴			ex.millimeter	'milimi:tә	
million	3	222	n.	百万	月票	沙漏			ex.million	'miljәn	无数
mind	3	469	n.	思想	鞋跟	灯笼			ex.mind	maind	专心于|主意|介意|心意|心理|情绪|愿望|智力|注意|照看|理智|留心|留意|记忆
mindset	2	42826	n.	心态	车票	贝壳			ex.mindset		习惯|倾向|精神状态
mine	3	2236	n.	矿	肩膀	青苔			ex.mine	main	在…布雷|地雷|埋设地雷|开矿|开采|我的|挖掘|矿藏|破坏
minute	3	308	n.	分钟	螺帽	窗帘	wait a minute		ex.minute	'minit. mai'nju:t	分|备忘录|微小的|摘录|测定时间|片刻|笔记|记录|详细的
miss	3	833	n.	失误	车灯	鞋跟			ex.miss	mis	击不中|失败|小姐|思念|未听到|未得到|未觉察|未达到|逃脱|遗漏|避免|错过
mistake	3	1430	n.	错误	皮革	车票			ex.mistake	mis'teik	弄错|犯错|误会|误解|误认
modern	3	1046	n.	现代人	指南针	垃圾桶			ex.modern	'mɒdәn	时髦的|有思想的人|现代的
mold	3	6087	n.	模子	鞋带	硬币			ex.mold	mәuld	发霉|塑造|形成|模型|霉
mom	3	1609	n.	妈妈	插座	夕阳			ex.mom	mʌm	
moment	3	369	n.	片刻	插座	车灯			ex.moment	'mәumәnt	力矩|因素|时机|瞬间|矩|重要|阶段
monarchy	2	9558	n.	君主政体	冷却装置	售票窗口			ex.monarchy	'mɒnәki	君主制度|君主国|君主政治
Monday	3	1679	n.	星期一	垃圾桶	调色板			ex.monday	'mʌndi	
money	3	232	n.	金钱	皮革	食堂			ex.money	'mʌni	一笔款|财产|财富|货币|金额
monotony	2	19859	n.	单调	问号	卷轴			ex.monotony	mә'nɒtәni	缺乏变化
month	3	236	n.	月	草稿	窗帘			ex.month	mʌnθ	
moon	3	2450	n.	月亮	食堂	鼓槌			ex.moon	mu:n	月光|月球|虚度|闲荡
morale	2	7507	n.	士气	车厢	树叶			ex.morale	mɒ'rɑ:l	道德
more	3	81	adj.	更多的	灰白的	矮小的	more seats		ex.more	mɒ:	DOS外部命令|多|多的|并显示|按任意键继续|显示满屏后自动暂停|更多|更大的|程度较大的|进一步
morning	3	357	n.	早晨	毛毯	问号			ex.morning	'mɒ:niŋ	初期|早上
most	3	144	det.	大部分	这几种	任何	most students		ex.most	mәust	几乎全部的|大多数的|最|最多|最多的|最大|极其
mother	3	229	n.	母亲	岩浆	肩膀			ex.mother	'mʌðә	产生|修女院长|收养|照看
mountain	3	1240	n.	山	鼓槌	书签			ex.mountain	'mauntin	大堆|山脉
mouth	3	1060	n.	嘴	电源	餐桌			ex.mouth	mauθ	做作地说|做鬼脸|口|口状物|口腔|装腔作势说话|说出
move	3	207	n.	移动	铅笔	石灰			ex.move	mu:v	DOS外部命令|交往|传送|开动|感动|搬|搬家|摇动|步骤|离开|移动文件|脱手|迁居|迁移|运行|进展
mow	2	9661	n.	草堆	绿茶	年鉴			ex.mow	mau. mәu	做怪脸|割草|怪脸|皱眉
much	3	146	det.	很多	某个	所有	much water		ex.much	mʌtʃ	几乎|多|大量|很多的|甚|许多|重要的|重要的事
mule	3	6605	n.	骡	鞋带	小船			ex.mule	mju:l	倔强之人
multilateral	2	9356	adj.	多边的	油腻的	加厚的			ex.multilateral	.mʌlti'lætәrәl	多国的|涉及多方的
music	3	392	n.	音乐	沙漏	鞋带			ex.music	'mju:zik	乐曲
must	3	223	aux.	必须	曾经	正在			ex.must	mʌst	未发酵葡萄汁|绝对必要的事物
my	3	44	det.	我的	一些	那个			ex.my	mai	迈尔
myself	3	662	pron.	我自己	所有人	有些人			ex.myself	mai'self	我亲自|我独自
name	3	298	n.	名字	鞋跟	皮革			ex.name	neim	任命|列举|名义|名称|名誉|命名|姓名|姓名的|据以取名的|提名|文件名|称呼
narrate	3	10439	v.	说故事	做记录	打瞌睡			ex.narrate	nә'reit	叙述|说明
nationwide	3	4929	adj.	全国性的	半透明的	折叠式的			ex.nationwide	'neiʃәnwaid	全国的|全国范围的
navigate	2	6416	v.	航行	计数	旋转			ex.navigate	'nævigeit	使通过|操纵|航行于|驾驶
near	3	706	adj.	近的	耐热	透明			ex.near	niә	亲近|接近|走近|近亲的|近似于|近似的|靠近
necessary	3	982	adj.	必要的	脆弱的	含盐的			ex.necessary	'nesisәri	必然的|必需的
need	3	132	v.	需要	褪色	溶解			ex.need	ni:d	必需|必须|有必要|缺乏|贫困
negate	3	12350	v.	否定	退还	催促			ex.negate	ni'geit	取消|否认|非
negligent	2	14020	adj.	疏忽的	平滑的	微凉的			ex.negligent	'neglidʒәnt	不在意的|粗心的
neither	3	1790	adv.	皆不	逐步	初次			ex.neither	'naiðә	两个都不|两者都不|既不|既非|都不的
never	3	138	adv.	从不	斜着	暂时			ex.never	'nevә	不曾|从来没有|决不|永不
new	3	88	adj.	新的	透明	耐热			ex.new	nju:	不熟悉的|新发现的|最近的|重新开始的|陌生的
news	3	574	n.	新闻	书签	玻璃			ex.news	nju:z	报导|新闻报导|消息
newspaper	3	1064	n.	报纸	河床	铅笔			ex.newspaper	'nju:z.peipә	
next	3	217	n.	下一个	截面图	垃圾桶			ex.next	'nekst	下一个的|下次|其次的|次于|然后|贴近的|近邻干扰
nice	3	897	adj.	美好的	生锈的	热闹的			ex.nice	nais	做得好的|和蔼的|挑剔的|正派的|精密的|细微的|谨慎的
night	3	209	n.	夜	灯泡	问号			ex.night	nait	夜晚|夜晚的工作|晚上|黑夜|黑暗
nil	2	6632	n.	无	课表	窗帘			ex.nil	nil	全无|无有|零
nine	3	1154	num.	九	十三	第八			ex.nine	nain	九个
ninety	3	8279	num.	九十	第六	两百			ex.ninety	'nainti	九十个
ninth	3	5059	num.	第九	两百	六万			ex.ninth	nainθ	九分之一
no	3	93	det.	没有	某个	一些	no seats		ex.no	nәu	不|不是|否决票|拒绝|绝非
nobody	3	1151	n.	小人物	洗衣机	马蹄铁			ex.nobody	'nәubɒdi	无人|无名小卒|没有人
noise	3	2012	n.	噪音	毛毯	夕阳			ex.noise	nɒiz	响声|喧闹|噪声|杂音|谣传
none	3	1086	adv.	一点也不	直截了当	仓促地			ex.none	nʌn	并无一个|无一物|毫不|没有人|没有的
noodle	3	7939	n.	面条	沙漏	食堂			ex.noodle	'nu:dl	笨蛋
noon	3	3820	n.	正午	索道	车灯			ex.noon	nu:n	中午|全盛期
nor	3	1062	conj.	也不	何况	假如			ex.nor	nɒ:	也没有|或非
north	3	578	n.	北方	课表	灯笼			ex.north	nɒ:θ	北|北方的|北的|向北方|在北方
nose	3	1735	n.	鼻子	列车	月票			ex.nose	nәuz	告密|嗅|嗅到|嗅觉|探出|探听|用鼻子触|突出部分|闻
not	3	28	adv.	不	早先	近来			ex.not	nɒt	未|非
note	3	703	n.	笔记	样本	渔网			ex.note	nәut	便笺|显要|注意|注解|注重|照会|票据|符号|记录
noteworthy	2	9460	adj.	值得注目的	可溶解的	折叠式的			ex.noteworthy	'nәutwә:ði	显著的
nothing	3	315	n.	无	肩膀	样本			ex.nothing	'nʌθiŋ	不关紧要之事|什么也没有|决不|毫不|零
November	3	1059	n.	十一月	温度计	小提琴			ex.november	nәu'vembә	
now	3	72	adv.	现在	宁愿	远远			ex.now	nau	刚才|现在的|由于|目前
nude	3	7575	adj.	裸的	耐磨	干燥			ex.nude	nju:d	无装饰的|肉色的|裸体|裸体画
numb	2	9317	adj.	麻木的	加厚的	潮湿的			ex.numb	nʌm	使失去知觉|使昏迷|使麻木|失去知觉的
number	3	204	n.	数	电源	硬币			ex.number	'nʌmbә	共计|号码|报数|数字|数目|计算
nurse	3	1875	n.	护士	书架	浓雾			ex.nurse	nә:s	保姆|喂奶|培养|奶妈|照顾|看护|看护病人
o'clock	3	4064	adv.	点钟	分别	向前	five o'clock		ex.o'clock	ә'klɔk	钟头
observatory	2	7738	n.	天文台	小提琴	截面图			ex.observatory	әb'zә:vәtәri	了望台|气象台
obsess	2	15161	v.	迷住	奔跑	卸货			ex.obsess	әb'ses	使困扰
obstruct	2	10703	v.	阻隔	打印	盘起			ex.obstruct	әb'strʌkt	妨碍|设障碍|遮没|阻塞
October	3	940	n.	十月	螺帽	电源			ex.october	ɒk'tәubә	
odds	3	3239	n.	可能性	截面图	洗衣机			ex.odds	ɒdz	不平等|几率|机会|胜算
off	3	205	adv.	关闭	向前	初次	turn off the light		ex.off	ɒf	下|不再生效的|不在从事|休假的|休息|关着的|关闭状态|出发|在…之外|处于…境况的|掉|杀死|清屏命令|滚开|离开|空闲的|脱落|走开|隔断
office	3	341	n.	办公室	收音机	垃圾桶			ex.office	'ɒfis	公职|职责|部
often	3	274	adv.	时常	迟早	远远			ex.often	'ɒ:fn	常常
old	3	152	adj.	旧的	耐磨	透明	an old bike		ex.old	әuld	以前|古老的|年长的|往昔|老的|老练的
old-fashioned	3		adj.	旧式的	静止的	弯曲的			ex.old-fashioned	'әjld'fæʃәnd	保守的|大人模样的|过时的
Olympic	3	2736	adj.	奥林匹亚的	半透明的	带磁性的			ex.olympic	әu'limpik	奥林匹斯山的|巨大的|强有力的
on	3	17	prep.	在…上	靠近	经过	on the desk		ex.on	ɒn	上去|在…之上|打开|正起作用的
once	3	300	adv.	一次	宁愿	始终			ex.once	wʌns	一旦|一经|从前的|曾经
one	3	51	num.	一	十三	两亿			ex.one	wʌn	一个|一致的|任何人|完整的
ongoing	3	2970	adj.	前进的	结实的	斜向的			ex.ongoing	'ɒngәuiŋ	不间断的|前进|发展|进行的
online	3	2257	adj.	在线的	无效的	遮光的	an online lesson		ex.online		联机
only	3	101	adv.	仅仅	格外	早先			ex.only	'әunli	不过|仅有的|但是|只有|只能|唯一的|最佳的
onset	2	7094	n.	开始	鞋带	绿茶			ex.onset	'ɒnset	攻击|起始|进攻
open	3	355	n.	公开	青苔	皮革			ex.open	'әupәn	公开的|展开|展现|开始|开放|开放的|开着的|开阔的|悬而未决的|户外|打开|打开指令|打开语句|空旷|营业着的
operative	2	10270	adj.	动作的	昂贵的	弯曲的			ex.operative	'ɒpәrәtiv	侦探|关键的|手术的|技工|有效的|运转的
opt	3	4704	v.	选择	折返	打印			ex.opt	ɒpt	
optic	2	14580	adj.	眼睛的	静止的	褶皱的			ex.optic	'ɒptik	光学的|视觉的|镜片
or	3	32	conj.	或者	反之	直到			ex.or	ɒ:	或
orange	3	3145	n.	柑橘	食堂	讲义			ex.orange	'ɒ:rindʒ	桔子|橘色|橘色的
ordeal	2	7701	n.	严酷考验	移动硬盘	跨海大桥			ex.ordeal	ɒ:'di:l	严酷的考验|煎熬|痛苦的经验|痛苦经历|神裁判法
order	3	684	n.	次序	肩膀	窗帘			ex.order	'ɒ:dә	命令|定货|定购|整理|规则|阶数|顺序
other	3	75	det.	其他的	这几种	两者			ex.other	'ʌðә	从前的|他人|另外一个|另外的
ought to	3		n.	应该	夕阳	青苔			ex.ought to		
our	3	79	det.	我们的	这几种	那个			ex.our	'auә	
ours	3	4099	pron.	我们的	每一样	他自己			ex.ours	'auәz	
ourselves	3	1766	pron.	我们自己	谁也没有	任意一个			ex.ourselves	.auә'selvz	
out	3	64	adv.	在外面	分别地	仓促地			ex.out	aut	出现|出自|向|在外|外面的|熄灭|熄灭的|离去|结束的
outdated	3	10226	adj.	旧式的	昂贵的	沉重的			ex.outdated	.aut'deitid	落伍的|过时的
outfit	2	4400	n.	用具	浓雾	电源			ex.outfit	'autfit	供应|得到装备|机构|配备
outgoing	3	9020	n.	外出	座垫	玻璃			ex.outgoing	'autgәuiŋ	乐于助人的|即将离职的|喜欢外出的|开支|流出
outing	3	7723	n.	郊游	岩浆	帆布			ex.outing	'autiŋ	远足|远足适用的
outside	3	809	n.	外面	硬币	问号			ex.outside	'aut'said	外界|外界的|外表|外表的|外面的
outskirts	3	8456	n.	近郊	书签	台灯			ex.outskirts	'autskә:ts	市郊
over	3	124	prep.	在…上方	夹在中间	与…同在	fly over the city		ex.over	'әuvә	上面的|从头到尾|在…之上|结束|越过|遍于…之上
overhaul	2	11001	v.	分解检查	涂抹颜料	追踪来源			ex.overhaul	.әuvә'hɒ:l	大检修|彻底革新|精细检查|翻修
override	2	9471	v.	推翻	加热	溶解			ex.override	.әuvә'raid	代理佣金|代销佣金|制服|奔越过|对…有最后发言权|无视|践踏
oversee	3	4055	v.	向下看	做记录	打瞌睡			ex.oversee	.әuvә'si:	了望|俯瞰|偷看到|监察|监督
oversight	3	6063	n.	勘漏	石灰	灯笼			ex.oversight	'әuvәsait	失察|失败|照料|监督权
overstate	2	10668	v.	夸大的叙述	剪断绳索	倒车入库			ex.overstate	.әuvә'steit	多计|夸张|过分强调|高估
overturn	2	6200	n.	倾覆	青苔	讲义			ex.overturn	.әuvә'tә:n	推翻|破灭|翻倒|革命|颠倒
own	3	148	v.	拥有	排队	抛掷	own a company		ex.own	әun	供认|同胞的|嫡亲的|承认|支配|自己的|自认|顺从于
ozone	3	6010	n.	新鲜的空气	冷却装置	售票窗口			ex.ozone	'әuzәun	使人愉快的影响|臭氧
pact	2	6682	n.	契约	皮革	问号			ex.pact	pækt	协定|合同|条约
paddy	3	16666	n.	稻	闪电	鞋跟			ex.paddy	'pædi	爱尔兰人|警察|谷
page	3	708	n.	页	问号	玻璃			ex.page	peidʒ	专栏|事件|侍侯|侍候|分页排版|呼叫|标明…的页数|男侍|翻…的书页|翻书页|记录|页面
pair	3	1485	n.	一双	鞋带	岩浆			ex.pair	pєә	一副|一对|成对
palace	3	4678	n.	宫	窗框	工资			ex.palace	'pælis	华丽大厦|宫殿
panorama	2	13033	n.	全景	螺帽	小船			ex.panorama	.pænә'rɑ:mә	全貌|概论|范围
paper	3	519	n.	纸	食堂	浓雾			ex.paper	'peipә	报纸|文件|文章|用纸包装|用纸糊|纸上的|纸做的|证件|证券|贴壁纸|贴壁纸于
paperback	3	8235	n.	平装本	垃圾桶	洗衣机			ex.paperback	'peipәbæk	纸面本
paradigm	2	5201	n.	范例	工资	浓雾			ex.paradigm	'pærәdaim	式样|纵聚合关系语言项|词形变化表
parasite	2	8481	n.	寄生生物	移动硬盘	售票窗口			ex.parasite	'pærәsait	寄生物|寄生胎|寄生虫|食客
pardon	3	7831	n.	原谅	小船	窗框			ex.pardon	'pɑ:dn	宽恕|赦免
parent	3	327	n.	父母	食堂	玫瑰			ex.parent	'perәnt	根源|母亲|父亲|父母亲
parish	2	4571	n.	教区	课表	书签			ex.parish	'pæriʃ	堂区|救贫区
park	3	3467	n.	公园	螺帽	木椅			ex.park	pɑ:k	停车|停车处|置于
parole	2	6699	n.	假释	台阶	铅笔			ex.parole	pә'rәul	使假释出狱|宣誓后释放|誓言|释放宣言
parrot	2	9988	n.	鹦鹉	渔网	书架			ex.parrot	'pærәt	学舌|应声虫|机械地模仿
partisan	2	6222	n.	党羽	台灯	木椅			ex.partisan	'pɑ:tizn	偏袒的|党派的|同党|效忠的|游击队员|献身的|盲目推崇的|虔诚信徒
party	3	351	n.	宴会	窗框	月票			ex.party	'pɑ:ti	举办聚会|党|团体|当事人|政党|聚会
pass	3	441	n.	经过	草原	水闸			ex.pass	pæs	不叫牌|传递|及格|变化|宣判|度过|忽略|批准|护照|流通|消逝|终止|被忽略|要隘|越过|途径|通行|通过|遍
passage	3	2210	n.	短文	帆布	鞋跟	read the passage		ex.passage	'pæsidʒ	一段|争吵|使传代|横渡|移居|经过|航行|走廊|通过|通道|马以斜横步前进
passerby	2		n.	过路人	调色板	温度计			ex.passerby	'pæsә'bai	行人
passport	3	6239	n.	护照	浓雾	水闸			ex.passport	'pæspɒ:t	手段|通行证
password	3	10041	n.	密码	样本	鼓槌			ex.password	'pæswә:d	口令|通行手段
past	3	680	n.	过去	餐桌	电源			ex.past	pɑ:st	卸任的|往事|早年经历|昔时|晚于|的过去分词|结束的|超出…的可能性|超越|越过|过去时|过去时的|过去的
pasta	2	4497	n.	意大利面食	跨海大桥	冷却装置			ex.pasta	'pæstә	泥膏剂|糊剂
pastry	2	6315	n.	油酥点心	移动硬盘	冷却装置			ex.pastry	'peistri	面粉糕饼
pay	3	286	v.	支付	颤动	打印	pay the fare		ex.pay	pei	为…涂防水物|付出代价|付款|付清|偿还|对…有利|得到报应|获得好处|薪资|补偿
payroll	3	5345	n.	工资名单	售票窗口	移动硬盘			ex.payroll	'peirәul	发放的工资总额|工资单|工资表|饷金名单
peanut	3	4627	n.	花生	月票	电源			ex.peanut	'pi:nʌt	小人物|微不足道的|极小的数额|渺小的
peddle	2	11632	v.	挑卖	猜测	扭动			ex.peddle	'pedl	兜售|叫卖|散播|沿街叫卖|游荡|闲混
peg	2	12626	n.	钉	水闸	硬币			ex.peg	peg	使受约束|借口|固定|坚持不懈地奋力于|栓|桩|疾行|藉口|钉木钉|销子|限制
pen	3	3583	n.	钢笔	绿茶	座垫			ex.pen	pen	作家|关入栏中|写|写作|动笔|囚禁|围栏|栅栏|禽畜|笔|笔杆子|笔调
pencil	3	4410	n.	铅笔	讲义	车票			ex.pencil	'pensl	光线束|用铅笔写或涂|画笔|眉笔|色笔|草拟
pending	2	6809	adj.	未决定的	折叠式的	半透明的			ex.pending	'pendiŋ	向外伸出的|在…期间|在…过程中|在等待…之际|待决的|直到…时为止|行将发生的
penguin	2	10209	n.	企鹅	座垫	草稿			ex.penguin	'pengwin	空军地勤人员
people	3	62	n.	人	年鉴	问号			ex.people	'pi:pl	人民|使住满人|居住于|平民|民族
per	3	669	prep.	每一	关于	朝向			ex.per	pә:	按照|每|经|通过
perfect	3	1160	n.	完成时	洗衣机	马蹄铁			ex.perfect	'pә:fikt	使完美|使熟练|使精通|修改|完好的|完成式的|完美的|改善|熟练的|理想的|精确的
person	3	345	n.	人	夕阳	沙漏			ex.person	'pә:sn	人称|人身|法人
pessimism	3	12662	n.	悲观	皮革	树叶			ex.pessimism	'pesimizm	悲观主义|悲观情绪
pesticide	2	5225	n.	杀虫剂	调色板	洗衣机			ex.pesticide	'pestisaid	农药
petrochemical	2	19798	adj.	石化的	密封的	含盐的			ex.petrochemical	.petrәu'kemikәl	岩石化学的|石化产品|石化制品的
pharmacy	2	8014	n.	药房	书签	石灰			ex.pharmacy	'fɑ:mәsi	制药业|药剂学|药学|调剂学|配药学
photo	3	1328	n.	相片	贝壳	年鉴			ex.photo	'fәutәu	摄影用的|照片|照相|照相的|详细记录的|逼真的|逼真的描绘|酷似的
piano	3	3299	n.	钢琴	螺帽	台灯			ex.piano	pi'ɑ:nәu	
pick	3	517	n.	精选	灯笼	贝壳			ex.pick	pik	凿|拾取|挑选|挖|掘|摘|牙签|精华|选择|鹤嘴锄
picture	3	562	n.	图画	贝壳	绿茶			ex.picture	'piktʃә	化身|图象|字形|形象|形象思维|想像|拍摄|描写|景色|照片|生动的描述|用图说明|画|美丽如画的人
piece	3	565	n.	块	闪电	河床			ex.piece	pi:s	修理|修补|吃零食|拼合|接线头|标准量|片|碎片|篇|部件|部分
pioneer	3	4472	n.	先锋	小船	螺帽			ex.pioneer	.paiә'niә	作先驱|倡导|先驱的|创始人|开创|开拓的|开路|开辟|拓荒者|提倡|最早的|有开拓者特点的
pity	3	6927	n.	遗憾	窗帘	铅笔			ex.pity	'piti	可惜|同情|怜悯|憾事|有同情心|觉得可怜
pizza	3	3918	n.	比萨饼	洗衣机	温度计			ex.pizza	'pi:tsә	
place	3	181	n.	地方	渔网	鼓槌			ex.place	pleis	任命|位|位置|住所|余地|名次列前|地位|地点|处境|寄予|座位|放置|特权|空间|职务|认出|评定
plaintiff	2	4939	n.	原告	铅笔	玫瑰			ex.plaintiff	'pleintif	原起诉人|起诉人
plan	3	413	n.	计划	铅笔	玫瑰			ex.plan	plæn	平面图|意欲|方案|方法|示意图|程序表|策略|订计划|设计|设计图|轮廓|进度表
plane	3	1150	n.	平面	浓雾	草原			ex.plane	plein	乘飞机旅行|刨平|刨掉|地位|将…刨平|平的|平面的|扁平物|掠过水面|机翼|水准|翱翔|飞机
plant	3	623	n.	植物	台阶	讲义			ex.plant	plænt. plɑ:nt	作物|使位于|培养|安置|工厂|成套设备|播种|树枝|栽培|殖民于|生长|种植|设施
plate	3	1525	n.	碟	沙漏	草稿			ex.plate	pleit	为…制印版|印版|图版|用金属板固定|电镀|盆中物|盘子|给…装钢板|金属板|金属牌|金银餐具|镀金
play	3	200	n.	游戏	沙漏	灯笼			ex.play	plei	传摇曳|假装|剧本|开玩笑|扮演|播放|比赛|游玩|演奏|演戏|玩|玩笑|表演|赌博|跳动|运动
plaza	2	7095	n.	广场	绿茶	木椅			ex.plaza	'plɑ:zә	市场|购物区
please	3	1167	adv.	请	向前	初次			ex.please	pli:z	使人满意|使高兴|取悦|合…的心意|愿意|敬请|讨好
plight	2	7410	n.	困境	窗帘	树叶			ex.plight	plait	保证|宣誓|窘境
plumber	2	11990	n.	水管工人	跨海大桥	售票窗口			ex.plumber	'plʌmә	堵漏防漏人员
plumbing	2	8854	n.	测深	螺帽	树叶			ex.plumbing	'plʌmiŋ	管子工行业|管道设备
podcast	3	22551	n.	播客	渔网	鞋带			ex.podcast		
poise	2	6244	n.	平衡	玫瑰	夕阳			ex.poise	pɒiz	使平衡|使悬着|保持…姿势|准备好|均衡|姿势|安静|悬着|砝码|镇静
polite	3	5492	adj.	有礼貌的	可溶解的	折叠式的			ex.polite	pә'lait	客气的|文雅的|有教养的
polytechnic	2	39431	adj.	各种工艺的	带磁性的	可溶解的			ex.polytechnic	.pɒli'teknik	工艺专科学校|工艺教育的|理工专科学校
poor	3	713	adj.	贫穷的	寒冷的	热闹的			ex.poor	puә. pɒ:	不幸的|不良的|低劣的|卑鄙的|可怜的|拙劣的|贫乏的
pork	3	4267	n.	猪肉	贝壳	车票			ex.pork	pɒ:k	
portfolio	2	3809	n.	皮包	贝壳	课表			ex.portfolio	pɒ:t'fәuliәu	公文包|文件夹|有价证券财产目录|艺术代表作选辑|部长职务|阁员职务
possible	3	459	adj.	可能的	透明的	加厚的			ex.possible	'pɒsәbl	可能性|可能的事物|合适的|潜在的
post	3	2148	n.	柱	车票	浓雾			ex.post	pәust	上电自检|使熟悉|公布|兵营|准星|哨所|岗位|布置|张帖|快速行进|急速地|杆|标竿|登入帐|登记|职位|记入|邮件|邮政|邮递
postcard	3	6924	n.	明信片	洗衣机	温度计			ex.postcard	'pәustkɑ:d	
potato	3	2253	n.	马铃薯	洗衣机	垃圾桶			ex.potato	pә'teitәu	
potent	2	6295	adj.	有力的	油腻的	脆弱的			ex.potent	'pәutnt	有性交能力的|有效的|有说服力的
pottery	2	7100	n.	陶器	青苔	工资			ex.pottery	'pɒtәri	陶器厂
practitioner	2	4251	n.	从业者	小提琴	截面图			ex.practitioner	præk'tiʃәnә	医师|开业者|行医者
predator	2	4699	n.	食肉动物	移动硬盘	跨海大桥			ex.predator	'predәtә	捕食者|掠夺者
preoccupy	2	21502	v.	抢先占领	涂抹颜料	倒车入库			ex.preoccupy	pri:'ɒkjupai	使全神贯注
present	3	817	n.	现在	餐桌	台灯			ex.present	'preznt	上演|举枪瞄准|介绍|出席的|呈现|引见|提出|现在的|瞄准|礼品|赠送
preview	3	7529	n.	事先查看	售票窗口	冷却装置			ex.preview	'pri:vju:	预演|预览
price	3	475	n.	价格	台灯	鞋跟			ex.price	prais	代价|价值|定…的价格
problem	3	171	n.	问题	玫瑰	贝壳			ex.problem	'prɒblәm	成问题的|难处理的|难题
proofread	2	29646	v.	校正	遮挡	缝补			ex.proofread	'pru:fri:d	校对
prop	2	5845	n.	支柱	书架	草原			ex.prop	prɒp	倚靠人|支持者|支撑|维持|螺旋桨|道具
prosecute	2	5089	v.	告发	缝补	着陆			ex.prosecute	'prɒsikju:t	从事|作检察官|彻底进行|执行|起诉
prosper	2	8251	v.	繁荣	传染	计数			ex.prosper	'prɒspә	使成功|使昌盛|兴隆|成功
protocol	2	4485	n.	草案	工资	索道			ex.protocol	'prәutәkɒl	协议|协议列表实用程序|拟定|礼仪
proximate	2	21958	adj.	最近的	弯曲的	发亮的			ex.proximate	'prɒksimeit	将临的|近似的|近接的|邻近的
psychiatry	2	9951	n.	精神病学	移动硬盘	冷却装置			ex.psychiatry	sai'kaiәtri	精神病治疗
pub	3	7430	n.	酒馆	窗框	玻璃			ex.pub	pʌb	客栈
pull	3	471	v.	拉	缝补	绕行			ex.pull	pul	划船|吸引|拉力|拔|拖|撕开|有吸引力|牵|牵引力
pupil	3	5057	n.	学生	台灯	鞋带			ex.pupil	'pju:pl	未成年人|瞳孔|门生
push	3	695	n.	推	皮革	工资			ex.push	puʃ	使伸出|努力争取|增加|奋斗|推动|推行|推进|攻击|进取心|逼迫
put	3	151	v.	放	着陆	搭建			ex.put	put	使从事|使受到|写上|出发|发射|发芽|发送文件|固定不动的|安置|投掷|掷|摆|移动|笨蛋|股票出售权|航行|表达|赋予|驱使
pyramid	2	6129	n.	角锥	台灯	绿茶			ex.pyramid	'pirәmid	上涨|成金字塔状|渐增|金字塔
quake	3	8561	v.	颤抖	加热	遮挡			ex.quake	kweik	地震
quarter	3	1401	n.	四分之一	跨海大桥	冷却装置			ex.quarter	'kwɒ:tә	一刻钟|住宿|四等分|地区|季度|肢解|驻扎
query	2	9831	n.	疑问	绿茶	夕阳			ex.query	'kwiәri	查询|疑问号|询问|质问
question	3	197	n.	问题	木椅	沙漏			ex.question	'kwestʃәn	审问|怀疑|询问
quick	3	1303	adj.	快的	透明	耐磨			ex.quick	kwik	快|急速的|感觉敏锐部位|敏捷的|新长出的肉|核心|灵敏的|要害|迅速的
quiet	3	1435	n.	安静	船票	沙漏			ex.quiet	'kwaiәt	从容的|使安心|使平息|使平静|安慰|安静的|寂静的|平静|平静下来|暗中的|朴素的|闲适|静止的
quite	3	561	adv.	相当	早先	逐步			ex.quite	kwait	十分|完全
quota	3	6055	n.	配额	座垫	帆布			ex.quota	'kwәutә	定额|限额
radio	3	904	n.	无线电	调色板	马蹄铁			ex.radio	'reidiәu	收音机|无线电台|无线电广播|无线电报|用无线电发送
railway	3	8369	n.	铁路	草原	河床			ex.railway	'reilwei	轨道
rain	3	1550	n.	雨	绿茶	年鉴			ex.rain	rein	下雨|使大量落下|雨天
raincoat	3	15201	n.	雨衣	卷轴	船票			ex.raincoat	'reinkәut	
raise	3	433	n.	上升	电源	石灰			ex.raise	reiz	举起|使出现|使复活|升起|唤起|增高|提出|提高|筹集|饲养|高地
rape	2	3416	n.	抢夺	硬币	草稿			ex.rape	reip	强奸|掠夺|芸苔|葡萄渣
ratify	3	9065	v.	批准	分装	缝补			ex.ratify	'rætifai	确认|肯定|认可|证实
ration	2	11504	n.	定额	毛毯	浓雾			ex.ration	'ræʃәn	定量|定量供应|配给
read	3	337	v.	读	颤动	染红			ex.read	ri:d	有学问的|理解|读取|阅读
ready	3	758	n.	预备好的状态	移动硬盘	冷却装置			ex.ready	'redi	使准备好|准备好的|可以使用的|备用的|现款|迅速|预先
reason	3	359	n.	理由	窗帘	沙漏			ex.reason	'ri:zn	前提|劝说|原因|思考|推论|理性|理智|说服|辩论|道理
recede	2	7675	v.	向后退	做记录	打瞌睡			ex.recede	ri'si:d	减弱|收回|退却|退缩|降低
receive	3	497	v.	收到	卸货	盘起			ex.receive	ri'si:v	会客|得到|承受|接到|接待|接收|迎接
red	3	598	adj.	红的	干燥	耐热			ex.red	red	减少|流血的|简化|红肿的|红色|红色的|红颜料|赤字
referendum	2	6758	n.	全民公决	移动硬盘	冷却装置			ex.referendum	.refә'rendәm	全民投票
refund	2	10901	n.	偿还	列车	肩膀			ex.refund	'ri:fʌnd	付还|偿还借款|归还
rehabilitate	2	11206	v.	恢复原状	倒车入库	涂抹颜料			ex.rehabilitate	.ri:hә'biliteit	使康复|使恢复心理健康|修复|恢复
rehearse	2	7786	v.	预演	跳跃	翻译			ex.rehearse	ri'hә:s	使熟练掌握|复述|排演|排练|演习|练习
relentless	2	7035	adj.	无情的	防水的	透明的			ex.relentless	ri'lentlis	冷酷的|残酷的
relic	2	8394	n.	遗物	车灯	石灰			ex.relic	'relik	残留物|纪念物|遗迹|遗风
relish	2	8659	n.	滋味	草稿	鼓槌			ex.relish	'reliʃ	喜欢|有味道|爱好|玩味|美味|调味|调味品|风味|食欲
remember	3	379	v.	记得	颤动	缩短			ex.remember	ri'membә	回忆起|纪念|记住|铭记
reminiscent	2	7515	adj.	回忆的	蓬松的	偷懒的			ex.reminiscent	.remi'nisnt	回忆录作者|往事叙述者|怀旧的
renovate	3	8620	v.	更新	跳跃	凝结			ex.renovate	'renәuveit	使恢复活力|修复|刷新|革新
renown	2	18742	n.	名声	小船	水闸			ex.renown	ri'naun	使有声望|声望
report	3	450	n.	报告	硬币	河床			ex.report	ri'pɒ:t	传说|使报到|写报道|成绩单|报到|报道|揭发|案情报告|汇报|爆炸声|转述
repress	2	13023	v.	镇压	搭建	传染			ex.repress	ri'pres	压制|抑制
repute	2	18809	n.	名望	灯泡	车票			ex.repute	ri'pju:t	以为|名气|声望|认为
reshuffle	2	25088	v.	重新洗牌	倒车入库	通风散热			ex.reshuffle	ri:'ʃʌfl	撤换|改组
restaurant	3	1114	n.	餐馆	河床	鞋带			ex.restaurant	'restәrɒŋ	饭店
retaliate	2	12024	v.	报复	点燃	伸展			ex.retaliate	ri'tælieit	以牙还牙|回敬
retarded	2	10169	adj.	智力上迟钝的	折叠式的	带磁性的			ex.retarded	ri'tɑ:did	
return	3	472	n.	回来	工资	书签			ex.return	ri'tә:n	产生|利润率|反向的|反射|回报|回程的|复原的|归还|报告|报告书|报答|报答的|来回票|申报|返回|返回的|还|退回|重现的
reunite	3	8728	v.	再联合	做记录	打瞌睡			ex.reunite	.ri:ju:'nait	
rhetoric	2	3713	n.	修辞	岩浆	插座			ex.rhetoric	'retәrik	修辞学|雄辩
rice	3	2740	n.	米	浓雾	草原			ex.rice	rais	将…压成米粒状|稻|米饭
rich	3	1075	adj.	富裕的	积雪的	无效的			ex.rich	ri:tʃ	富饶的|浓厚的|贵重的
ride	3	1283	n.	骑马	渔网	台灯			ex.ride	raid	乘坐|乘车|压迫|控制|搭便车|漂游|骑
right	3	193	adj.	正确的	加厚的	蓬松的	the right answer		ex.right	rait	一直|以有利结果|伸冤|使昭雪|公正|右|右方的|右派|右边|向右|对的|恢复平衡|恰当的|扶直|整理|权利|正义|正常的|正直的|正确地|正面的|直接|纠正
rigor	2	9829	n.	严格	木椅	书架			ex.rigor	'rigә	严厉|严密|严酷|僵硬|寒战|强直|精确|苛刻
ring	3	1678	n.	环	鞋带	书签			ex.ring	riŋ	包围|响|回响|声调|套住|小集团|成环形|戒指|拳击场|按铃|敲钟|环形物|角逐|钟声|铃声|鸣
river	3	1327	n.	河	窗帘	沙漏			ex.river	'rivә	内河|江|江河|河流
road	3	489	n.	路	车厢	鞋带			ex.road	rәud	公路|方法|行车道|途径|道路
room	3	227	n.	房间	毛毯	问号			ex.room	ru:m	住宿|场所|居住|留宿|空位
round	3	2372	n.	圆	书架	玻璃			ex.round	raund	一回合|一局|一轮|丰满的|使成圆形|发胖|变圆|围捕|围着|围绕着|圆形物|圆润的|圆的|在…周围|在周围|大概的|完全的|完成|完美的|巡回|弄圆|循环|把…四舍五入|拐弯|挨个|朝反方向|环行|球形的|绕行|绕过|肥胖的|范围|轮唱|迂回地|进展|附近
rumor	3	3498	n.	谣言	水闸	样本			ex.rumor	'ru:mә	传闻|谣传
run	3	202	n.	跑	食堂	贝壳			ex.run	rʌn	使流出|使跑|参赛|奔跑|奔跑的路程|开动|流出|浇铸的|熔化的|的过去式和过去分词|竞赛|管理|经营|蔓延|融化的|行驶|赛跑|趋向|跑步|运行|运转|运转时间|进行|连续|追究|驾驶
runway	3	5877	n.	跑道	月票	书架			ex.runway	'rʌnwei	单轨架空道|吊车道|河床|过道
résumé	3	3780	n.	简历	课表	年鉴	write a résumé		ex.résumé	ri'zju:m	个人简历|再开始|取回|恢复|摘要|继续执行|重新开始
sad	3	2145	adj.	忧愁的	昂贵的	光滑的			ex.sad	sæd	悲哀的
salon	2	6915	n.	大会客室	冷却装置	跨海大桥			ex.salon	'sælɔ:ŋ	交谊室|发廊|大厅|客厅|沙龙|画廊|美容院|美术展览馆
salvage	2	8909	n.	海上救助	移动硬盘	跨海大桥			ex.salvage	'sælvidʒ	打捞|抢救|抢救出来的财物|文件恢复程序|营救
same	3	161	adj.	相同的	加厚的	矮小的			ex.same	seim	同样地|同样的|相同的人
sanctuary	2	5985	n.	圣所	毛毯	卷轴			ex.sanctuary	'sæŋktʃuәri	庇护所|教堂|耶路撒冷的神殿|避难所
sanitation	2	10135	n.	卫生	食堂	渔网			ex.sanitation	sæni'teiʃәn	下水道设施|卫生设备|卫生设施|环境卫生|环境卫生的提倡|维持
sarcasm	2	13455	n.	挖苦	青苔	年鉴			ex.sarcasm	'sɑ:kæzm	讽刺|讽刺性|讽刺话
satire	2	10491	n.	讽刺文学	跨海大桥	移动硬盘			ex.satire	'sætaiә	讽刺
Saturday	3	1159	n.	星期六	调色板	洗衣机			ex.saturday	'sætәdi	
say	3	19	v.	说	撕破	遮挡			ex.say	sei	发言权|念|意见|指明|讲|说明
scenario	2	2756	n.	剧本提纲	跨海大桥	冷却装置			ex.scenario	si'nɑ:riәu	事态|剧本|情节|方案
school	3	125	n.	学校	岩浆	灯笼			ex.school	sku:l	培养|学派|成群地游|教育|训练|门派|鱼群
science	3	889	n.	科学	玻璃	皮革			ex.science	'saiәns	学科|学问|自然科学
sea	3	989	n.	海	树叶	年鉴			ex.sea	si:	大量|海洋|海浪
season	3	506	n.	季节	工资	河床			ex.season	'si:zn	使成熟|使老练|变干燥|当令期|时期|时节|给…调味|缓和
seat	3	894	n.	座	工资	帆布			ex.seat	si:t	为…设座于|位子|使坐下|使就座|使就职|安装在底座上|席位|座位|所在地
second	3	381	num.	第二	两亿	六万	the second chapter		ex.second	'sekәnd	其次的|助手|当…助手|支持|支持者|次要的|瞬间|秒|第二名|第二的|辅助的|附加的
secretary	3	2009	n.	秘书	讲义	年鉴			ex.secretary	'sekrәtәri	书记|大臣
secular	2	4219	adj.	世俗的	破旧的	斜向的			ex.secular	'sekjulә	修道院外的教士|现世的|长期的
seduce	2	8606	v.	唆使	订阅	收割			ex.seduce	si'dju:s	勾引|引诱|怂恿|诱奸|诱惑
see	3	67	v.	看见	削弱	绕行			ex.see	si:	主教的职位|参观|同意|查看|注意|游览|理解|看|知道|考虑|观看
seem	3	165	v.	似乎	退还	旋转			ex.seem	si:m	象是
sell	3	443	v.	卖	染红	撕破			ex.sell	sel	出卖|失望|推销术|背叛|销售
send	3	404	v.	发送	催促	传染			ex.send	send	上升运动|使进入|使陷于|发射|寄|寄信|播送|派人|派遣
September	3	964	n.	九月	贝壳	电源			ex.september	sep'tembә	
sergeant	2	6639	n.	警察小队长	冷却装置	跨海大桥			ex.sergeant	'sɑ:dʒәnt	军士
serial	2	6852	n.	分期连载作品	移动硬盘	售票窗口			ex.serial	'siәriәl	一连串的|串行的|分期偿还的|连续的|连载小说|连载的
serve	3	401	v.	可作…用	倒车入库	剪断绳索			ex.serve	sә:v	侍应|供应|发球|对待|开球|招待|有用|服务|服役|经历|轮到发球|送交|适合
set	3	294	n.	日落	石灰	玻璃			ex.set	set	DOS内部命令|使凝结|使就位|决心的|准备好的|凝固|分配|同伙|固定的|安置|定型|持久的|搁住|放|放置|故意的|树立|点燃|点缀|确定|组合|结果|老套的|装置|规定的|设定|设置|调整|适合|集合
seven	3	734	num.	七	两百	四十			ex.seven	'sevn	七个
several	3	310	adj.	几个的	潮湿的	微凉的			ex.several	'sevәrәl	一些的|几个|各自的
shall	3	2197	aux.	将	不必	曾经			ex.shall	ʃæl	
she	3	31	pron.	她	谁	你们			ex.she	ʃi:	
sheep	3	4210	n.	羊	毛毯	绿茶			ex.sheep	ʃi:p	胆小者
shine	3	3385	n.	光泽	台阶	车灯			ex.shine	ʃain	使发光|发亮|发光|照耀|阳光
ship	3	1219	n.	船	树叶	贝壳			ex.ship	ʃip	上船|乘船|以船运送|舰|装船|运送
shipyard	2	13295	n.	造船厂	马蹄铁	收音机			ex.shipyard	'ʃipjɑ:d	修船厂|船坞
shirt	3	1771	n.	衬衫	水闸	石灰			ex.shirt	ʃә:t	内衣|汗衫
shit	3	3178	v.	拉屎	分装	卸货			ex.shit	ʃit	在…拉屎|屎|欺骗|狗屁|粪
shoe	3	1423	n.	鞋	石灰	月票			ex.shoe	ʃu:	为马钉蹄铁|外胎|给…穿鞋|靴
shop	3	1338	n.	商店	渔网	青苔			ex.shop	ʃɒp	到处寻找|工厂|购物|车间|选购
short	3	627	adj.	短的	透明	干燥			ex.short	ʃɒ:t	使短路|少量的|扼要|故意少给|短期的|短片|矮的|突然|简短地|简短的|缺乏|近的
should	3	121	aux.	应该	不敢	可以			ex.should	ʃud	将要
shout	3	2154	n.	呼喊	电源	餐桌			ex.shout	ʃaut	喊叫|喊声|嚷|高喊
show	3	177	v.	展示	延误	弯腰	show me the map		ex.show	ʃәu	卖弄|外观|展现|展览|带领|指出|显现|显示|洋相|演出|炫耀|表明|表现|表示|陈列|露面
showcase	2	7291	n.	陈列橱	收音机	洗衣机			ex.showcase	'ʃәukeis	商品陈列所|货物陈列架
shred	2	8713	n.	碎布条	收音机	指南针			ex.shred	ʃred	少量|撕碎|细片
sick	3	1746	n.	病人	鞋带	沙漏			ex.sick	sik	不舒服|使去攻击|厌恶的|呕吐|恶心的|有病的|渴望的|病态的|追击
side	3	249	n.	旁边	闪电	玻璃			ex.side	said	侧|侧的|侧边|同意|支持|方面|旁的|次要的|胁|血统|赞助
silk	3	3969	n.	丝	餐桌	草稿			ex.silk	silk	丝的|丝织品|丝织的|绸|绸锻类
similar	3	720	adj.	相似的	油腻的	矮小的			ex.similar	'similә	相似的东西|类似的
simple	3	763	adj.	简单的	光滑的	灰白的			ex.simple	'simpl	傻子|出身低微者|初级的|单纯的|原始的|普通的|朴素的|绝对的|迟钝的
since	3	260	prep.	自…以后	夹在中间	与…同在			ex.since	sins	既然|自…以来|自那时以后
sing	3	1013	v.	唱	传染	拆开			ex.sing	siŋ	唱歌|啼|嗖嗖声|歌颂|演唱|鸣
single	3	632	adj.	单一的	刺耳的	生锈的	a single unit		ex.single	'siŋgl	一个|专一的|个别的|击出一垒打|单打|单程的|单程票|单精度型|单身的|孤独的|选出
sinister	2	9576	adj.	不吉利的	带磁性的	折叠式的			ex.sinister	'sinistә	凶恶的|左的|左边的
sip	3	5716	n.	啜饮	样本	木椅			ex.sip	sip	单列直插式组件|啜|小口喝|抿
sir	3	2108	n.	先生	台灯	课表			ex.sir	sә:	阁下
sister	3	823	n.	姐妹	灯泡	皮革			ex.sister	'sistә	修女|妹|姐|姐妹般对待|护士
sit	3	268	v.	坐	旋转	缩短			ex.sit	sit	使就座|坐落|就座|衣服合身|骑
situate	3	6400	v.	使位于	做记录	打瞌睡			ex.situate	'sitjueit	使处于
six	3	424	num.	六	第八	十三			ex.six	siks	六个
sixteen	3	5324	num.	十六	两百	第八			ex.sixteen	'siks'ti:n	十六个
size	3	752	n.	大小	鞋带	插座			ex.size	saiz	一定大小的|一定尺寸的|上浆|依大小排列|可比拟|尺寸|尺码|浆料|能力|规模
skirt	3	3637	n.	裙子	河床	船票			ex.skirt	skә:t	下摆|位于…边缘|位于边缘|回避|绕过|边缘|郊区
skull	2	4244	n.	头盖骨	垃圾桶	调色板			ex.skull	skʌl	头脑|头颅|好学生
sky	3	1147	n.	天空	毛毯	浓雾			ex.sky	skai	击向空中|天堂|天色|挂在高处|高涨
skyline	3	9513	n.	天涯	灯泡	玻璃			ex.skyline	'skailain	地平线|空中轮廓线
slash	2	5955	v.	猛砍	翻译	借阅			ex.slash	slæʃ	乱砍|删减|斜线
sleep	3	1172	n.	睡眠	船票	餐桌			ex.sleep	sli:p	冬眠|昏迷|睡|睡觉|长眠|静止|麻木
slow	3	1761	adj.	慢的	干燥	透明			ex.slow	slәu	冷漠的|慢下来|慢地|缓慢的|落后的|迟缓地|迟缓的|迟钝的
slump	2	6804	n.	暴跌	铅笔	年鉴			ex.slump	slʌmp	垂头弯腰的姿态|猛然掉落|衰落|陷入
small	3	203	adj.	小的	耐磨	透明			ex.small	smɒ:l	些微地|低微的|小型的|小气的|少的|狭小部分|细微的
smartphone	3		n.	智能手机	售票窗口	冷却装置			ex.smartphone		
smell	3	2390	n.	味道	台灯	车厢			ex.smell	smel	发出…的气味|发臭|嗅|嗅觉|察觉|探出|散发气味|气味|气息|臭味|闻
smile	3	1068	n.	微笑	课表	水闸			ex.smile	smail	喜色|微笑着表示|笑容|觉得好笑
smoke	3	2414	n.	烟	窗框	车厢			ex.smoke	smәuk	以烟熏|冒烟|吸烟|弥漫|抽烟|抽烟而导致|烟熏剂|烟色|雾气
snow	3	1781	n.	雪	食堂	卷轴			ex.snow	snәu	下雪|似雪般落下|使像雪般落下|使雪白|用雪覆盖|积雪|雪花形干扰
so	3	55	adv.	如此	常常	始终	so fast		ex.so	sәu	因此|如…那样|如是|所以|这样
socket	2	8195	n.	窝	肩膀	列车			ex.socket	'sɒkit	套接字|插座|插进插座|眼窝|穴
soldier	3	1003	n.	军人	贝壳	岩浆			ex.soldier	'sәuldʒә	从军|偷懒|兵蚁|士兵|尽职|磨洋工
solicit	2	7716	v.	请求	盘起	擦亮			ex.solicit	sә'lisit	乞求|征求|招揽
some	3	60	det.	一些	所有	每个			ex.some	sʌm	一些的|一部分|大约|少许的|某一的|若干
somebody	3	1000	n.	了不起的人	跨海大桥	移动硬盘			ex.somebody	'sʌmbɒdi	大人物|有人|某人
someone	3	419	pron.	有人	它们	各位			ex.someone	'sʌmwʌn	某人
something	3	142	pron.	某事	彼此	你们			ex.something	'sʌmθiŋ	某物
sometimes	3	445	adv.	有时	向前	逐步			ex.sometimes	'sʌmtaimz	往往|时常
somewhere	3	1588	adv.	到某处	意外地	悄悄地			ex.somewhere	'sʌmhwєә	在某处
son	3	481	n.	儿子	窗框	车灯			ex.son	sʌn	养子|女婿|子孙
song	3	851	n.	歌	沙漏	食堂			ex.song	sɒŋ	曲|歌唱|歌曲|诗歌|鸣声
soon	3	610	adv.	不久	非常	立刻			ex.soon	su:n	宁可|快|早
soothe	2	8996	v.	缓和	伸展	翻译			ex.soothe	su:ð	使安静|奉承|安慰|起安慰作用
sorry	3	1205	adj.	难过的	热闹的	矮小的			ex.sorry	'sɒri	悲哀的|遗憾的
sound	3	702	n.	声音	水闸	卷轴			ex.sound	saund	使发声|健全的|健康的|充分地|发出声音|可靠的|合理的|听力范围|听诊|听起来|吵闹|回响|声调|宣告|彻底地|彻底的|探条|测…深|测深|海峡|试探|语音|资金充实的
south	3	636	n.	南方	插座	食堂			ex.south	sauθ	南|南的|向南的|在南方|转向南方
spaghetti	2	9189	n.	意大利面条	售票窗口	冷却装置			ex.spaghetti	spә'geti	
spare	3	4585	n.	剩余	玻璃	样本			ex.spare	spєә	剩下|备件|备用品|备用的|备用轮胎|备用零件|多余的|宽恕|瘦的|省掉|省用|空闲的|节约|节约的|赦免|饶恕
speak	3	335	v.	说	敲门	折返			ex.speak	spi:k	发言|演说|讲|说出|说话
specialty	2	4553	n.	专业	卷轴	草稿			ex.specialty	'speʃәlti	专长|专门的|特产|特制品|特性|特点|独立的
spend	3	342	v.	花费	旋转	加热			ex.spend	spend	度过|浪费|消磨|消耗|用尽
spine	2	4904	n.	背骨	索道	卷轴			ex.spine	spain	刺|尖刺|棘|脊柱|马蹄嵴
sport	3	666	n.	运动	玻璃	车灯			ex.sport	spɒ:t	产生变种|使产生变种|参加体育运动|娱乐|戏弄|户外穿戴的|消遣|游戏|炫耀|玩笑|运动的
spotlight	2	5487	n.	照明灯	马蹄铁	收音机			ex.spotlight	'spɒtlait	反光灯|聚光灯
sprawl	2	9269	v.	伸开手足躺	涂抹颜料	倒车入库			ex.sprawl	sprɒ:l	伸开手足躺卧姿势|使不规则地伸展|使蔓生|懒散地伸开|爬行|蔓延|蔓生
spring	3	901	n.	春天	闪电	窗框			ex.spring	spriŋ	使爆炸|使跳起|弹性|弹簧|弹跳|春天的|泉|活力|涌出|源泉|生长|突然提出|裂开|跳|跳跃|高耸
squad	2	4606	n.	班	窗帘	月票			ex.squad	skwɒd	小队|小集团|编成班
stagnate	2	18383	v.	淤塞	翻译	擦亮			ex.stagnate	'stægneit	停滞|变萧条
stamp	3	5139	n.	印	玫瑰	讲义			ex.stamp	stæmp	印花税票|图章|戳子|扑灭|打印器|捣碎|标志|特征|盖章于|类型|贴上邮票|跺脚|邮票|铭刻|顿足
stance	2	4447	n.	准备击球姿势	冷却装置	移动硬盘			ex.stance	stæns	位置|地位|姿态|形势|站立的姿势
stand	3	281	n.	站立	毛毯	车票			ex.stand	stænd	位于|使站立|停滞|停顿|坐落|坚持|忍受|抵挡|法院证人席|看台|立|立场|站|站住|维持原状|讲台
standby	2	16644	n.	可依靠的人	售票窗口	移动硬盘			ex.standby	'stændbai	准备发报|准备收报|备用品|备用的|被喜爱的食品
staple	3	7008	n.	主要产物	跨海大桥	冷却装置			ex.staple	'steipl	主要的|主要要素|分级|原料|常用品|订书钉|重要的|钉住|钩环
star	3	538	n.	星	草稿	月票			ex.star	stɑ:	以星状物装饰|使成为明星|变成明星|恒星|明星|星形物|用星号标|运气
stark	2	6659	adj.	僵硬的	酸甜的	沉重的			ex.stark	stɑ:k	全然|刻板的|完全的|明显的|突出地|简直|结实的|荒凉的
start	3	173	v.	开始	凝结	缝补	start the test		ex.start	stɑ:t	使惊起|使松动|使脱落|出发|出现|创办|参赛|发动|吃惊|启动|开动|开端|惊起|提议|有利条件|松动|脱落|起价|起始|起点|起用|跳起
station	3	841	n.	车站	鼓槌	水闸			ex.station	'steiʃәn	位置|地位|安置|局|站|身分|配置|驻地|驻扎
statistic	3	9631	n.	统计量	截面图	马蹄铁			ex.statistic	stә'tistik	统计学的|统计的
stay	3	409	n.	停留	列车	电源			ex.stay	stei	中止|停止|制止|坚持|延缓|支持|支撑|支撑物|支柱|支索|暂停|用支索固定|逗留
stifle	2	8265	v.	使窒息	做记录	打瞌睡			ex.stifle	'staifl	扼杀|抑止|窒息|被扼杀
stigma	2	8507	n.	耻辱	铅笔	工资			ex.stigma	'stigmә	小孔|小斑|柱头|气孔|污名|烙印|特征|眼点
still	3	126	adv.	仍然	逐步	非常	it is still cold		ex.still	stil	不动的|不起泡的|但是|剧照|寂静|平静|更|然而|蒸馏|蒸馏室|静寂的|静止|静止地|静止的|静物摄影的
stipulate	2	10956	v.	规定	搭建	翻译			ex.stipulate	'stipjuleit	保证
stop	3	329	n.	停止	书签	船票			ex.stop	stɒp	击落|堵塞|塞住|填塞|断绝|终止|被塞住|车站|逗留|阻止|障碍|音栓
store	3	700	n.	商店	工资	鞋跟			ex.store	stɒ:	仓库|供给|储存|备用品|存储|存储器|存储器操作|现成的|贮藏|贮藏的
story	3	233	n.	故事	食堂	车灯			ex.story	'stɒ:ri	传奇|小说|层|描述|经历|阅历
straight	3	1634	n.	直线	窗帘	船票			ex.straight	streit	不断地|整齐的|正直的|直|直接地|直接的|直的|立即|笔直的|连续的
strand	2	5344	n.	股	餐桌	台阶			ex.strand	strænd	串|使搁浅|使落后|使陷于困境|弄断|搁浅|搓|河岸|海滨|绳
strange	3	1580	adj.	奇怪的	矮小的	静止的			ex.strange	streindʒ	不可思议的|不熟悉的|外地的|外行的|异乡的|生疏的|陌生的
strangle	2	9255	v.	勒死	点燃	擦亮			ex.strangle	'stræŋgl	使窒息|压制|扼死|抑制|窒息而死|被扼死|被绞死
streak	2	4552	n.	条理	玻璃	小船			ex.streak	stri:k	倾向|加条纹|变成条纹|斑纹|飞跑
street	3	554	n.	街道	木椅	硬币			ex.street	stri:t	街区|街道的|马路
strong	3	458	adj.	强壮的	微凉的	遮光的			ex.strong	strɒŋ	优良的|坚固的|坚强的|强劲地|强烈的|有力地|有力的|猛烈地
student	3	157	n.	学生	列车	月票			ex.student	'stju:dnt	学者|研究者
study	3	240	n.	学习	鞋带	食堂			ex.study	'stʌdi	书房|学科|思索|求学|研究|考虑|计划|论文|试作|读书
stump	2	7320	n.	残株	贝壳	肩膀			ex.stump	stʌmp	挑战|树桩|烟蒂|砍断|讲演台|蹒跚而走|难住
subject	3	670	n.	科目	讲义	玫瑰			ex.subject	'sʌbdʒekt	主体|主语|主题|使受到|使隶属|原因|受支配的|受治疗者|在…条件下|学科|易患…的|服从的|理由|经受者|臣民|隶属的|题目
subsistence	2	10237	n.	生存	皮革	食堂			ex.subsistence	sәb'sistәns	生活
such	3	183	det.	这样的	这几种	三个			ex.such	sʌtʃ	如此的
sugar	3	1591	n.	糖	窗帘	小船			ex.sugar	'ʃugә	使甜蜜|制成糖|加糖于|甜言蜜语|粉饰|糖块|美化
suggest	3	430	v.	提议	削弱	计数			ex.suggest	sәg'dʒest	使人想起|促成|启发|建议|提出|暗示
suite	2	4726	n.	随员	河床	插座			ex.suite	swi:t	套|套房|程序组|组|组曲|继之而来的事
summer	3	619	n.	夏季	石灰	硬币			ex.summer	'sʌmә	全盛时期|加法器|过夏天|避暑
sun	3	1233	n.	太阳	帆布	索道			ex.sun	sʌn	日|日光|晒|晒太阳|阳光
Sunday	3	988	n.	星期日	洗衣机	温度计			ex.sunday	'sʌndi	业余的|度星期日|星期日的
superintendent	2	5496	n.	监督人	洗衣机	温度计			ex.superintendent	,sju:pәrin'tendәnt	主日学校校长|主管人
supermarket	3	4682	n.	超级市场	跨海大桥	冷却装置			ex.supermarket	'sju:pәmɑ:kit	自助售货商店
supper	3	5514	n.	晚餐	水闸	书架			ex.supper	'sʌpә	
sure	3	347	adj.	确信	耐热	透明			ex.sure	ʃuә	当然|必定的|必然的|无疑地|确实地
surf	3	7750	n.	海浪	鞋跟	书签			ex.surf	sә:f	作冲浪运动|拍岸浪
surface	3	1015	n.	面	电源	铅笔			ex.surface	'sә:fis	使成平面|使浮出水面|呈现|在地面上工作|外表|外观的|平面|水面|水面上的|浮出水面|肤浅的|表面|表面的
surprise	3	1624	n.	惊奇	车厢	帆布			ex.surprise	sә'praiz	使惊奇|奇袭|撞见|诧异
surveillance	2	4825	n.	监视	小船	问号			ex.surveillance	sә:'veilәns	侦测|监督
swap	2	8106	n.	以货易货	冷却装置	移动硬盘			ex.swap	swɒp	交换|交易|替换
sweet	3	1567	n.	甜蜜	台灯	浓雾			ex.sweet	swi:t	不咸的|和蔼的|悦耳的|情人|漂亮的|灵活的|甜的|糖果|芳香的|轻快的
swim	3	2848	n.	游泳	沙漏	书架			ex.swim	swim	使浮起|充溢|大量拥有|旋转|浸|游|游过|漂浮|潮流|眩晕|覆盖
swipe	3	13529	v.	滑动	加热	催促	swipe the screen		ex.swipe	swaip	偷|尖刻的话|强打|用力挥击|碰擦|起重杆
syndicate	2	15820	n.	企业联合	售票窗口	移动硬盘			ex.syndicate	'sindikit	联合成辛迪加|财团|辛迪加
syndrome	2	4281	n.	并发症状	售票窗口	冷却装置			ex.syndrome	'sindrәum	同时存在的事物|并发位|校验子|综合征
synonym	2	16906	n.	同义词	截面图	马蹄铁			ex.synonym	'sinәnim	
table	3	539	n.	桌子	夕阳	食堂			ex.table	'teibl	制表|嵌合|工作台|平地层|把…列入议事日程|搁置|模拟运算表|表|表格|铭文|餐桌|高原
taboo	2	11305	n.	禁忌	台阶	座垫			ex.taboo	tә'bu:	忌讳|忌讳的|禁忌的|禁止|禁止使用|禁止接近
tactic	2	3288	n.	一项战术	移动硬盘	售票窗口			ex.tactic	'tæktik	一条策略|战术的|排列的|顺序的
take	3	63	v.	拿走	点燃	翻译	take this book		ex.take	teik	乘|依法获得财产|取|吃|吃掉对方棋子|吸引|奏效|就座|带领|抓|抓住|拿|接受|收成|花费|获得|起作用|采取|需要
takeoff	3	10467	n.	起飞	青苔	河床			ex.takeoff	'teikɒ:f	
talk	3	168	n.	谈话	渔网	食堂			ex.talk	tɒ:k	交流|交谈|会谈|对话类|方言|演讲|空谈|聊天|讨论|讲|讲话|语言|说|说话|说闲话|谈论|谣言|闲聊
tall	3	1524	adj.	高的	干燥	透明			ex.tall	tɒ:l	夸大地|夸大的|长的
tangible	3	7176	n.	可触知的东西	售票窗口	移动硬盘			ex.tangible	'tændʒәbl	可触摸的|明确的|有实体的|有形的|有形资产|非相像的
taxi	3	5161	n.	出租车	截面图	垃圾桶			ex.taxi	'tæksi	乘出租车|用出租车送
tea	3	2164	n.	茶	青苔	草原			ex.tea	ti:	浸剂|茶剂|茶叶
teach	3	545	v.	教	点燃	敲门			ex.teach	ti:tʃ	可以教|教书|教学|教导|教育|讲授
teen	3	2620	n.	愤怒	索道	鼓槌			ex.teen	ti:n	悲哀
telecommunications	3	6038	n.	电信	工资	青苔			ex.telecommunications		电信学|电通信|通讯
telephone	3	1865	n.	电话	草稿	船票			ex.telephone	'telifәun	打电话|电话机
television	3	794	n.	电视	贝壳	讲义			ex.television	'teli.viʒәn	
tell	3	103	v.	告诉	褪色	扎紧			ex.tell	tel	吩咐|告发|断定|泄密|知道|表明|讲述|说
teller	3	10852	n.	叙述者	调色板	收音机			ex.teller	'telә	出纳员|讲故事者
temporal	2	6868	adj.	时间的	酸甜的	沉重的			ex.temporal	'tempәrәl	世俗的|世间万物|太阳穴的|教会财产|暂时的|现世的|颞的
ten	3	838	num.	十	九百	第八			ex.ten	ten	十个
tennis	3	3082	n.	网球	电源	铅笔			ex.tennis	'tenis	
tenure	2	5004	n.	享有	窗帘	台阶			ex.tenure	'tenjuә	保有期|占有|占有权
tertiary	2	18337	adj.	第三的	灰白的	昂贵的			ex.tertiary	'tә:ʃiәri	三代的|第三产业的|第三位的|第三修道会会员|第三纪
text	3	1289	n.	文本	书架	讲义			ex.text	tekst	主题|乐谱|圣经文句|正文|电文|课文
than	3	73	conj.	比	若非	何况	taller than me		ex.than	ðæn	除…外
thank	3	498	n.	谢意	绿茶	台灯			ex.thank	θæŋk	感谢|谢谢
that	3	12	pron.	那个	我的	她们	that is mine		ex.that	ðæt	以致|因为|那|那么|那样
the	3	1	art.	定冠词	形容词	指示代词	open the door		ex.the	ðә	那
their	3	36	det.	他们的	这几种	两者			ex.their	ðєә	
theirs	3	5421	pron.	他们的	有些人	所有人			ex.theirs	ðєәz	
them	3	59	pron.	他们	各位	两者			ex.them	ðem	她们|它们
themselves	3	449	pron.	他们自己	任意一个	谁也没有			ex.themselves	ðәm'selvz	她们自己|它们自己
then	3	77	adv.	然后	格外	非常			ex.then	ðen	当时|那时
there	3	53	adv.	那里	逐步	近来			ex.there	ðєә	在那里
these	3	82	det.	这些	每个	任何			ex.these	ði:z	
they	3	21	pron.	他们	我的	彼此			ex.they	ðei	它们
thin	3	1621	adj.	薄的	干燥	耐磨			ex.thin	θin	使变细|使变薄|使淡|使稀少|变少|变淡|变细|变薄|弱的|微弱地|淡的|瘦的|稀疏地|稀疏的|稀薄的|空洞的|细小部分|细的|薄地
thing	3	97	n.	事物	木椅	鞋跟			ex.thing	θiŋ	东西|事|事件|情况|物|特征|用品|行为
think	3	56	v.	想	撕破	扭动			ex.think	θiŋk	思想的|思考|想像|想法|想起|打算|料想|考虑|认为
third	3	584	num.	第三	九百	六万			ex.third	θә:d	三分之一|第三的
thirteen	3	5649	num.	十三	两百	第八			ex.thirteen	'θә:'ti:n	十三个
thirty	3	2833	num.	三十	第八	九百			ex.thirty	'θә:ti	三十个
this	3	20	pron.	这个	彼此	她们	this is easy		ex.this	θis	本|这|这么
those	3	102	pron.	那些	你们	两者			ex.those	ðәuz	
though	3	245	adv.	然而	近来	早先			ex.though	ðәu	可是|纵然|虽然
thousand	3	651	num.	千	两亿	四十			ex.thousand	'θauznd	成千的|许多的|许许多多
three	3	135	num.	三	六万	四十			ex.three	θri:	三个
thrift	2	10231	n.	节约	窗框	食堂			ex.thrift	θrift	海石竹|茂盛
through	3	112	prep.	穿过	比着	朝向	walk through the tunnel		ex.through	θru:	从头至尾|到底|因为|完结的|对穿的|直达的|穿越|经过
throw	3	677	v.	投	分装	扭动			ex.throw	θrәu	丢|冒险|匆匆穿上|发射|投掷|抛|抛弃|掷|掷骰子|摆脱|摔下
Thursday	3	2258	n.	星期四	收音机	温度计			ex.thursday	'θә:zdi	
ticket	3	1576	n.	票	螺帽	年鉴			ex.ticket	'tikit	为…购票|入场券|券|加标签于|标签|证明书|车票
till	3	4897	prep.	直到	对面	紧靠			ex.till	til	冰碛|在…以前|备用现金|放钱的抽屉|直到…为止|耕种|迄
time	3	52	n.	时间	树叶	肩膀			ex.time	taim	DOS内部命令|分期的|定时|定时的|定期的|时侯|时期|时机|时间的|暂停|期限|次数|测定…的时间|节拍|规定时间|计时|记录…的时间|记时的
to	3	7	prep.	到	比着	紧靠	go to class		ex.to	tu:	向|向前|趋于
today	3	214	n.	今天	车票	浓雾			ex.today	tә'dei	当今|现在
together	3	324	adv.	一起	先前	迟早			ex.together	tә'geðә	共同|彼此
toil	2	13009	n.	辛苦	青苔	皮革			ex.toil	tɒil	圈套|网|罗网|苦工|苦干|跋涉
toll	3	4599	n.	通行费	垃圾桶	调色板			ex.toll	tәul	代价|勾引|引诱|征收|征税|敲钟|钟声|鸣钟
tomorrow	3	1334	n.	明天	温度	渔网			ex.tomorrow	tә'mɒ:rәu	未来|未来地
tonight	3	910	n.	今晚	沙漏	列车			ex.tonight	tә'nait	今夜
too	3	133	adv.	过于	独自	早先	too heavy		ex.too	tu:	也|太|非常
tooth	3	1854	n.	牙齿	课表	玫瑰			ex.tooth	tu:θ	啮合|将…切成齿状|爱好|装以齿|齿状物
topple	2	7503	v.	推翻	订阅	遮挡			ex.topple	'tɒpl	倒塌|摇摇欲坠|颠覆
tornado	2	6951	n.	旋风	卷轴	玫瑰			ex.tornado	tɒ:'neidәu	大雷雨|龙卷风
tournament	2	2761	n.	比赛	贝壳	沙漏			ex.tournament	'tә:nәmәnt	竞赛|联赛|锦标赛
town	3	488	n.	城镇	绿茶	水闸			ex.town	taun	城市|市|镇|闹市
train	3	1516	n.	火车	鞋跟	船票			ex.train	trein	一连串的后果|列车|受训练|对准|教育|行列|训练|锻炼|长队|顺序
transcript	3	6204	n.	抄本	食堂	鞋带			ex.transcript	'trænskript	副本|官方记录|成绩单|法院文本|记录的副本
trash	3	4408	n.	垃圾	月票	鼓槌			ex.trash	træʃ	丢弃|废物
trauma	2	4824	n.	外伤	夕阳	问号			ex.trauma	'trɒ:mә	创伤|损伤
travel	3	1081	n.	旅行	灯笼	河床			ex.travel	'trævl	使移动|游历|移动|行进|被传播|通过
treasury	2	9660	n.	国库	渔网	灯泡			ex.treasury	'treʒәri	国库券|宝库|库存|财政部|金库
tree	3	596	n.	树	年鉴	肩膀			ex.tree	tri:	DOS外部命令|把…赶上树|木料|树状物
trek	2	9100	v.	牛拉货车	涂抹颜料	通风散热			ex.trek	trek	牛车旅行|艰苦跋涉
tribune	2	29560	n.	护民官	马蹄铁	小提琴			ex.tribune	'tribju:n	公民权利保护者|军团指挥官|讲坛
trickle	2	8863	n.	滴	灯笼	样本			ex.trickle	'trikl	使小量流动|使滴|信息透露|细流|细细地流
trillion	2	5167	n.	大量	灯泡	螺帽			ex.trillion	'triljәn	兆
trip	3	962	n.	旅行	食堂	鼓槌			ex.trip	trip	使失败|使犯错|使跌倒|失误|失足|差错|摔倒|旅程|犯错|绊倒|结巴|轻快地走|远足
trophy	2	5448	n.	战利品	收音机	马蹄铁			ex.trophy	'trәufi	奖品|用战利品装饰
trouble	3	981	n.	烦恼	窗帘	石灰			ex.trouble	'trʌbl	使烦恼|动乱|困扰|困难|折磨|故障|费心|麻烦
true	3	492	adj.	真实的	脆弱的	破旧的			ex.true	tru:	准确|准确地|可靠的|忠诚的|正式的|正确的|真实|真实地|纯粹的
try	3	127	v.	尝试	撕破	退还			ex.try	trai	审判|审理|审问|提炼|考验|试|试图|试验
Tuesday	3	2348	n.	星期二	小提琴	收音机			ex.tuesday	'tju:zdi	
tumor	3	4162	n.	肿大	毛毯	讲义			ex.tumor	'tju:mә	瘤|肿块|肿瘤|肿胀|赘生物
turnout	2	8011	n.	聚集的人群	冷却装置	移动硬盘			ex.turnout	'tә:naut	产量|产额|出席者|输出
twelve	3	3218	num.	十二	第六	两百			ex.twelve	twelv	十二个
twenty	3	2086	num.	二十	六万	两亿			ex.twenty	'twenti	二十个
twice	3	1410	adv.	两次	逐步	先前			ex.twice	twais	两倍
two	3	80	num.	二	两亿	四十			ex.two	tu:	二个
ultra	2	13490	adj.	过分的	静止的	灰白的			ex.ultra	'ʌltrә	急进论者|极端主义者|极端的|过激论者
umbrella	3	5664	n.	伞	草稿	绿茶			ex.umbrella	ʌm'brelә	伞的|保护伞|包罗万象的|用伞遮掩|雨伞
uncle	3	3345	n.	叔父	肩膀	鞋带			ex.uncle	ʌŋkl	伯父|姨丈
under	3	225	prep.	在…之下	夹在中间	与…同在			ex.under	'ʌndә	下面的|从属的|低于|在下面
underdeveloped	3	16686	adj.	开发不充分的	可溶解的	不均匀的			ex.underdeveloped	.ʌndәdi'velәpt	不发达的|发育不全的
underground	3	5341	n.	地下	车灯	贝壳			ex.underground	'ʌndәgraund	在地下|地下的|地道|地铁|秘密地|秘密活动|秘密的
underlie	2	7604	v.	位于…之下	倒车入库	通风散热			ex.underlie	.ʌndә'lai	成为…的基础
understand	3	320	v.	理解	褪色	遮挡			ex.understand	.ʌndә'stænd	了解|听说|懂|懂得|认为|领会
unemployed	3	6402	adj.	失业的	斜向的	密封的			ex.unemployed	.ʌnim'plɒid	未被利用的|没有被利用的|没有被雇用的
unilateral	2	9366	adj.	单方面的	半透明的	带磁性的			ex.unilateral	.ju:ni'lætәrәl	一侧的|单侧的|单边的|片面的
unleash	2	7348	v.	解开…的皮带	涂抹颜料	剪断绳索			ex.unleash	.ʌn'li:ʃ	发出|发动
until	3	270	prep.	直到	紧靠	比着			ex.until	әn'til	在…以前|直到…时
unveil	2	6721	v.	揭开	凝结	伸展			ex.unveil	.ʌn'veil	揭幕|显露|除去…的面纱|除去面纱
up	3	50	adv.	向上	迟早	常常			ex.up	ʌp	上涨|向…的较高处|向上的|在…上面|涨的|起床的
upload	3	16624	v.	上传	伸展	旋转	upload a picture		ex.upload	'ʌp,lәud	上装|储入|加载
uprising	2	7738	n.	起义	台阶	窗帘			ex.uprising	'ʌpraiziŋ	升起|暴动
urine	2	7165	n.	小便	河床	样本			ex.urine	'juәrin	尿
us	3	113	pron.	我们	彼此	各位			ex.us	ʌs	美国
use	3	92	v.	使用	折返	打印	use a tool		ex.use	ju:s	习惯|使用价值|使用权|利用|惯常|用法|耗费|运用
vaccine	2	4173	n.	牛痘苗	调色板	收音机			ex.vaccine	'væksi:n	牛痘的|疫苗|疫苗的
vapor	3	8212	n.	汽	河床	灯笼			ex.vapor	'veipә	使蒸发|蒸发|蒸气
vegetable	3	1934	n.	蔬菜	书签	皮革			ex.vegetable	'vedʒәtәbl	无精打采之人|植物|植物的|蔬菜的
vendor	3	4625	n.	小贩	石灰	鞋带			ex.vendor	'vendә	卖主|自动售货机|计算机销售商
venue	2	5389	n.	犯罪地点	移动硬盘	跨海大桥			ex.venue	'venju:	发生地点|审判地
very	3	105	adv.	很	迟早	先前	very cold		ex.very	'veri	十足的|完全|恰好的|特有的|真正的|非常
viable	2	5049	adj.	能养活的	半透明的	带磁性的			ex.viable	'vaiәbl	有活力的|有生机的|能生长发育的
village	3	1245	n.	村庄	草原	插座			ex.village	'vilidʒ	乡村的|村庄的
visit	3	905	n.	拜访	木椅	石灰			ex.visit	'vizit	参观|游览|视察|访问|闲谈|降临
vogue	2	14657	n.	时尚	课表	插座			ex.vogue	vәug	时髦|时髦的|流行|流行的
volatile	2	6603	adj.	挥发性的	半透明的	不均匀的			ex.volatile	'vɒlәtail	不稳定的|可变的|挥发物|易失的|有翅动物|爆炸性的|轻快的|飞行的
voucher	2	7245	n.	证人	浓雾	螺帽			ex.voucher	'vautʃә	保证人|凭单|凭证|证实…的可靠性|证明者
wait	3	400	n.	等待	温度	树叶			ex.wait	weit	伺候|伺候用餐|延缓|推迟|期待|等|等候|耽搁
waive	2	10383	v.	不坚持要求	倒车入库	通风散热			ex.waive	weiv	丢弃|免除|弃权人|推迟考虑|放弃|放弃权利
wake	3	1764	v.	叫醒	抛掷	卸货			ex.wake	weik	守侯|守夜|尾迹|活跃起来|激发|痕迹|觉醒|醒来|醒着
walk	3	358	n.	走	台阶	书签			ex.walk	wɒ:k	使走|处世|护送…走|散步|散步场所|步行|竞走|行走的路程|走路|走过|遛
wall	3	571	n.	墙	玻璃	卷轴			ex.wall	wɒ:l	内壁|分界物|垣|墙壁|墙的|屏障|用墙围住|禁闭|给…建墙|背景墙
want	3	83	v.	想要	溶解	着陆			ex.want	wɒnt	希望|应该|生活困苦|缺乏|缺少|要|贫困|需要|需要的东西
warm	3	1356	adj.	暖和的	偷懒的	刺耳的			ex.warm	wɒ:m	使充满仇恨|使兴奋|使温暖|保暖物|兴奋的|取暖|变暖和|变温暖|同情|多情的|弄热|暖|暖的|温暖的|激动|激烈的|热烈的|爱好|色情的
warranty	2	9608	n.	正当理由	移动硬盘	售票窗口			ex.warranty	'wɒ:rәnti	保单|保证|保证书|担保|担保书|授权|根据
warrior	3	3607	n.	战士	玻璃	灯泡			ex.warrior	'wɒ:riә	勇士|尚武|战斗|武士|鼓吹战争的人
wary	3	6004	adj.	谨慎的	轻柔的	刺耳的			ex.wary	'wєәri	周到的|唯恐的|小心的|机警的
wash	3	2143	n.	洗	食堂	列车			ex.wash	wɒʃ	冲洗|冲积物|弄湿|洗涤|洗清|洗澡|洗的衣服|洼地|流过|漂浮|用水冲洗|粉刷|被冲蚀|镀金属薄层于
watch	3	323	n.	观察	玫瑰	玻璃			ex.watch	wɒtʃ	值班人|守侯|守护|手表|注视|照顾|监视|看|看守|观看
water	3	226	n.	水	温度	书架			ex.water	'wɒ:tә	使湿|供以水|加水|含水的|水上的|水位|水生的|水的|水面|注入水|流口水|流水|流泪|海水|给…浇水|雨水
way	3	84	n.	方法	石灰	插座	a better way		ex.way	wei	习惯|情形|方面|行业|规模|路|路线|路途|远远地|道路|非常
we	3	24	pron.	我们	彼此	两者			ex.we	wi:	
wear	3	518	n.	穿着	硬币	台阶			ex.wear	wєә	使用|使疲乏|变旧|呈现|戴|服装|消磨|渐变|渐渐消失|留|磨成|磨损|耐久|耐久性|耗损
weather	3	1614	n.	天气	帆布	树叶			ex.weather	'weðә	使受风吹雨打|使风化|侵蚀|受侵蚀|处境|气象|经受住|经受风雨|迎风的|风化
webcast	3	31393	n.	网路广播	移动硬盘	冷却装置			ex.webcast		网络广播|网络直播
website	3	4950	n.	网站	螺帽	问号			ex.website		
wed	3	9544	v.	与…结婚	倒车入库	剪断绳索			ex.wed	wed	使结合|结婚
Wednesday	3	1980	n.	星期三	小提琴	洗衣机			ex.wednesday	'wenzdi	
week	3	188	n.	星期	河床	木椅			ex.week	wi:k	周
weekend	3	1193	n.	周末	铅笔	电源			ex.weekend	'wi:kend	周末休假
weird	3	3632	adj.	怪异的	灰白的	酸甜的			ex.weird	wiәd	不可思议的|命运|符咒|超自然的|预言
welcome	3	1545	n.	欢迎	水闸	课表			ex.welcome	'welkәm	受欢迎的|可喜的|可随意的|接待|欢迎词
well	3	100	adv.	好	始终	早先	do well in class		ex.well	wel	井|健康的|好啦|好意地|完全|很|很好地|恰当的|泉水|涌出|源泉|良好的|适宜的|适当地
well-being	3		adj.	安宁的	加厚的	斜向的			ex.well-being	'welbiiŋ	康乐的
well-off	3		adj.	境遇好的	折叠式的	不均匀的			ex.well-off		手头宽裕的
west	3	665	n.	西方	皮革	闪电			ex.west	west	向西|向西的|在西方|自西方|西方的|西部
wet	3	2471	n.	湿气	工资	贝壳			ex.wet	wet	下雨的|使…湿|反对禁酒的|变湿|搞错的|水分|湿的|潮湿|潮的|雨天
what	3	34	pron.	什么	它们	两者			ex.what	hwɒt	什么的|到什么程度|多么|怎么
when	3	57	conj.	当…时	因而	尽管			ex.when	hwen	什么时侯|什么时候|何时|当…的时候|时间
where	3	169	adv.	在哪里	仓促地	快速地			ex.where	hwєә	哪里|地点
whereabouts	2	11164	n.	下落	鼓槌	船票			ex.whereabouts	'hwєәrә.bauts	在何处|所在之处
whether	3	321	conj.	是否	例如	同时			ex.whether	'hweðә	不论|两个中的哪一个
which	3	58	pron.	哪一个	每一样	有些人	which is yours		ex.which	hwitʃ	那一个
while	3	153	conj.	当…时	因为	只要	listen while walking		ex.while	hwail	一会儿|当…的时候|时间|消磨|虽然
white	3	301	n.	白色	硬币	帆布			ex.white	hwait	幸运的|洁白|白种人|白种的|白色的|眼白|空白的|纯洁的|苍白的|蛋白
who	3	38	pron.	谁	各位	你们			ex.who	hu:	
wholesale	2	7240	n.	批发	鞋带	沙漏			ex.wholesale	'hәulseil	大规模|大规模的|批发的|照批发方式|经营批发业
whom	3	1018	pron.	谁	各位	两者			ex.whom	hu:m	
whose	3	527	pron.	谁的	它们	我的			ex.whose	hu:z	
why	3	158	adv.	为什么	仓促地	横向地			ex.why	hwai	原因|理由
wide	3	940	adj.	宽的	耐热	干燥			ex.wide	waid	一般的|大千世界|宽阔的|广泛地|广泛的|广阔地|广阔的|普遍的|遍及各处地
wife	3	466	n.	妻子	窗框	皮革			ex.wife	waif	太太|夫人|已婚妇女
wilderness	3	3718	n.	荒野	鼓槌	卷轴			ex.wilderness	'wildәnis	大量|荒地
wildlife	3	3859	n.	野生动植物	冷却装置	售票窗口			ex.wildlife	'waildlaif	
will	3	48	aux.	将会	曾经	想要	it will rain		ex.will	wil	下决心|决心|决意|将|干劲|必须|意向|意志|意愿|愿意|用意志的力量驱使|立遗嘱|遗嘱
willpower	3	19800	n.	毅力	沙漏	夕阳			ex.willpower	'wilpauә	意志力
wind	3	1092	n.	风	树叶	浓雾			ex.wind	wind	上发条|使喘气|使弯曲|使迂回|使通风|包|卷曲|卷绕|吊起|吹号角|吹响号角|呼吸|嗅出|嗅出猎物|弯曲|气味|气息|空谈|绞起|缠绕|蜿蜒|趋势|迂回|风声
window	3	607	n.	窗户	草稿	课表			ex.window	'windәu	窗口|窗子|给…开窗
winter	3	1244	n.	冬季	座垫	窗框			ex.winter	'wintә	使度过冬天|冬天的|萧条期|衰退期|过冬
wish	3	1055	n.	希望	书签	渔网			ex.wish	wiʃ	命令|想要|愿|愿望|祝愿|请求
witch	2	5294	n.	巫婆	沙漏	食堂			ex.witch	witʃ	女巫|施巫术|迷惑
with	3	16	prep.	和…一起	与…同在	位于上方	walk with me		ex.with	wið	以|和…在一起|由于
without	3	218	prep.	没有	靠近	绕过			ex.without	wi'ðaut	不|在…之外|在外面|外部|外面|户外
woman	3	111	n.	女人	食堂	年鉴			ex.woman	'wumәn	使成女人腔|女仆|女性的|女用的|妇女|妇女的|贬称…为女人
word	3	244	n.	单词	台阶	鼓槌	learn a new word		ex.word	wә:d	命令|字|消息|用言辞表达|词|话|诺言
work	3	117	v.	工作	眨眼	分装	work at a school		ex.work	wә:k	产品|作品|使工作|使用|使转动|使逐渐变得|做|功|劳动|工程|开动|成果|经营|职业|行为|被加工|起作用|运转|造成
workforce	3	6617	n.	劳动力	马蹄铁	截面图			ex.workforce		工人总数|职工总数
workout	3	4403	n.	试验	肩膀	月票			ex.workout	'wә:kaut	试用|锻炼
world	3	123	n.	世界	灯泡	索道			ex.world	wә:ld	万物|世事|世人|世故|人间|地球|大量|宇宙|社会生活|领域
worry	3	970	n.	担心	书签	样本			ex.worry	'wʌri	使烦恼|使焦虑|使苦恼|困扰|忧虑|折磨|撕咬|烦恼|苦恼
worth	3	1353	n.	价值	铅笔	草原			ex.worth	wә:θ	值…的|值得的|财产
would	3	41	aux.	会	必须	应当	would be fine		ex.would	wud	将|愿意
write	3	228	v.	书写	排队	凝结			ex.write	rait	书写器|作曲|写|写作|写信|写信给|写字|写满|著述
wrong	3	655	adj.	错误的	结实的	刺耳的			ex.wrong	rɒŋ	不正当的|失常的|错误地
year	3	54	n.	年	样本	树叶			ex.year	jiә	年度|年龄
yellow	3	1665	n.	黄色	索道	水闸			ex.yellow	'jelәu	黄色的
yes	3	258	adv.	是	悄声	始终			ex.yes	jes	同意
yesterday	3	1505	n.	昨天	车灯	船票			ex.yesterday	'jestәdi	
yet	3	275	adv.	还	斜着	至今			ex.yet	jet	仍然|尚|已经|然而
yoga	3	7878	n.	瑜珈	螺帽	课表			ex.yoga	'jәugә	
yoghurt	3	43601	n.	酸乳	石灰	卷轴			ex.yoghurt	'jәugә:t	酸奶
you	3	14	pron.	你	谁	各位			ex.you	ju:	你们
young	3	234	adj.	年轻的	沉重的	脆弱的			ex.young	jʌŋ	崽|幼小动物|无经验的|朝气蓬勃的|青年们
your	3	69	pron.	你的	各位	两者			ex.your	juә	你们的
yours	3	3156	pron.	你的	两者	各位			ex.yours	juәz	你们的
yourself	3	915	pron.	你自己	有些人	每一样			ex.yourself	juә'self	
zero	3	4886	n.	零	书签	皮革			ex.zero	'ziәrәu	乌有|对作协调校正|无|最低点|没有的|调零|零度|零点|零的
zigzag	2	17582	n.	曲折线条	移动硬盘	跨海大桥			ex.zigzag	'zigzæg	Z字形道路|之字形地|之字形的|使成之字形|使曲折进行|弯曲地走路|成之字形|成锯齿形地|曲折地|曲折的|锯齿形的
zip	2	8896	n.	尖啸声	小提琴	洗衣机			ex.zip	zip	使增加活力|嘘嘘地响|拉|拉拉链|拉链|有力而迅速地行动|活力|给…以速度
zoo	3	6286	n.	动物园	马蹄铁	截面图			ex.zoo	zu:	
zoology	3	21773	n.	动物学	收音机	小提琴			ex.zoology	zәu'ɒlәdʒi	动物区系
zoom	2	8608	n.	急速上升	售票窗口	冷却装置			ex.zoom	zu:m	使摄象机移动|变焦摄影|嗡嗡声|摄象机移动|猛增|缩放`;
function levelsFor(mask: number): Word['levels'] {
  return mask===3 ? ['4','6'] : mask===1 ? ['4'] : ['6'];
}
function decodeRow(row: string): Word {
  const [word,mask,n,pos,meaning,a,b,question,historical,explicitId,phonetic,otherGlosses] = row.split('\t');
  return {id:explicitId || 'ec.'+word.toLowerCase(),word,pos,meaning,levels:levelsFor(Number(mask)),
    options:[a,b],rank:Number(n)||UNRANKED,generated:true,cue:question || word+' · '+pos,
    ...(question?{question}:{}),...(phonetic?{phonetic}:{}),...(otherGlosses?{otherGlosses:otherGlosses.split('|')}:{}),...(historical?{aliases:historical.split('|')}:{}),
    ...(explicitId?{supplement:true}:{})};
}
// This isolated overlay is empty when the independently licensed source is omitted.
const examData = new Map(EXAM_DATA.split('\n').filter(Boolean).map(line=>{
  const [key,mask,r,n,extra] = line.split('\t');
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
export const WORDS: Word[] = [...CURATED,...TABLE.split('\n').map(decodeRow),
  ...EXAM_ADDITIONS.split('\n').filter(Boolean).map(decodeRow)].map(addExamInfo)
  .sort((a,b)=>a.rank-b.rank || Number(!!a.generated)-Number(!!b.generated)
  || (a.id===b.id?0:a.id<b.id?-1:1));
