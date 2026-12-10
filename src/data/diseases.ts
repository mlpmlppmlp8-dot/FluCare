export interface DayPoint {
  day: number;
  label: string;
  temp: number; // °C
  symptomScore: number; // 0-100
  viralLoad: number; // 0-100
  phase: string;
  note: string;
}

export interface DiseaseProfile {
  id: string;
  name: string;
  englishName: string;
  pathogenType: '病毒' | '非典型病原体' | '细菌' | '免疫过敏';
  pathogens: string;
  onsetSpeed: string;
  incubation: string;
  feverProfile: string;
  peakFever: string;
  contagiousWindow: string;
  typicalDuration: string;
  hallmarkSymptoms: string[];
  secondarySymptoms: string[];
  diagnosticTest: string;
  specificTreatment: string;
  antibioticNeeded: '不需要（无效）' | '仅限确诊后处方使用' | '一般不需要';
  highRiskGroups: string;
  clinicalSummary: string;
  accentColor: string;
  curve: DayPoint[];
}

export const DISEASES: DiseaseProfile[] = [
  {
    id: 'common-cold',
    name: '普通感冒',
    englishName: 'Common Cold',
    pathogenType: '病毒',
    pathogens: '鼻病毒（最常见，占30%–50%）、普通冠状病毒、副流感病毒、腺病毒等',
    onsetSpeed: '渐进起病（1–2天逐步加重）',
    incubation: '1 – 3 天',
    feverProfile: '不发热或低热（多 < 38.0℃）',
    peakFever: '37.2 – 37.8℃',
    contagiousWindow: '发病前1天至发病后3–5天',
    typicalDuration: '5 – 7 天自愈（咳嗽可能迁延至10–14天）',
    hallmarkSymptoms: ['鼻塞、流清涕（后期转黏稠）', '频繁打喷嚏', '轻度咽干或咽痒', '轻度咳嗽'],
    secondarySymptoms: ['偶有轻微头痛或低热', '全身酸痛极少且轻微'],
    diagnosticTest: '临床症状判断即可，通常无需实验室病原学检测',
    specificTreatment: '无特效抗病毒药；核心策略为对症缓解 + 充分休息补液',
    antibioticNeeded: '不需要（无效）',
    highRiskGroups: '全人群普遍易感，并发症极少；哮喘/慢阻肺患者可能诱发急性加重',
    clinicalSummary:
      '上呼吸道局限性病毒感染，全身中毒症状极轻。重点在于缓解鼻塞、流涕与咽部不适，严禁滥用抗生素或重复叠加复方感冒药。',
    accentColor: '#0D9488',
    curve: [
      { day: 1, label: 'D1', temp: 37.0, symptomScore: 25, viralLoad: 40, phase: '前驱期', note: '咽部干痒、偶发喷嚏' },
      { day: 2, label: 'D2', temp: 37.4, symptomScore: 55, viralLoad: 78, phase: '急性期', note: '流清涕、鼻塞加重、轻微乏力' },
      { day: 3, label: 'D3', temp: 37.5, symptomScore: 72, viralLoad: 85, phase: '高峰期', note: '鼻塞最明显，伴轻度咳嗽' },
      { day: 4, label: 'D4', temp: 37.2, symptomScore: 60, viralLoad: 68, phase: '平台期', note: '鼻涕变稠，咽部不适缓解' },
      { day: 5, label: 'D5', temp: 36.9, symptomScore: 42, viralLoad: 45, phase: '缓解期', note: '精力恢复，残余轻咳' },
      { day: 7, label: 'D7', temp: 36.7, symptomScore: 22, viralLoad: 18, phase: '恢复期', note: '多数症状消退，偶有清嗓' },
      { day: 10, label: 'D10', temp: 36.6, symptomScore: 8, viralLoad: 5, phase: '痊愈期', note: '基本完全康复' },
    ],
  },
  {
    id: 'influenza',
    name: '流行性感冒（甲/乙流）',
    englishName: 'Influenza A & B',
    pathogenType: '病毒',
    pathogens: '甲型流感病毒（H1N1、H3N2）与乙型流感病毒（Victoria系）',
    onsetSpeed: '突发急起（数小时内迅速恶化）',
    incubation: '1 – 4 天（平均2天）',
    feverProfile: '突发高热（39.0–40.0℃），持续3–5天',
    peakFever: '39.2 – 40.2℃',
    contagiousWindow: '发病前1天至退热后24小时（排毒约5–7天）',
    typicalDuration: '7 – 10 天（乏力与咳嗽可持续2周）',
    hallmarkSymptoms: ['突发寒战与39℃以上高热', '显著全身肌肉关节酸痛', '剧烈头痛与眼眶痛', '重度乏力与精神萎靡'],
    secondarySymptoms: ['干咳、咽痛、胸骨后不适', '乙流或儿童甲流可伴恶心、呕吐、腹泻'],
    diagnosticTest: '发病48小时内行流感抗原快检或核酸（PCR）检测，核酸灵敏度最高',
    specificTreatment: '黄金48小时内尽早启用神经氨酸酶抑制剂（奥司他韦）或帽依赖性核酸内切酶抑制剂（玛巴洛沙韦）',
    antibioticNeeded: '不需要（无效）',
    highRiskGroups: '≥65岁老人、<5岁儿童（尤其<2岁）、孕妇、肥胖（BMI>30）及心肺肾基础疾病患者',
    clinicalSummary:
      '全身中毒症状远重于鼻部卡他症状。发病48小时内尽早抗病毒治疗可缩短病程1–2天并显著降低肺炎、心肌炎等重症风险。',
    accentColor: '#DC2626',
    curve: [
      { day: 1, label: 'D1', temp: 39.4, symptomScore: 82, viralLoad: 88, phase: '突发高热期', note: '寒战高热、全身酸痛剧烈（48h用药窗口）' },
      { day: 2, label: 'D2', temp: 39.8, symptomScore: 95, viralLoad: 100, phase: '病毒峰值', note: '高热反复、头痛乏力达峰（48h窗口末期）' },
      { day: 3, label: 'D3', temp: 39.1, symptomScore: 85, viralLoad: 82, phase: '高热持续期', note: '干咳加重，咽痛胸闷感' },
      { day: 4, label: 'D4', temp: 38.2, symptomScore: 68, viralLoad: 58, phase: '退热转折期', note: '体温回落，呼吸道症状凸显' },
      { day: 5, label: 'D5', temp: 37.3, symptomScore: 50, viralLoad: 35, phase: '缓解期', note: '退烧但仍有明显疲倦与阵咳' },
      { day: 7, label: 'D7', temp: 36.8, symptomScore: 30, viralLoad: 12, phase: '恢复期', note: '体力逐步回升，残余干咳' },
      { day: 10, label: 'D10', temp: 36.6, symptomScore: 15, viralLoad: 3, phase: '康复后期', note: '少数人乏力感延续至第14天' },
    ],
  },
  {
    id: 'covid-19',
    name: '新冠病毒感染',
    englishName: 'COVID-19 (Omicron)',
    pathogenType: '病毒',
    pathogens: 'SARS-CoV-2 冠状病毒（当前以奥密克戎JN.1/KP系列亚分支为主）',
    onsetSpeed: '较急起病（半天至1天显现）',
    incubation: '2 – 4 天',
    feverProfile: '中低热至高热（38.0–39.5℃），多持续2–3天',
    peakFever: '38.3 – 39.4℃',
    contagiousWindow: '发病前2天至发病后7–10天（抗原转阴前）',
    typicalDuration: '7 – 14 天',
    hallmarkSymptoms: ['明显咽痛（如“刀片嗓”或灼烧感）', '发热伴畏寒乏力', '干咳或咳黏痰', '鼻塞、嗅觉或味觉短暂减退'],
    secondarySymptoms: ['肌肉酸痛、声音嘶哑', '部分患者出现腹泻或食欲明显下降'],
    diagnosticTest: '新冠抗原检测试纸（症状出现24–48h后灵敏度升高）或核酸PCR检测',
    specificTreatment: '普通低风险人群对症处理；重症高风险人群应在发病5天内遵医嘱使用奈玛特韦/利托那韦或莫诺拉韦等抗病毒药物',
    antibioticNeeded: '不需要（无效）',
    highRiskGroups: '高龄老人、免疫抑制人群、未控糖尿病/肿瘤/慢性心肺疾病患者',
    clinicalSummary:
      '临床表现介于普通感冒与流感之间，上呼吸道咽痛与疲劳感突出。需关注高龄与基础病患者的血氧饱和度变化（静息SpO₂应≥95%）。',
    accentColor: '#0284C7',
    curve: [
      { day: 1, label: 'D1', temp: 38.2, symptomScore: 62, viralLoad: 72, phase: '急性起病', note: '咽干刺痛、发热乏力初现' },
      { day: 2, label: 'D2', temp: 39.0, symptomScore: 84, viralLoad: 92, phase: '发热高峰', note: '咽痛加重、肌肉酸痛、抗原强阳' },
      { day: 3, label: 'D3', temp: 38.4, symptomScore: 80, viralLoad: 95, phase: '咽痛峰值', note: '体温趋降但咽痛与咳嗽明显' },
      { day: 4, label: 'D4', temp: 37.5, symptomScore: 65, viralLoad: 76, phase: '呼吸道期', note: '退热后鼻塞、咳嗽咳痰增多' },
      { day: 5, label: 'D5', temp: 37.0, symptomScore: 48, viralLoad: 52, phase: '缓解期', note: '咽痛显著缓解，偶有嗅觉迟钝' },
      { day: 7, label: 'D7', temp: 36.7, symptomScore: 28, viralLoad: 24, phase: '转阴期', note: '多数患者抗原转阴，遗留轻咳' },
      { day: 10, label: 'D10', temp: 36.6, symptomScore: 14, viralLoad: 6, phase: '恢复期', note: '体力与味觉嗅觉陆续恢复' },
    ],
  },
  {
    id: 'mycoplasma',
    name: '肺炎支原体感染',
    englishName: 'Mycoplasma pneumoniae',
    pathogenType: '非典型病原体',
    pathogens: '肺炎支原体（无细胞壁原核微生物，头孢/青霉素天然无效）',
    onsetSpeed: '亚急性起病（2–4天逐渐加重）',
    incubation: '1 – 3 周（潜伏期较长）',
    feverProfile: '中高度发热（38.0–39.5℃），可持续5–7天以上',
    peakFever: '38.5 – 39.5℃',
    contagiousWindow: '潜伏期末至症状缓解数周均具传染性',
    typicalDuration: '2 – 4 周（刺激性干咳持续时间长）',
    hallmarkSymptoms: ['阵发性剧烈刺激性干咳（夜间加重）', '持续中高热且退热后咳嗽反加重', '咽痛、头痛', '早期肺部听诊可无明显异常'],
    secondarySymptoms: ['后期转为咳黏稠白痰或黄痰', '儿童可伴喘息、胸痛或皮疹'],
    diagnosticTest: '肺炎支原体核酸（PCR）检测（早期首选）；抗体IgM在发病5–7天后才逐渐升高',
    specificTreatment: '大环内酯类（阿奇霉素、克拉霉素）为儿童一线；耐药株在医生评估下选用多西环素（≥8岁）或左氧氟沙星（≥18岁）',
    antibioticNeeded: '仅限确诊后处方使用',
    highRiskGroups: '学龄儿童、青少年及集体生活年轻成人',
    clinicalSummary:
      '极易被误当作普通感冒拖延。因支原体无细胞壁，青霉素、阿莫西林与头孢类完全无效！若高热超3天伴剧烈阵咳，应尽早就医拍片与病原检测。',
    accentColor: '#D97706',
    curve: [
      { day: 1, label: 'D1', temp: 37.8, symptomScore: 38, viralLoad: 55, phase: '潜伏过渡', note: '低热、乏力、轻度咽干与偶咳' },
      { day: 2, label: 'D2', temp: 38.6, symptomScore: 58, viralLoad: 72, phase: '发热进展', note: '体温攀升，咳嗽频率明显增加' },
      { day: 3, label: 'D3', temp: 39.1, symptomScore: 76, viralLoad: 86, phase: '剧咳高热', note: '高热持续、夜间阵发性呛咳' },
      { day: 4, label: 'D4', temp: 39.0, symptomScore: 84, viralLoad: 92, phase: '平台高峰', note: '常规止咳药缓解有限，需就医排查肺炎' },
      { day: 5, label: 'D5', temp: 38.4, symptomScore: 80, viralLoad: 84, phase: '对因干预', note: '规范抗支原体治疗48–72h后体温渐降' },
      { day: 7, label: 'D7', temp: 37.4, symptomScore: 62, viralLoad: 58, phase: '缓慢恢复', note: '退烧但刺激性咳嗽仍会持续' },
      { day: 10, label: 'D10', temp: 36.8, symptomScore: 42, viralLoad: 30, phase: '迁延咳嗽期', note: '咳嗽逐渐转松、痰液减少' },
    ],
  },
  {
    id: 'rsv',
    name: '呼吸道合胞病毒（RSV）',
    englishName: 'Respiratory Syncytial Virus',
    pathogenType: '病毒',
    pathogens: '呼吸道合胞病毒 A/B 亚型',
    onsetSpeed: '渐进起病，第3–5天易向下呼吸道进展',
    incubation: '2 – 8 天（平均4–6天）',
    feverProfile: '多为低至中度发热（37.8–38.8℃）',
    peakFever: '38.0 – 38.9℃',
    contagiousWindow: '发病后3–8天（婴幼儿与免疫低下者可达2–4周）',
    typicalDuration: '1 – 2 周（喘息与痰鸣可持续更久）',
    hallmarkSymptoms: ['大量黏稠鼻涕与鼻塞', '明显咳嗽伴气道分泌物增多', '婴幼儿易出现喘息、呼吸急促与呼气相哮鸣音', '老年人可引发肺炎或心衰加重'],
    secondarySymptoms: ['婴幼儿喂养困难、烦躁或嗜睡', '成人多表现为较重感冒'],
    diagnosticTest: 'RSV 抗原或多重呼吸道病毒核酸检测',
    specificTreatment: '无特效口服抗病毒药；以保持气道通畅（生理盐水吸鼻）、补液、氧疗及呼吸支持为核心',
    antibioticNeeded: '不需要（无效）',
    highRiskGroups: '<2岁婴幼儿（尤其早产儿、先心病宝宝）及≥60岁慢性心肺疾病老人',
    clinicalSummary:
      '婴幼儿毛细支气管炎的首要元凶。家长需严密观察“三凹征”（锁骨上窝、胸骨上窝、肋间隙吸气凹陷）、呼吸频率增快及拒奶等缺氧预警。',
    accentColor: '#7C3AED',
    curve: [
      { day: 1, label: 'D1', temp: 37.6, symptomScore: 34, viralLoad: 50, phase: '上感初期', note: '流清涕、轻度鼻塞与低热' },
      { day: 2, label: 'D2', temp: 38.2, symptomScore: 56, viralLoad: 74, phase: '分泌物增多', note: '鼻涕黏稠、咳嗽频次上升' },
      { day: 3, label: 'D3', temp: 38.6, symptomScore: 78, viralLoad: 92, phase: '下气道受累', note: '气道痰多、高危婴幼儿出现喘息' },
      { day: 4, label: 'D4', temp: 38.4, symptomScore: 86, viralLoad: 96, phase: '喘息高峰', note: '呼吸费力风险最高峰，严密监测呼吸' },
      { day: 5, label: 'D5', temp: 37.8, symptomScore: 76, viralLoad: 80, phase: '平台期', note: '症状趋稳，加强雾化或气道护理' },
      { day: 7, label: 'D7', temp: 37.0, symptomScore: 48, viralLoad: 42, phase: '缓解期', note: '喘息与鼻塞明显改善' },
      { day: 10, label: 'D10', temp: 36.7, symptomScore: 24, viralLoad: 14, phase: '恢复期', note: '偶有晨起湿咳' },
    ],
  },
  {
    id: 'strep-allergy',
    name: '细菌性咽扁桃体炎',
    englishName: 'Group A Strep Pharyngitis',
    pathogenType: '细菌',
    pathogens: 'A群β溶血性链球菌（GAS）为主，需与病毒性咽炎及过敏性鼻炎严格区分',
    onsetSpeed: '较急起病（1天内出现剧烈咽痛）',
    incubation: '2 – 5 天',
    feverProfile: '突发中高热（38.3–39.5℃）',
    peakFever: '38.5 – 39.5℃',
    contagiousWindow: '规范使用抗生素满24小时后传染性基本消失',
    typicalDuration: '规范抗菌治疗后3–5天明显好转（须服满疗程）',
    hallmarkSymptoms: ['剧烈吞咽痛但通常【无咳嗽、无流涕】', '扁桃体红肿伴白色脓性渗出物', '颈前淋巴结肿大压痛', '软腭可见出血点'],
    secondarySymptoms: ['头痛、儿童可伴腹痛呕吐或猩红热样皮疹'],
    diagnosticTest: '链球菌快速抗原检测（RADT）或咽拭子细菌培养（结合Centor评分）',
    specificTreatment: '确诊后遵医嘱规范足疗程使用青霉素类（阿莫西林）或一代头孢，防止风湿热与肾炎并发症',
    antibioticNeeded: '仅限确诊后处方使用',
    highRiskGroups: '5–15岁学龄儿童及青少年高发',
    clinicalSummary:
      '临床极易混淆的“真细菌感染”典型：核心鉴别点在于【剧烈咽痛+高热+无咳嗽无流涕】。切忌仅凭喉咙痛就盲吃头孢，应通过咽拭子确认后再规范用药。',
    accentColor: '#0F766E',
    curve: [
      { day: 1, label: 'D1', temp: 38.6, symptomScore: 70, viralLoad: 78, phase: '急性咽痛', note: '吞咽剧痛、寒战高热，几乎无咳嗽' },
      { day: 2, label: 'D2', temp: 39.2, symptomScore: 88, viralLoad: 92, phase: '化脓高峰', note: '扁桃体可见脓点，颈部淋巴结触痛' },
      { day: 3, label: 'D3', temp: 38.2, symptomScore: 68, viralLoad: 60, phase: '抗菌起效', note: '确诊并服用阿莫西林24h后疼痛开始减轻' },
      { day: 4, label: 'D4', temp: 37.3, symptomScore: 42, viralLoad: 30, phase: '迅速缓解', note: '退热，吞咽恢复正常（仍需完成疗程）' },
      { day: 5, label: 'D5', temp: 36.8, symptomScore: 22, viralLoad: 12, phase: '巩固疗程', note: '症状基本消失，切勿擅自停药' },
      { day: 7, label: 'D7', temp: 36.6, symptomScore: 8, viralLoad: 4, phase: '疗程中后', note: '持续足疗程（通常7–10天）彻底清除细菌' },
      { day: 10, label: 'D10', temp: 36.6, symptomScore: 2, viralLoad: 0, phase: '彻底根除', note: '完成完整抗生素疗程，预防并发症' },
    ],
  },
];
