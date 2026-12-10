export interface MythItem {
  id: string;
  myth: string;
  verdict: '错误做法' | '高危误区' | '循证纠偏';
  truthTitle: string;
  explanation: string;
  correctAction: string;
}

export interface RedFlagCategory {
  id: string;
  group: string;
  subtitle: string;
  items: {
    sign: string;
    detail: string;
    urgency: '立即120/急诊' | '尽快当日就医';
  }[];
}

export interface CabinetItem {
  id: string;
  name: string;
  category: string;
  purpose: string;
  tip: string;
}

export const MYTHS: MythItem[] = [
  {
    id: 'antibiotics-for-cold',
    myth: '“感冒发烧、喉咙痛或咳黄痰，吃点阿莫西林/头孢好得更快”',
    verdict: '高危误区',
    truthTitle: '超过 90% 的急性上呼吸道感染由病毒引起，抗生素对病毒完全无效',
    explanation:
      '阿莫西林、头孢菌素仅针对细菌细胞壁起效，不仅杀不死鼻病毒、流感病毒或新冠病毒，也对无细胞壁的肺炎支原体无效。恢复期出现黄脓痰往往是白细胞吞噬病毒后崩解的颜色变化，并不等同于细菌感染。',
    correctAction: '仅当医生通过血常规、链球菌快检或影像学明确诊断细菌/支原体感染后，才按处方足疗程使用对应抗菌药。',
  },
  {
    id: 'compound-overlap',
    myth: '“999感冒灵是中药，配一片泰诺林或白加黑一起吃，退烧快还不冲突”',
    verdict: '高危误区',
    truthTitle: '绝大多数中西复方感冒药均含西药对乙酰氨基酚，叠加服药是急性药物性肝损伤头号元凶',
    explanation:
      '每袋 999 感冒灵含 200mg 对乙酰氨基酚，每片泰诺/白加黑含 325mg，每粒感康含 250mg。如果再叠加单方泰诺林（500mg），极易在不知情中突破成人单日安全上限，诱发严重肝衰竭。',
    correctAction: '服药前务必核对包装盒【成份】栏，确保所有正在服用的药物中仅有一种含有对乙酰氨基酚。',
  },
  {
    id: 'sweat-it-out',
    myth: '“发烧了盖厚被子捂出一身汗，烧就能退下来”',
    verdict: '错误做法',
    truthTitle: '捂汗会阻碍体表散热，可能导致高热惊厥、脱水甚至婴幼儿“捂热综合征”',
    explanation:
      '发热时的寒战发抖是体温调定点上移、机体产热的表现；进入退热期后皮肤血管扩张自然出汗才是结果，而非“捂汗”导致退烧。强行厚盖会令核心体温持续飙升。',
    correctAction: '寒战期可适度保暖至不发抖，体温升至高峰后应减少盖被、穿轻薄透气衣物、保持室内空气流通并及时补水。',
  },
  {
    id: 'alcohol-rub',
    myth: '“高烧不退用白酒或医用酒精擦手心、脚心和腋下物理降温”',
    verdict: '高危误区',
    truthTitle: '酒精可经发烧扩张的皮肤毛细血管吸收中毒，儿童尤其致命',
    explanation:
      '酒精快速蒸发带来的骤冷会引起皮肤血管剧烈收缩与寒战，反而减少深层散热；更危险的是酒精可通过皮肤渗透及呼吸道吸入导致儿童酒精中毒、低血糖甚至昏迷。',
    correctAction: '彻底淘汰酒精擦浴和冰水擦浴。退热首选循证退烧药（对乙酰氨基酚或布洛芬），辅助以舒适室温与温水补液。',
  },
  {
    id: 'alternating-antipyretics',
    myth: '“布洛芬和对乙酰氨基酚交替吃，退烧更彻底”',
    verdict: '循证纠偏',
    truthTitle: 'WHO 与国内外儿科指南均不推荐常规交替或联合使用两种退烧药',
    explanation:
      '两种药的给药间隔（4–6h vs 6–8h）与剂量换算不同，交替使用极易在疲劳照护中算错剂量导致过量中毒，且增加肝肾双重负荷。退烧的核心目的是让患者更舒适，而非把体温强压到 36.5℃。',
    correctAction: '选定一种安全合适的退烧药按规范间隔使用；若持续高热难退或精神极差，应及时就医查明病因而非自行加药。',
  },
  {
    id: 'iv-drip-faster',
    myth: '“去诊所打点滴（输液）比口服吃药好得快一倍”',
    verdict: '循证纠偏',
    truthTitle: '单纯病毒性感冒或轻症流感输液既不能缩短病程，反而增加输液反应与耐药风险',
    explanation:
      '“能口服不肌注，能肌注不输液”是全球公认的临床用药原则。许多“见效快”的输液往往违规混入了地塞米松（激素）掩盖症状，或不必要的广谱抗生素，掩盖病情且损害免疫与血管。',
    correctAction: '仅当患者严重呕吐无法进食进水、明显脱水、或确诊重症细菌性肺炎需静脉抗菌治疗时，才需要输液。',
  },
];

export const RED_FLAG_CATEGORIES: RedFlagCategory[] = [
  {
    id: 'adult-red',
    group: '成人与老人急诊红线',
    subtitle: '出现以下任意一条，请立即前往医院急诊或拨打 120',
    items: [
      {
        sign: '呼吸困难或血氧下降',
        detail: '静息状态下指夹血氧饱和度 SpO₂ ≤ 93%，呼吸频率 ≥ 30 次/分，说话不成句或口唇发绀。',
        urgency: '立即120/急诊',
      },
      {
        sign: '胸痛、胸闷或心悸晕厥',
        detail: '持续性胸骨后压榨痛、呼吸时刺痛、静息心率显著异常或眼前发黑（警惕病毒性心肌炎、肺栓塞）。',
        urgency: '立即120/急诊',
      },
      {
        sign: '咽喉急症征象',
        detail: '剧烈咽痛伴流口水、吞咽完全受阻、声音含糊如口含热物或吸气费力（高度警惕致命急性会厌炎）。',
        urgency: '立即120/急诊',
      },
      {
        sign: '神经系统异常或持续高热不退',
        detail: '意识模糊、嗜睡叫不醒、剧烈头痛伴喷射呕吐/颈项强直；或退烧药后高热持续超过 72 小时无下降趋势。',
        urgency: '尽快当日就医',
      },
      {
        sign: '症状“二次反跳恶化”',
        detail: '感冒或流感好转 1–2 天后突然再次高热、咳大量铁锈色/黄绿脓痰（警惕继发细菌性肺炎）。',
        urgency: '尽快当日就医',
      },
    ],
  },
  {
    id: 'pediatric-red',
    group: '婴幼儿与儿童急诊红线',
    subtitle: '儿童病情变化迅速，以“精神状态与呼吸形态”为最高优先级判断',
    items: [
      {
        sign: '未满 3 月龄婴儿发热',
        detail: '只要体温 ≥ 38.0℃，无论精神看起来多好，必须立刻医院面诊排查严重细菌感染！',
        urgency: '立即120/急诊',
      },
      {
        sign: '呼吸窘迫与“三凹征”',
        detail: '吸气时锁骨上窝、胸骨上窝或肋间隙明显凹陷，鼻翼扇动、点头样呼吸或呼吸极快（<1岁>50次/分，1–5岁>40次/分）。',
        urgency: '立即120/急诊',
      },
      {
        sign: '热性惊厥或精神萎靡',
        detail: '抽搐发作超过 5 分钟、24 小时内反复抽搐、退烧后依然萎靡嗜睡、极度烦躁哭闹无法安抚。',
        urgency: '立即120/急诊',
      },
      {
        sign: '犬吠样咳嗽与吸气喉鸣',
        detail: '咳嗽声如小狗叫、声音嘶哑伴吸气时高调哮鸣声，为小儿急性喉炎气道梗阻预警。',
        urgency: '立即120/急诊',
      },
      {
        sign: '明显脱水或皮肤瘀点',
        detail: '超过 6–8 小时无排尿、哭时无泪、口唇干裂眼窝凹陷；或皮肤出现按压不褪色的出血性紫癜皮疹。',
        urgency: '尽快当日就医',
      },
    ],
  },
];

export const HOME_CABINET_CHECKLIST: CabinetItem[] = [
  {
    id: 'cab-thermometer',
    name: '电子体温计 / 经校准耳温枪',
    category: '监测设备',
    purpose: '准确追踪体温曲线（淘汰易碎水银体温计）',
    tip: '耳温枪测量时需轻拉耳廓使耳道变直。',
  },
  {
    id: 'cab-oximeter',
    name: '指夹式脉搏血氧仪',
    category: '监测设备',
    purpose: '有老人、慢肺病或婴幼儿家庭必备，实时监测 SpO₂ 与心率',
    tip: '正常值 95%–100%，持续 ≤93% 需急诊。',
  },
  {
    id: 'cab-acetaminophen',
    name: '单方对乙酰氨基酚（成人片/儿童滴剂）',
    category: '核心单方药',
    purpose: '一线退热镇痛，孕妇/胃病/脱水时首选',
    tip: '每盒标注清楚规格浓度，远离复方药混放。',
  },
  {
    id: 'cab-ibuprofen',
    name: '单方布洛芬（成人缓释/儿童混悬液）',
    category: '核心单方药',
    purpose: '强效退热与缓解流感全身酸痛、咽痛',
    tip: '儿童需满 6 月龄且无明显脱水时使用。',
  },
  {
    id: 'cab-saline',
    name: '生理性海盐水鼻喷雾 + 洗鼻盐',
    category: '鼻咽护理',
    purpose: '全年龄段安全通鼻、减少病毒载量与冲刷鼻涕',
    tip: '洗鼻务必用凉白开或蒸馏水配制。',
  },
  {
    id: 'cab-oxymetazoline',
    name: '羟甲唑啉鼻喷雾剂（成人0.05%）',
    category: '鼻咽护理',
    purpose: '夜间重度鼻塞救急通气',
    tip: '盒面醒目标注“连用不超 3–5 天”。',
  },
  {
    id: 'cab-antihistamine',
    name: '二代抗组胺药（氯雷他定或西替利嗪）',
    category: '鼻咽护理',
    purpose: '应对清涕喷嚏与过敏性鼻炎，不嗜睡',
    tip: '与感冒清涕及换季过敏均可备。',
  },
  {
    id: 'cab-mucolytic',
    name: '单方祛痰药（氨溴索或乙酰半胱氨酸）',
    category: '气道排痰',
    purpose: '稀释黏稠黄痰/白痰，促进排痰',
    tip: '乙酰半胱氨酸需用 ≤40℃ 温水冲泡。',
  },
  {
    id: 'cab-ors',
    name: '口服补液盐 III（ORS III）',
    category: '补液支持',
    purpose: '高热大汗、呕吐腹泻时科学防脱水',
    tip: '1 袋严格兑 250mL 温水，少量多次饮用。',
  },
  {
    id: 'cab-antigen',
    name: '甲乙流 / 新冠多联抗原自测试纸',
    category: '快速筛查',
    purpose: '发病 48 小时内快速锁定流感，抓住抗病毒窗口',
    tip: '阴性但症状极典型时，隔 24 小时可复测或医院查核酸。',
  },
];
