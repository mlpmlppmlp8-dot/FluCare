export type PatientGroup = 'adult' | 'child' | 'pregnant' | 'elderly';

export interface PatientGroupInfo {
  id: PatientGroup;
  label: string;
  subtitle: string;
  corePrinciples: string[];
  bannedOrCautionDrugIds: string[];
  specificAlerts: Record<string, string>;
}

export interface SymptomOption {
  id: string;
  label: string;
  clinicalTerm: string;
  group: '全身症状' | '鼻咽症状' | '下气道症状' | '特殊警示';
  description: string;
  primaryDrugIds: string[];
  secondaryDrugIds: string[];
  nonDrugCare: string[];
  warningNote?: string;
}

export const PATIENT_GROUPS: PatientGroupInfo[] = [
  {
    id: 'adult',
    label: '健康成人',
    subtitle: '18–64岁无重大基础病',
    corePrinciples: [
      '遵循“单一症状选单一成分”原则，尽量避免成分重叠的复方感冒药。',
      '退热药选择对乙酰氨基酚或布洛芬其一即可，不建议常规交替使用。',
      '若发病48小时内突发39℃高热伴全身酸痛，优先排查甲/乙流并咨询抗病毒处方。',
    ],
    bannedOrCautionDrugIds: [],
    specificAlerts: {},
  },
  {
    id: 'child',
    label: '儿童与婴幼儿',
    subtitle: '严格按体重公斤数给药',
    corePrinciples: [
      '3月龄以下婴儿只要发热（≥38.0℃）必须立刻就医，切勿自行喂药。',
      '退热唯一循证推荐：≥3月龄选对乙酰氨基酚，≥6月龄可选布洛芬；严禁阿司匹林与尼美舒利。',
      '6岁以下儿童不推荐常规使用复方感冒药及中枢镇咳药（右美沙芬/可待因）。',
      '1岁以下婴儿严禁食用蜂蜜；1岁以上夜间干咳可用 2.5–5mL 纯蜂蜜安全舒缓。',
    ],
    bannedOrCautionDrugIds: [
      'aspirin-effervescent',
      'loxoprofen',
      'dextromethorphan',
      'tylenol-compound',
      'baijiahei',
      'gankang',
      '999-ganmaoling',
      'doxycycline',
      'cydiodine',
    ],
    specificAlerts: {
      'aspirin-effervescent': '18岁以下儿童病毒发热绝对禁用，存在致命瑞氏综合征风险。',
      dextromethorphan: '低龄儿童禁止自行使用中枢镇咳药，请改用气道湿化或蜂蜜（>1岁）。',
      'honey-care': '仅限 ≥1 岁儿童使用！未满 12 月龄婴儿严禁食用蜂蜜。',
      oxymetazoline: '6岁以下禁用成人0.05%浓度；婴幼儿鼻塞请用生理性海盐水。',
      doxycycline: '8岁以下儿童禁用（牙釉质染色风险），需由儿科医师评估。',
    },
  },
  {
    id: 'pregnant',
    label: '孕期 / 哺乳期',
    subtitle: '严控致畸与泌乳风险',
    corePrinciples: [
      '退热镇痛首选单方【对乙酰氨基酚】（最低有效剂量短期使用）；孕20周后尤其孕晚期严禁布洛芬等NSAIDs。',
      '鼻塞咽痛首选物理方案：生理性海盐水洗鼻 + 温淡盐水漱口 + 充分补液休息。',
      '确诊甲/乙流时，【奥司他韦】为孕产妇一线抗病毒首选（获益远大于风险），避免玛巴洛沙韦。',
      '严禁使用含碘含片（华素片）、金刚烷胺复方（感康）、伪麻黄碱复方（泰诺/白加黑）及多西环素。',
    ],
    bannedOrCautionDrugIds: [
      'ibuprofen',
      'loxoprofen',
      'aspirin-effervescent',
      'baloxavir',
      'dextromethorphan',
      'cydiodine',
      'doxycycline',
      'tylenol-compound',
      'baijiahei',
      'gankang',
      '999-ganmaoling',
    ],
    specificAlerts: {
      ibuprofen: '孕20周后尤其孕晚期绝对禁用（致胎儿动脉导管早闭）；哺乳期短期使用安全。',
      cydiodine: '孕期及哺乳期禁用含碘制剂，可能干扰胎儿/婴儿甲状腺功能。',
      baloxavir: '孕期安全数据不足，确诊流感优先选奥司他韦。',
      oxymetazoline: '优先用生理海盐水；避免长期或高频使用血管收缩剂。',
    },
  },
  {
    id: 'elderly',
    label: '老人 / 慢病患者',
    subtitle: '≥65岁或伴高血压/心肾肝病',
    corePrinciples: [
      '高血压、冠心病患者严禁随意服用含【伪麻黄碱】的复方感冒药（泰诺、白加黑等），可致血压骤升与心律失常。',
      '慢性肾病、消化道溃疡、长期服阿司匹林/抗凝药人群，退热优先选【对乙酰氨基酚】避开布洛芬。',
      '老年人感染流感或新冠重症风险高，建议尽早核酸/抗原确诊，评估 48h 流感抗病毒或 5 天内新冠抗病毒治疗，并每日监测血氧（SpO₂）。',
      '避免一代抗组胺药（氯苯那敏/苯海拉明），以防嗜睡跌倒、认知模糊及前列腺增生排尿困难。',
    ],
    bannedOrCautionDrugIds: [
      'ibuprofen',
      'loxoprofen',
      'aspirin-effervescent',
      'chlorpheniramine',
      'tylenol-compound',
      'baijiahei',
      'gankang',
    ],
    specificAlerts: {
      ibuprofen: '合并肾病、心衰、胃溃疡或正服用抗凝/降压药的老人慎用或禁用，优选对乙酰氨基酚。',
      chlorpheniramine: '老年人易引起抗胆碱能副作用（尿潴留、谵妄、跌倒），建议改用二代抗组胺药（氯雷他定）。',
      paxlovid: '合用慢病药物（他汀/抗凝/降压药）前，必须经临床医生或药师逐一核查药物相互作用！',
    },
  },
];

export const SYMPTOMS: SymptomOption[] = [
  {
    id: 'fever',
    label: '发热 / 高热不适',
    clinicalTerm: '体温 ≥38.5℃ 或发热伴明显难受',
    group: '全身症状',
    description: '退热药的核心目标是改善不适感而非强行降至36.5℃。仅选用一种单方退热药即可。',
    primaryDrugIds: ['acetaminophen', 'ibuprofen'],
    secondaryDrugIds: ['loxoprofen', 'ors-electrolyte'],
    nonDrugCare: ['松解衣物利于散热（严禁捂汗）', '每小时小口补充温水或口服补液盐', '严禁酒精或冰水擦浴'],
  },
  {
    id: 'body-ache',
    label: '全身酸痛 / 头痛',
    clinicalTerm: '肌痛、关节酸痛、眼眶痛',
    group: '全身症状',
    description: '常见于甲流、乙流及新冠急性期，由免疫细胞释放大量炎性细胞因子所致。',
    primaryDrugIds: ['ibuprofen', 'acetaminophen'],
    secondaryDrugIds: ['loxoprofen'],
    nonDrugCare: ['卧床充分休息，避免带病运动（防病毒性心肌炎）', '温热毛巾敷额头或颈肩舒缓'],
  },
  {
    id: 'flu-48h',
    label: '发病≤48h疑似甲/乙流',
    clinicalTerm: '突发高热寒战 / 抗原阳性 / 密接史',
    group: '特殊警示',
    description: '发病48小时内是抗流感病毒的黄金窗口，越早启动排毒清除越快、重症率越低。',
    primaryDrugIds: ['oseltamivir', 'baloxavir'],
    secondaryDrugIds: ['acetaminophen', 'ibuprofen'],
    nonDrugCare: ['先做流感抗原或核酸明确病原', '抗病毒药为处方药，凭检查结果遵医嘱开具', '居家隔离佩戴口罩保护家人'],
    warningNote: '切勿用“感康（金刚烷胺）”或“阿莫西林/头孢”来治疗流感，前者已耐药，后者对病毒无效。',
  },
  {
    id: 'nasal-congestion',
    label: '鼻塞（通气困难）',
    clinicalTerm: '鼻黏膜血管充血水肿',
    group: '鼻咽症状',
    description: '区分急性病毒性鼻塞与迁延过敏性鼻塞；局部喷雾起效最快且全身副作用远小于口服复方药。',
    primaryDrugIds: ['saline-spray', 'oxymetazoline'],
    secondaryDrugIds: ['mometasone-nasal'],
    nonDrugCare: ['温热生理海盐水冲洗或喷雾', '洗温水澡吸入水蒸气短暂通气', '睡前垫高枕头 15° 减轻鼻甲充血'],
    warningNote: '羟甲唑啉喷雾连续使用严禁超过 3–5 天，防止药物性反跳鼻塞！',
  },
  {
    id: 'runny-nose',
    label: '流清涕 / 频繁喷嚏',
    clinicalTerm: '浆液性鼻漏、卡他症状',
    group: '鼻咽症状',
    description: '感冒前2–3天最突出；白天选不犯困的二代抗组胺药，夜间严重水样涕可用生理盐水冲洗或谨慎短期用一代药。',
    primaryDrugIds: ['saline-spray', 'loratadine', 'cetirizine'],
    secondaryDrugIds: ['chlorpheniramine'],
    nonDrugCare: ['轻柔单侧擤鼻（勿双侧同时用力，防诱发中耳炎）', '鼻周涂抹凡士林防反复擦拭破皮'],
  },
  {
    id: 'sore-throat',
    label: '咽痛 / 吞咽痛',
    clinicalTerm: '急性咽炎、“刀片嗓”',
    group: '鼻咽症状',
    description: '80%以上急性咽痛为病毒引起，不需要抗生素；剧烈咽痛可联合局部舒缓与全身解热镇痛药。',
    primaryDrugIds: ['salt-gargle', 'acetaminophen', 'ibuprofen'],
    secondaryDrugIds: ['cydiodine', 'honey-care'],
    nonDrugCare: ['温淡盐水仰头深部漱口（每日4–6次）', '小口饮用温凉水或冰凉酸奶减轻黏膜灼烧感', '室内保持45%–55%湿度'],
    warningNote: '若高热+剧烈咽痛+扁桃体脓点且完全无咳嗽流涕，需就医做链球菌快检排除细菌性扁桃体炎。',
  },
  {
    id: 'dry-cough',
    label: '干咳（无痰呛咳）',
    clinicalTerm: '气道高反应性刺激性干咳',
    group: '下气道症状',
    description: '感染后气道黏膜神经末梢暴露，冷空气或夜间平卧易触发阵发性干咳。',
    primaryDrugIds: ['honey-care', 'dextromethorphan'],
    secondaryDrugIds: ['saline-spray'],
    nonDrugCare: ['睡前1茶匙纯蜂蜜（仅限>1岁）', '卧室使用纯净水加湿器至50%湿度', '外出佩戴口罩阻隔冷空气刺激'],
    warningNote: '若阵发性剧烈干咳伴持续高热>3天，务必就医排查肺炎支原体感染！',
  },
  {
    id: 'wet-cough',
    label: '湿咳（黄脓痰/白黏痰）',
    clinicalTerm: '下呼吸道黏液分泌亢进',
    group: '下气道症状',
    description: '有痰咳嗽的核心是“化痰排痰”而非强行止咳！切勿单纯看黄痰就自行吃抗生素（病毒恢复期免疫细胞崩解也会产生黄痰）。',
    primaryDrugIds: ['ambroxol', 'acetylcysteine'],
    secondaryDrugIds: ['guaifenesin'],
    nonDrugCare: ['每日饮足温水（最佳天然化痰剂）', '空心掌自下而上轻拍背部辅助排痰', '避免与强效中枢镇咳药同服'],
  },
  {
    id: 'hoarseness',
    label: '声音嘶哑 / 失声',
    clinicalTerm: '急性喉炎、声带水肿',
    group: '鼻咽症状',
    description: '病毒累及声带所致，最核心的治疗是“绝对休声”与湿化，药物仅为辅助。',
    primaryDrugIds: ['salt-gargle'],
    secondaryDrugIds: ['ibuprofen', 'cydiodine'],
    nonDrugCare: ['绝对少说话，且严禁“小声说悄悄话”（气声比正常说话更摩擦声带）', '吸入温热生理盐水雾化或水蒸气'],
    warningNote: '儿童若出现“犬吠样咳嗽”伴吸气性喉鸣，为急性喉炎急症，需立即医院急诊！',
  },
  {
    id: 'allergy-itch',
    label: '鼻痒眼痒（疑似过敏）',
    clinicalTerm: '变应性鼻炎鉴别项',
    group: '鼻咽症状',
    description: '无发热、无全身酸痛，但突发阵发连环喷嚏、清水鼻涕、鼻眼发痒且超7–10天不愈，多为过敏性鼻炎而非感冒。',
    primaryDrugIds: ['loratadine', 'cetirizine', 'mometasone-nasal'],
    secondaryDrugIds: ['saline-spray'],
    nonDrugCare: ['脱离花粉/尘螨/宠物皮屑等过敏原', '外出归来生理盐水洗鼻冲走过敏原'],
  },
  {
    id: 'gi-upset',
    label: '伴恶心 / 腹泻 / 脱水感',
    clinicalTerm: '乙流或新冠胃肠型表现',
    group: '全身症状',
    description: '部分乙流、新冠患者伴随胃肠症状；脱水状态下慎用布洛芬以保护肾脏，首要任务是精准补液。',
    primaryDrugIds: ['ors-electrolyte', 'acetaminophen'],
    secondaryDrugIds: [],
    nonDrugCare: ['口服补液盐 III 少量多次频服', '清淡易消化饮食（粥、面条、香蕉），暂避高油高糖牛奶'],
    warningNote: '明显脱水时退热首选对乙酰氨基酚，避开布洛芬等 NSAIDs 降低肾损伤风险。',
  },
  {
    id: 'fatigue',
    label: '明显乏力 / 恢复期倦怠',
    clinicalTerm: '感染后免疫消耗与恢复期',
    group: '全身症状',
    description: '甲流或新冠退烧后，免疫系统修复仍需 1–2 周。切忌退烧当天即剧烈跑步、健身或熬夜加班。',
    primaryDrugIds: ['vitamin-d-zinc', 'ors-electrolyte'],
    secondaryDrugIds: [],
    nonDrugCare: ['保证高质量睡眠与优质蛋白质摄入', '退烧后至少 1–2 周循序渐进恢复运动，警惕心悸胸闷（排除心肌炎）'],
  },
];
