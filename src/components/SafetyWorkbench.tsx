import {
  AlertOctagon,
  AlertTriangle,
  Calculator,
  CheckCircle2,
  ChevronDown,
  FlaskConical,
  HelpCircle,
  RotateCcw,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { MEDICATIONS, type IngredientKey, type Medication } from '../data/medications';
import { MYTHS } from '../data/mythsAndCare';

interface SafetyWorkbenchProps {
  checkerDrugIds: string[];
  onToggleCheckerDrug: (id: string) => void;
  onResetChecker: () => void;
}

type ToolTab = 'interaction' | 'calculator' | 'myths';

interface ConflictFinding {
  severity: 'danger' | 'caution' | 'safe';
  title: string;
  detail: string;
  involvedDrugs: string[];
}

export function SafetyWorkbench({
  checkerDrugIds,
  onToggleCheckerDrug,
  onResetChecker,
}: SafetyWorkbenchProps) {
  const [activeTab, setActiveTab] = useState<ToolTab>('interaction');
  // Dosage Calculator State
  const [weightKg, setWeightKg] = useState<number>(18);
  const [ageStage, setAgeStage] = useState<'under3m' | '3to5m' | '6mPlus' | 'adult'>('6mPlus');
  // Myth Buster Accordion State
  const [openMythId, setOpenMythId] = useState<string>(MYTHS[0].id);

  // Checker selectable drug list (exclude pure physical nursing entries to keep clinical focus sharp)
  const checkableDrugs = useMemo(
    () => MEDICATIONS.filter((m) => m.rxStatus !== '医疗器械/护理'),
    []
  );

  const selectedMeds = useMemo(
    () =>
      checkerDrugIds
        .map((id) => MEDICATIONS.find((m) => m.id === id))
        .filter((m): m is Medication => Boolean(m)),
    [checkerDrugIds]
  );

  // Pharmacological Overlap & Conflict Engine
  const conflictReport = useMemo<ConflictFinding[]>(() => {
    if (selectedMeds.length < 2) return [];

    const findings: ConflictFinding[] = [];
    const byIngredient = new Map<IngredientKey, Medication[]>();

    for (const med of selectedMeds) {
      for (const ing of med.activeIngredients) {
        const list = byIngredient.get(ing.key) ?? [];
        if (!list.some((item) => item.id === med.id)) {
          list.push(med);
        }
        byIngredient.set(ing.key, list);
      }
    }

    // 1. Acetaminophen duplication (CRITICAL LIVER TOXICITY)
    const apapDrugs = byIngredient.get('acetaminophen') ?? [];
    if (apapDrugs.length >= 2) {
      findings.push({
        severity: 'danger',
        title: '高危致命冲突：对乙酰氨基酚（扑热息痛）成分重复叠加',
        detail:
          '所选药物中共有 ' +
          apapDrugs.length +
          ' 种同时含有对乙酰氨基酚！叠加服用极易超出单日肝代谢阈值，引发急性肝衰竭。请仅保留其中一种，其余立即停用。',
        involvedDrugs: apapDrugs.map((d) => d.genericName),
      });
    }

    // 2. Dual NSAIDs (CRITICAL GI BLEEDING & RENAL INJURY)
    const nsaidDrugs = byIngredient.get('nsaid') ?? [];
    if (nsaidDrugs.length >= 2) {
      findings.push({
        severity: 'danger',
        title: '高危冲突：非甾体抗炎药（NSAIDs）重复联用',
        detail:
          '同时服用多种 NSAIDs（如布洛芬 + 洛索洛芬钠或阿司匹林）不会增强退热效果，但会成倍增加消化道溃疡出血与急性肾损伤风险。',
        involvedDrugs: nsaidDrugs.map((d) => d.genericName),
      });
    }

    // 3. Antipyretic APAP + NSAID caution
    if (apapDrugs.length === 1 && nsaidDrugs.length === 1) {
      findings.push({
        severity: 'caution',
        title: '谨慎提示：同时选择了两种不同机制的退烧药',
        detail:
          '对乙酰氨基酚与布洛芬虽无直接化学禁忌，但国内外循证指南均不推荐常规联合或交替退热（易致疲劳照护下算错剂量）。建议仅选一种单用。',
        involvedDrugs: [apapDrugs[0].genericName, nsaidDrugs[0].genericName],
      });
    }

    // 4. First-gen Antihistamine duplication (Sedation + Anticholinergic)
    const anti1 = byIngredient.get('antihistamine_1st') ?? [];
    if (anti1.length >= 2) {
      findings.push({
        severity: 'danger',
        title: '高危重叠：第一代抗组胺药（扑尔敏/苯海拉明）叠加',
        detail:
          '叠加服用会导致严重中枢嗜睡、反应迟钝、口干尿潴留及老年人跌倒风险剧增，严禁同时服用且禁驾车。',
        involvedDrugs: anti1.map((d) => d.genericName),
      });
    }

    // 5. Pseudoephedrine or Decongestant overlap
    const pseudo = byIngredient.get('pseudoephedrine') ?? [];
    const oxy = byIngredient.get('oxymetazoline') ?? [];
    if (pseudo.length >= 2 || (pseudo.length >= 1 && oxy.length >= 1)) {
      const combined = [...pseudo, ...oxy];
      findings.push({
        severity: 'caution',
        title: '血管收缩剂叠加：心血管与血压负荷提示',
        detail:
          '所选药物同时含拟交感血管收缩成分（伪麻黄碱/羟甲唑啉），可能引起心悸、血压升高、失眠或焦虑；高血压与冠心病患者应避免组合。',
        involvedDrugs: combined.map((d) => d.genericName),
      });
    }

    // 6. Dextromethorphan duplication OR Antagonism with Mucolytics
    const dxm = byIngredient.get('dextromethorphan') ?? [];
    const muco = byIngredient.get('mucolytic') ?? [];
    if (dxm.length >= 2) {
      findings.push({
        severity: 'danger',
        title: '高危重叠：中枢镇咳药（右美沙芬）超量叠加',
        detail:
          '多药叠加右美沙芬可致呼吸抑制、头晕幻觉与 5-羟色胺毒性，严禁同时服用含右美沙芬的单方与复方药。',
        involvedDrugs: dxm.map((d) => d.genericName),
      });
    } else if (dxm.length >= 1 && muco.length >= 1) {
      findings.push({
        severity: 'caution',
        title: '药理拮抗：强效镇咳药与祛痰药不宜同服',
        detail:
          '祛痰药（氨溴索/乙酰半胱氨酸）负责稀释增多痰液，而右美沙芬会抑制咳嗽反射阻止排痰，同用可能导致稀释痰液滞留深部气道。',
        involvedDrugs: [...dxm, ...muco].map((d) => d.genericName),
      });
    }

    // 7. Dual Flu Antivirals
    const osel = byIngredient.get('oseltamivir') ?? [];
    const balo = byIngredient.get('baloxavir') ?? [];
    if (osel.length >= 1 && balo.length >= 1) {
      findings.push({
        severity: 'caution',
        title: '重复抗流感病毒药物：奥司他韦与玛巴洛沙韦无需叠加',
        detail:
          '二者均为针对甲/乙流的特效处方药，门诊轻中症流感只需遵医嘱二选一即可，联合使用不增加临床获益。',
        involvedDrugs: [...osel, ...balo].map((d) => d.genericName),
      });
    }

    // 8. Oral Acetylcysteine + Oral Antibiotics timing
    const hasNac = selectedMeds.some((m) => m.id === 'acetylcysteine');
    const antibiotics = selectedMeds.filter((m) => m.category === '抗菌处方');
    if (hasNac && antibiotics.length >= 1) {
      findings.push({
        severity: 'caution',
        title: '服药时间间隔提醒：乙酰半胱氨酸与口服抗菌药',
        detail:
          '乙酰半胱氨酸可能与青霉素类/四环素类等口服抗菌药发生相互作用降低抗菌活性，二者服药时间请至少错开 2 小时。',
        involvedDrugs: ['乙酰半胱氨酸（NAC）', ...antibiotics.map((a) => a.genericName)],
      });
    }

    // 9. Paxlovid CYP3A4 caution
    if (selectedMeds.some((m) => m.id === 'paxlovid')) {
      findings.push({
        severity: 'caution',
        title: '强制药师审核提示：奈玛特韦/利托那韦存在广泛药物交互',
        detail:
          '利托那韦为极强 CYP3A4 抑制剂。若同时服用降脂药（他汀）、降压药、抗凝药或镇静药，务必交由临床医生/药师逐一核查后再联用。',
        involvedDrugs: ['奈玛特韦/利托那韦组合'],
      });
    }

    if (findings.length === 0) {
      findings.push({
        severity: 'safe',
        title: '未检测到明显的活性成分重叠或核心禁忌冲突',
        detail:
          '所选药物活性成分彼此独立、作用靶点互补。请依然严格遵守各自的单次与 24 小时最大剂量，服药期间禁酒，并留意个人过敏史与慢病禁忌。',
        involvedDrugs: selectedMeds.map((m) => m.genericName),
      });
    }

    return findings;
  }, [selectedMeds]);

  // Antipyretic Dosage Math
  const dosageCalc = useMemo(() => {
    const w = Math.max(4, Math.min(100, weightKg));
    // Acetaminophen: 10-15 mg/kg/dose, single max 1000mg (routine adult 500-650mg)
    const apapMinMg = Math.min(Math.round(w * 10), 650);
    const apapMaxMg = Math.min(Math.round(w * 15), 1000);
    const apapDropMinMl = (apapMinMg / 100).toFixed(1); // 100mg/mL drops
    const apapDropMaxMl = (apapMaxMg / 100).toFixed(1);
    const apapSuspMinMl = (apapMinMg / 32).toFixed(1); // 32mg/mL suspension
    const apapSuspMaxMl = (apapMaxMg / 32).toFixed(1);

    // Ibuprofen: 5-10 mg/kg/dose, single max 400mg
    const ibuMinMg = Math.min(Math.round(w * 5), 400);
    const ibuMaxMg = Math.min(Math.round(w * 10), 400);
    const ibuSuspMinMl = (ibuMinMg / 20).toFixed(1); // 20mg/mL suspension (美林混悬液)
    const ibuSuspMaxMl = (ibuMaxMg / 20).toFixed(1);
    const ibuDropMinMl = (ibuMinMg / 40).toFixed(1); // 40mg/mL drops (美林滴剂)
    const ibuDropMaxMl = (ibuMaxMg / 40).toFixed(1);

    return {
      w,
      apapMinMg,
      apapMaxMg,
      apapDropMinMl,
      apapDropMaxMl,
      apapSuspMinMl,
      apapSuspMaxMl,
      ibuMinMg,
      ibuMaxMg,
      ibuSuspMinMl,
      ibuSuspMaxMl,
      ibuDropMinMl,
      ibuDropMaxMl,
    };
  }, [weightKg]);

  const handleStageChange = (stage: 'under3m' | '3to5m' | '6mPlus' | 'adult') => {
    setAgeStage(stage);
    if (stage === 'under3m') setWeightKg(5);
    if (stage === '3to5m') setWeightKg(7);
    if (stage === '6mPlus') setWeightKg(18);
    if (stage === 'adult') setWeightKg(65);
  };

  return (
    <section
      id="safety"
      className="py-16 lg:py-20 bg-white border-y border-slate-200 scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Tool Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-teal-700 mb-2">
              04. 临床用药安全交互核查工作台
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              杜绝吃重、算准剂量、粉碎谣言
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              把家里正准备一起吃的药勾选进核查器，瞬间扫描隐藏的成分重叠；或按精确公斤体重换算儿童/成人退烧药毫升数。
            </p>
          </div>

          <div
            role="tablist"
            aria-label="安全核查工具切换"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-xl self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'interaction'}
              onClick={() => setActiveTab('interaction')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'interaction'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FlaskConical className="w-4 h-4" />
              联用冲突核查
              <span className="font-mono-tabular text-xs text-teal-700 font-semibold">
                ({selectedMeds.length})
              </span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'calculator'}
              onClick={() => setActiveTab('calculator')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'calculator'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Calculator className="w-4 h-4" />
              体重退烧剂量计算
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'myths'}
              onClick={() => setActiveTab('myths')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'myths'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <HelpCircle className="w-4 h-4" />
              6 大用药误区粉碎
            </button>
          </div>
        </div>

        {/* TAB 1: Multi-Drug Interaction & Overlap Checker */}
        {activeTab === 'interaction' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 6 Cols: Select Drugs */}
            <div className="lg:col-span-6 bg-slate-50 border border-slate-200 rounded-xl p-5">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    勾选准备同时服用的 2–6 种药物
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    默认已演示常见高危组合（对乙酰氨基酚 + 999感冒灵），可自由增减测试
                  </p>
                </div>
                {selectedMeds.length > 0 && (
                  <button
                    type="button"
                    onClick={onResetChecker}
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900 cursor-pointer shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    清空
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[420px] overflow-y-auto pr-1">
                {checkableDrugs.map((med) => {
                  const selected = checkerDrugIds.includes(med.id);
                  return (
                    <button
                      key={med.id}
                      type="button"
                      onClick={() => onToggleCheckerDrug(med.id)}
                      aria-pressed={selected}
                      className={`text-left px-3 py-2.5 rounded-lg border transition-all duration-150 cursor-pointer ${
                        selected
                          ? 'bg-white border-teal-600 ring-1 ring-teal-600/20'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-slate-900 truncate">
                          {med.genericName}
                        </span>
                        <span
                          className={`text-[11px] font-semibold shrink-0 ${
                            selected ? 'text-teal-700' : 'text-slate-400'
                          }`}
                        >
                          {selected ? '已选' : '选择'}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500 truncate mt-0.5">
                        {med.brandNames[0]} · {med.category}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right 6 Cols: Real-Time Pharmacological Audit */}
            <div className="lg:col-span-6 space-y-4">
              <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
                <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-slate-100">
                  <h3 className="text-base font-bold text-slate-900">
                    实时成分拆解与冲突核查结论
                  </h3>
                  <span className="text-xs font-mono-tabular text-slate-500">
                    当前核查 {selectedMeds.length} 种药物
                  </span>
                </div>

                {selectedMeds.length > 0 && (
                  <div className="mt-3 pb-4 border-b border-slate-100">
                    <div className="text-xs text-slate-500 mb-2">已选药物活性成分清单：</div>
                    <div className="space-y-1.5">
                      {selectedMeds.map((m) => (
                        <div
                          key={m.id}
                          className="flex flex-wrap items-baseline justify-between gap-2 text-xs bg-slate-50 px-3 py-2 rounded-lg"
                        >
                          <span className="font-semibold text-slate-900">{m.genericName}</span>
                          <span className="text-slate-600 font-mono-tabular">
                            {m.activeIngredients
                              .map((i) =>
                                i.amountPerDose ? `${i.name}(${i.amountPerDose})` : i.name
                              )
                              .join(' + ')}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {selectedMeds.length < 2 ? (
                  <div className="py-10 text-center text-sm text-slate-500">
                    请至少勾选 2 种药物，系统将自动扫描活性成分重叠与药理冲突。
                  </div>
                ) : (
                  <div className="mt-4 space-y-3">
                    {conflictReport.map((finding) => {
                      const styles =
                        finding.severity === 'danger'
                          ? {
                              box: 'bg-rose-50/80 border-rose-200',
                              title: 'text-rose-900',
                              text: 'text-rose-900/90',
                              label: '危险冲突 · 严禁联用',
                              Icon: AlertOctagon,
                              iconColor: 'text-rose-600',
                            }
                          : finding.severity === 'caution'
                            ? {
                                box: 'bg-amber-50/80 border-amber-200',
                                title: 'text-amber-950',
                                text: 'text-amber-900/90',
                                label: '谨慎提示 · 需调整',
                                Icon: AlertTriangle,
                                iconColor: 'text-amber-600',
                              }
                            : {
                                box: 'bg-emerald-50/70 border-emerald-200',
                                title: 'text-emerald-950',
                                text: 'text-emerald-900/90',
                                label: '核查通过 · 无重叠冲突',
                                Icon: CheckCircle2,
                                iconColor: 'text-emerald-600',
                              };

                      const IconComp = styles.Icon;
                      return (
                        <div
                          key={finding.title}
                          className={`p-4 rounded-xl border ${styles.box}`}
                        >
                          <div className="flex items-start gap-2.5">
                            <IconComp className={`w-5 h-5 shrink-0 mt-0.5 ${styles.iconColor}`} />
                            <div className="space-y-1">
                              <div className={`text-xs font-semibold ${styles.iconColor}`}>
                                {styles.label}
                              </div>
                              <div className={`text-sm font-bold ${styles.title}`}>
                                {finding.title}
                              </div>
                              <p className={`text-xs leading-relaxed ${styles.text}`}>
                                {finding.detail}
                              </p>
                              <div className="pt-1 text-[11px] text-slate-600">
                                涉及药物：{finding.involvedDrugs.join(' + ')}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Weight-Based Antipyretic Dosage Calculator */}
        {activeTab === 'calculator' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 5 Cols: Inputs */}
            <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6 space-y-6">
              <div>
                <div className="text-xs font-semibold text-slate-500 mb-2.5">
                  1. 选择年龄阶段
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'under3m', label: '< 3 月龄婴儿' },
                    { id: '3to5m', label: '3 – 5 月龄' },
                    { id: '6mPlus', label: '≥ 6 月龄儿童' },
                    { id: 'adult', label: '青少年 / 成人' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() =>
                        handleStageChange(
                          item.id as 'under3m' | '3to5m' | '6mPlus' | 'adult'
                        )
                      }
                      className={`px-3 py-2.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                        ageStage === item.id
                          ? 'bg-white border-teal-600 text-teal-800'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-baseline justify-between mb-2">
                  <label
                    htmlFor="weight-slider"
                    className="text-xs font-semibold text-slate-500"
                  >
                    2. 精确体重（退烧药按体重而非年龄计算）
                  </label>
                  <div className="flex items-baseline gap-1">
                    <input
                      type="number"
                      min={4}
                      max={100}
                      step={0.5}
                      value={weightKg}
                      onChange={(e) => {
                        const val = parseFloat(e.target.value);
                        if (!Number.isNaN(val)) setWeightKg(Math.min(100, Math.max(4, val)));
                      }}
                      aria-label="输入体重公斤数"
                      className="w-20 px-2 py-1 text-right text-lg font-bold font-mono-tabular text-teal-800 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                    <span className="text-xs font-mono-tabular text-slate-500">kg</span>
                  </div>
                </div>

                <input
                  id="weight-slider"
                  type="range"
                  min={4}
                  max={90}
                  step={0.5}
                  value={Math.min(90, weightKg)}
                  onChange={(e) => setWeightKg(parseFloat(e.target.value))}
                  className="w-full clinical-slider"
                />
                <div className="flex justify-between text-[11px] font-mono-tabular text-slate-400 mt-1.5">
                  <span>4 kg</span>
                  <span>20 kg</span>
                  <span>45 kg</span>
                  <span>65 kg</span>
                  <span>90 kg</span>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 text-xs text-slate-600 space-y-1.5 leading-relaxed">
                <div className="font-semibold text-slate-800">给药核心铁律：</div>
                <p>· 滴剂与混悬液浓度差距巨大（如泰诺林滴剂 100mg/mL vs 混悬液 32mg/mL），喂药前务必核对药瓶正面标注浓度！</p>
                <p>· 选定其中一种单方使用即可，不推荐常规交替。</p>
              </div>
            </div>

            {/* Right 7 Cols: Calculated Output */}
            <div className="lg:col-span-7 space-y-4">
              {ageStage === 'under3m' ? (
                <div className="bg-rose-50 border border-rose-200 rounded-xl p-6 space-y-2">
                  <div className="flex items-center gap-2 text-base font-bold text-rose-900">
                    <AlertOctagon className="w-5 h-5 text-rose-700" />
                    未满 3 月龄婴儿发热：严禁自行在家喂退烧药
                  </div>
                  <p className="text-sm text-rose-900/90 leading-relaxed">
                    3 个月以下小婴儿免疫系统尚未成熟，一旦体温 ≥ 38.0℃，发生隐匿性严重细菌感染（败血症、脑膜炎、尿路感染）的风险显著高于大龄儿童。请立即前往儿科急诊由医生面诊评估后再行处理。
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Acetaminophen Card */}
                  <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-semibold text-emerald-700">
                          适用（≥3月龄及成人）
                        </span>
                        <span className="font-mono-tabular text-slate-500">
                          10–15 mg/kg/次
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-slate-900">对乙酰氨基酚</h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        间隔 4–6 小时 · 24小时 ≤ 4次
                      </p>

                      <div className="mt-4 p-4 rounded-lg bg-slate-50 border border-slate-200/80">
                        <div className="text-xs text-slate-500">单次有效成分推荐量</div>
                        <div className="text-2xl font-bold font-mono-tabular text-teal-800 mt-0.5">
                          {dosageCalc.apapMinMg} – {dosageCalc.apapMaxMg}{' '}
                          <span className="text-xs font-normal text-slate-500">mg</span>
                        </div>
                      </div>

                      <div className="mt-4 space-y-2 text-xs">
                        {ageStage === 'adult' ? (
                          <div className="flex justify-between py-2 border-b border-slate-100">
                            <span className="text-slate-600">常见成人片 (500mg/片)</span>
                            <span className="font-semibold font-mono-tabular text-slate-900">
                              1 片/次（高热痛重可遵医嘱至 650mg）
                            </span>
                          </div>
                        ) : (
                          <>
                            <div className="flex justify-between py-2 border-b border-slate-100">
                              <span className="text-slate-600">
                                滴剂型 (100mg/mL 如泰诺林滴剂)
                              </span>
                              <span className="font-semibold font-mono-tabular text-slate-900">
                                {dosageCalc.apapDropMinMl} – {dosageCalc.apapDropMaxMl} mL
                              </span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-slate-100">
                              <span className="text-slate-600">
                                混悬液 (32mg/mL 如泰诺林混悬液)
                              </span>
                              <span className="font-semibold font-mono-tabular text-slate-900">
                                {dosageCalc.apapSuspMinMl} – {dosageCalc.apapSuspMaxMl} mL
                              </span>
                            </div>
                          </>
                        )}
                      </div>
                    </div>

                    <p className="mt-4 text-[11px] text-slate-500 leading-relaxed">
                      单次极量 ≤1000mg；腹泻脱水或胃部不适时优先选对乙酰氨基酚。
                    </p>
                  </div>

                  {/* Ibuprofen Card */}
                  <div
                    className={`bg-white border rounded-xl p-5 flex flex-col justify-between ${
                      ageStage === '3to5m'
                        ? 'border-rose-200 bg-rose-50/30'
                        : 'border-slate-200'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span
                          className={`font-semibold ${
                            ageStage === '3to5m' ? 'text-rose-700' : 'text-emerald-700'
                          }`}
                        >
                          {ageStage === '3to5m'
                            ? '禁用（需满 6 月龄）'
                            : '适用（≥6月龄及成人）'}
                        </span>
                        <span className="font-mono-tabular text-slate-500">
                          5–10 mg/kg/次
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-slate-900">布洛芬</h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        间隔 6–8 小时 · 24小时 ≤ 4次
                      </p>

                      {ageStage === '3to5m' ? (
                        <div className="mt-4 p-4 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-900 leading-relaxed">
                          3–5 月龄婴儿肾功能发育尚未完善，不建议使用布洛芬，请选用左侧<strong>对乙酰氨基酚</strong>。
                        </div>
                      ) : (
                        <>
                          <div className="mt-4 p-4 rounded-lg bg-slate-50 border border-slate-200/80">
                            <div className="text-xs text-slate-500">单次有效成分推荐量</div>
                            <div className="text-2xl font-bold font-mono-tabular text-teal-800 mt-0.5">
                              {dosageCalc.ibuMinMg} – {dosageCalc.ibuMaxMg}{' '}
                              <span className="text-xs font-normal text-slate-500">mg</span>
                            </div>
                          </div>

                          <div className="mt-4 space-y-2 text-xs">
                            {ageStage === 'adult' ? (
                              <div className="flex justify-between py-2 border-b border-slate-100">
                                <span className="text-slate-600">
                                  成人普通片/缓释 (200–400mg)
                                </span>
                                <span className="font-semibold font-mono-tabular text-slate-900">
                                  200 – 400 mg/次（餐后）
                                </span>
                              </div>
                            ) : (
                              <>
                                <div className="flex justify-between py-2 border-b border-slate-100">
                                  <span className="text-slate-600">
                                    混悬液 (20mg/mL 如美林混悬液)
                                  </span>
                                  <span className="font-semibold font-mono-tabular text-slate-900">
                                    {dosageCalc.ibuSuspMinMl} – {dosageCalc.ibuSuspMaxMl} mL
                                  </span>
                                </div>
                                <div className="flex justify-between py-2 border-b border-slate-100">
                                  <span className="text-slate-600">
                                    滴剂型 (40mg/mL 如美林滴剂)
                                  </span>
                                  <span className="font-semibold font-mono-tabular text-slate-900">
                                    {dosageCalc.ibuDropMinMl} – {dosageCalc.ibuDropMaxMl} mL
                                  </span>
                                </div>
                              </>
                            )}
                          </div>
                        </>
                      )}
                    </div>

                    <p className="mt-4 text-[11px] text-slate-500 leading-relaxed">
                      单次极量 ≤400mg；明显脱水、呕吐腹泻、胃溃疡或孕晚期禁用。
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: Myth Buster */}
        {activeTab === 'myths' && (
          <div className="space-y-3">
            {MYTHS.map((item) => {
              const isOpen = openMythId === item.id;
              return (
                <div
                  key={item.id}
                  className="bg-white border border-slate-200 rounded-xl overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenMythId(isOpen ? '' : item.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left px-5 sm:px-6 py-4 flex items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors cursor-pointer"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="text-xs font-semibold text-rose-700">
                        {item.verdict}
                      </div>
                      <div className="text-sm sm:text-base font-bold text-slate-900">
                        {item.myth}
                      </div>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-teal-700' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 pt-2 border-t border-slate-100 space-y-3 text-sm">
                      <div className="font-semibold text-teal-800">
                        循证真相：{item.truthTitle}
                      </div>
                      <p className="text-slate-600 leading-relaxed">{item.explanation}</p>
                      <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 text-xs text-slate-800 leading-relaxed">
                        <span className="font-semibold text-slate-900">正确做法：</span>
                        {item.correctAction}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
