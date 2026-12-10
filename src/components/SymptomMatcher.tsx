import { AlertTriangle, Check, ChevronRight, RotateCcw, ShieldAlert } from 'lucide-react';
import { useMemo, useState } from 'react';
import { MEDICATIONS, type Medication } from '../data/medications';
import { PATIENT_GROUPS, SYMPTOMS, type PatientGroup } from '../data/symptoms';

interface SymptomMatcherProps {
  onSelectMedication: (med: Medication) => void;
}

const PRESET_SCENARIOS = [
  {
    label: '典型甲流（突发高热+酸痛）',
    group: 'adult' as PatientGroup,
    symptoms: ['fever', 'body-ache', 'flu-48h', 'dry-cough'],
  },
  {
    label: '普通感冒（鼻塞+清涕+轻咽痛）',
    group: 'adult' as PatientGroup,
    symptoms: ['nasal-congestion', 'runny-nose', 'sore-throat'],
  },
  {
    label: '儿童发烧伴黄黏痰',
    group: 'child' as PatientGroup,
    symptoms: ['fever', 'wet-cough', 'nasal-congestion'],
  },
  {
    label: '孕期感冒发热咽痛',
    group: 'pregnant' as PatientGroup,
    symptoms: ['fever', 'sore-throat', 'nasal-congestion'],
  },
];

export function SymptomMatcher({ onSelectMedication }: SymptomMatcherProps) {
  const [patientGroup, setPatientGroup] = useState<PatientGroup>('adult');
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([
    'fever',
    'nasal-congestion',
    'sore-throat',
  ]);

  const activeGroupInfo = useMemo(
    () => PATIENT_GROUPS.find((g) => g.id === patientGroup) ?? PATIENT_GROUPS[0],
    [patientGroup]
  );

  const medById = useMemo(() => {
    const map = new Map<string, Medication>();
    for (const m of MEDICATIONS) {
      map.set(m.id, m);
    }
    return map;
  }, []);

  const toggleSymptom = (id: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const applyPreset = (group: PatientGroup, symptoms: string[]) => {
    setPatientGroup(group);
    setSelectedSymptoms(symptoms);
  };

  // Compute structured recommendations
  const analysis = useMemo(() => {
    const activeSymptomObjs = SYMPTOMS.filter((s) => selectedSymptoms.includes(s.id));

    const recommendedMap = new Map<
      string,
      {
        med: Medication;
        matchedSymptoms: string[];
        priority: '首选' | '备选';
        isBannedForGroup: boolean;
        groupAlert?: string;
      }
    >();

    const nonDrugCareSet = new Set<string>();
    const symptomWarnings: { symptomLabel: string; note: string }[] = [];

    for (const sym of activeSymptomObjs) {
      for (const care of sym.nonDrugCare) {
        nonDrugCareSet.add(care);
      }
      if (sym.warningNote) {
        symptomWarnings.push({ symptomLabel: sym.label, note: sym.warningNote });
      }

      const addDrug = (drugId: string, priority: '首选' | '备选') => {
        const med = medById.get(drugId);
        if (!med) return;
        const isBanned = activeGroupInfo.bannedOrCautionDrugIds.includes(drugId);
        const groupAlert = activeGroupInfo.specificAlerts[drugId];
        const existing = recommendedMap.get(drugId);
        if (existing) {
          if (!existing.matchedSymptoms.includes(sym.label)) {
            existing.matchedSymptoms.push(sym.label);
          }
          if (priority === '首选') existing.priority = '首选';
        } else {
          recommendedMap.set(drugId, {
            med,
            matchedSymptoms: [sym.label],
            priority,
            isBannedForGroup: isBanned,
            groupAlert,
          });
        }
      };

      sym.primaryDrugIds.forEach((id) => addDrug(id, '首选'));
      sym.secondaryDrugIds.forEach((id) => addDrug(id, '备选'));
    }

    const allEntries = Array.from(recommendedMap.values());
    const safeFirstLine = allEntries
      .filter((e) => !e.isBannedForGroup && e.priority === '首选')
      .sort((a, b) => b.matchedSymptoms.length - a.matchedSymptoms.length);

    const safeBackup = allEntries
      .filter((e) => !e.isBannedForGroup && e.priority === '备选')
      .sort((a, b) => b.matchedSymptoms.length - a.matchedSymptoms.length);

    const avoidedForGroup = allEntries.filter((e) => e.isBannedForGroup);

    const hasDualAntipyretic =
      safeFirstLine.some((e) => e.med.id === 'acetaminophen') &&
      safeFirstLine.some((e) => e.med.id === 'ibuprofen');

    const hasBothDryAndWetCough =
      selectedSymptoms.includes('dry-cough') && selectedSymptoms.includes('wet-cough');

    return {
      activeSymptomObjs,
      safeFirstLine,
      safeBackup,
      avoidedForGroup,
      nonDrugCare: Array.from(nonDrugCareSet),
      symptomWarnings,
      hasDualAntipyretic,
      hasBothDryAndWetCough,
    };
  }, [selectedSymptoms, activeGroupInfo, medById]);

  const symptomGroups: ('全身症状' | '鼻咽症状' | '下气道症状' | '特殊警示')[] = [
    '全身症状',
    '鼻咽症状',
    '下气道症状',
    '特殊警示',
  ];

  return (
    <section
      id="symptom-matcher"
      className="py-16 lg:py-20 bg-white border-y border-slate-200 scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-teal-700 mb-2">
              02. 智能症状对症选药引擎
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              不同症状，精确匹配单方循证用药
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              先选择适用人群，再勾选当前出现的一个或多个症状。系统将自动过滤该人群的禁忌药物，优先输出单一成分一线药物与配套物理护理方案。
            </p>
          </div>

          {/* Quick Scenario Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-500 mr-1">常见场景一键体验：</span>
            {PRESET_SCENARIOS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => applyPreset(preset.group, preset.symptoms)}
                className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200/80 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Step 1: Patient Group Selector */}
        <div className="mb-8">
          <div className="text-xs font-semibold text-slate-500 mb-3">
            第一步 · 选择用药人群（动态激活儿童 / 孕哺 / 慢病安全过滤）
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {PATIENT_GROUPS.map((group) => {
              const isSelected = group.id === patientGroup;
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setPatientGroup(group.id)}
                  className={`text-left p-4 rounded-xl border transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                    isSelected
                      ? 'bg-teal-50/60 border-teal-600 ring-1 ring-teal-600/20'
                      : 'bg-slate-50/70 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-sm font-semibold ${
                        isSelected ? 'text-teal-900' : 'text-slate-900'
                      }`}
                    >
                      {group.label}
                    </span>
                    {isSelected && (
                      <span className="text-xs font-medium text-teal-700">当前人群</span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 mt-1">{group.subtitle}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Two-Column Workbench: Left Symptoms Picker, Right Computed Medication Plan */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 5 Cols: Symptom Selection */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center justify-between">
              <div className="text-xs font-semibold text-slate-500">
                第二步 · 勾选当前症状（已选{' '}
                <span className="font-mono-tabular text-teal-700">
                  {selectedSymptoms.length}
                </span>{' '}
                项）
              </div>
              {selectedSymptoms.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedSymptoms([])}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-800 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  清空已选
                </button>
              )}
            </div>

            <div className="space-y-5">
              {symptomGroups.map((groupName) => {
                const items = SYMPTOMS.filter((s) => s.group === groupName);
                return (
                  <div key={groupName}>
                    <div className="text-xs font-medium text-slate-400 mb-2">
                      {groupName}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                      {items.map((sym) => {
                        const checked = selectedSymptoms.includes(sym.id);
                        return (
                          <button
                            key={sym.id}
                            type="button"
                            onClick={() => toggleSymptom(sym.id)}
                            aria-pressed={checked}
                            className={`w-full text-left px-3.5 py-3 rounded-lg border transition-all duration-150 flex items-start justify-between gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                              checked
                                ? 'bg-teal-50/50 border-teal-600 text-slate-900'
                                : 'bg-white border-slate-200 hover:border-slate-300 text-slate-700'
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="text-sm font-semibold leading-snug">
                                {sym.label}
                              </div>
                              <div className="text-xs text-slate-500 mt-0.5 truncate">
                                {sym.clinicalTerm}
                              </div>
                            </div>
                            <span
                              className={`w-5 h-5 rounded flex items-center justify-center shrink-0 mt-0.5 border transition-colors ${
                                checked
                                  ? 'bg-teal-700 border-teal-700 text-white'
                                  : 'bg-white border-slate-300'
                              }`}
                            >
                              {checked && <Check className="w-3.5 h-3.5" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right 7 Cols: Dynamic Recommendation Plan */}
          <div className="lg:col-span-7 space-y-5">
            {/* Active Patient Group Safety Principles */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <h3 className="text-sm font-semibold text-slate-900">
                  {activeGroupInfo.label} · 核心用药安全守则
                </h3>
                <span className="text-xs text-slate-500">已自动应用于右侧过滤</span>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-700 leading-relaxed">
                {activeGroupInfo.corePrinciples.map((rule) => (
                  <li key={rule} className="flex items-start gap-2">
                    <span className="text-teal-700 font-bold" aria-hidden="true">
                      ·
                    </span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

            {selectedSymptoms.length === 0 ? (
              <div className="border border-dashed border-slate-300 rounded-xl p-10 text-center bg-slate-50/50">
                <p className="text-sm font-medium text-slate-700">
                  请在左侧勾选您当前的症状，或点击上方常见场景一键生成对症用药方案。
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                {/* Smart Conflict / Choice Callouts */}
                {(analysis.hasDualAntipyretic || analysis.hasBothDryAndWetCough) && (
                  <div className="bg-amber-50/80 border border-amber-200 rounded-xl p-4 space-y-2 text-xs text-amber-950 leading-relaxed">
                    <div className="flex items-center gap-2 font-semibold text-amber-900">
                      <AlertTriangle className="w-4 h-4 shrink-0" />
                      智能用药组合提醒
                    </div>
                    {analysis.hasDualAntipyretic && (
                      <p>
                        对乙酰氨基酚与布洛芬均被列为退热镇痛首选——请<strong>任选其一</strong>单用即可，不推荐常规交替或同时服用，更切勿与含对乙酰氨基酚的复方感冒药叠加。
                      </p>
                    )}
                    {analysis.hasBothDryAndWetCough && (
                      <p>
                        您同时勾选了“干咳”与“湿咳有痰”：只要气道有明显黏痰/黄痰，应<strong>以祛痰药（氨溴索/乙酰半胱氨酸）为主</strong>，避免联用强效中枢镇咳药（右美沙芬）导致痰液滞留。
                      </p>
                    )}
                  </div>
                )}

                {/* First-Line Single-Ingredient Medications */}
                <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
                  <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-slate-100">
                    <div>
                      <h3 className="text-base font-bold text-slate-900">
                        一线对症推荐方案（优先单方成分）
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        点击任意药物查看精准剂量、半衰期、特殊人群分级与药物交互档案
                      </p>
                    </div>
                    <span className="text-xs font-mono-tabular text-teal-700 font-semibold shrink-0">
                      {analysis.safeFirstLine.length} 项匹配
                    </span>
                  </div>

                  {analysis.safeFirstLine.length === 0 ? (
                    <p className="py-6 text-sm text-slate-500">
                      针对当前人群与症状组合，优先采取下方物理护理或请执业医师面诊评估。
                    </p>
                  ) : (
                    <div className="divide-y divide-slate-100 mt-1">
                      {analysis.safeFirstLine.map((entry) => (
                        <button
                          key={entry.med.id}
                          type="button"
                          onClick={() => onSelectMedication(entry.med)}
                          className="w-full text-left py-4 flex items-start justify-between gap-4 group cursor-pointer hover:bg-slate-50/80 -mx-2 px-2 rounded-lg transition-colors"
                        >
                          <div className="space-y-1.5 min-w-0">
                            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                              <span className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-teal-700 transition-colors">
                                {entry.med.genericName}
                              </span>
                              <span className="text-xs text-slate-500">
                                {entry.med.brandNames.slice(0, 2).join(' / ')}
                              </span>
                            </div>

                            <div className="text-xs text-slate-500">
                              <span className="text-emerald-700 font-semibold">
                                {entry.med.evidenceGrade}
                              </span>
                              <span className="mx-1.5" aria-hidden="true">·</span>
                              <span>{entry.med.rxStatus}</span>
                              <span className="mx-1.5" aria-hidden="true">·</span>
                              <span>针对：{entry.matchedSymptoms.join('、')}</span>
                            </div>

                            <p className="text-xs text-slate-600 leading-relaxed">
                              {patientGroup === 'child'
                                ? entry.med.pediatricNote
                                : patientGroup === 'pregnant'
                                  ? entry.med.pregnancyNote
                                  : patientGroup === 'elderly'
                                    ? entry.med.elderlyOrChronicNote
                                    : entry.med.adultDosage}
                            </p>

                            {entry.groupAlert && (
                              <p className="text-xs font-medium text-amber-800 bg-amber-50/90 px-2.5 py-1.5 rounded-md border border-amber-200/80">
                                提示：{entry.groupAlert}
                              </p>
                            )}
                          </div>

                          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-teal-700 group-hover:translate-x-0.5 transition-all shrink-0 mt-1" />
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Secondary Backup Options */}
                  {analysis.safeBackup.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-slate-200">
                      <div className="text-xs font-semibold text-slate-500 mb-2.5">
                        辅助与备选药物（按需单选，点击看详情）
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {analysis.safeBackup.map((entry) => (
                          <button
                            key={entry.med.id}
                            type="button"
                            onClick={() => onSelectMedication(entry.med)}
                            className="text-left p-3 rounded-lg border border-slate-200 hover:border-teal-600/60 hover:bg-slate-50 transition-colors cursor-pointer"
                          >
                            <div className="text-sm font-semibold text-slate-900">
                              {entry.med.genericName}
                            </div>
                            <div className="text-xs text-slate-500 mt-0.5">
                              {entry.med.rxStatus} · 针对 {entry.matchedSymptoms.join('、')}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Automatically Filtered Out / Contraindicated Drugs for this Group */}
                {analysis.avoidedForGroup.length > 0 && (
                  <div className="bg-rose-50/60 border border-rose-200 rounded-xl p-5">
                    <div className="flex items-center gap-2 text-sm font-bold text-rose-900 mb-2">
                      <ShieldAlert className="w-4 h-4 shrink-0 text-rose-700" />
                      已为「{activeGroupInfo.label}」自动拦截的慎用/禁用药物
                    </div>
                    <div className="space-y-2 text-xs text-rose-900/90">
                      {analysis.avoidedForGroup.map((entry) => (
                        <div
                          key={entry.med.id}
                          className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 py-1.5 border-b border-rose-200/60 last:border-b-0"
                        >
                          <button
                            type="button"
                            onClick={() => onSelectMedication(entry.med)}
                            className="font-semibold text-rose-950 underline decoration-rose-300 hover:decoration-rose-700 text-left cursor-pointer"
                          >
                            {entry.med.genericName}
                          </button>
                          <span className="text-rose-800">
                            {entry.groupAlert ||
                              (patientGroup === 'child'
                                ? entry.med.pediatricNote
                                : patientGroup === 'pregnant'
                                  ? entry.med.pregnancyNote
                                  : entry.med.elderlyOrChronicNote)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Symptom Specific Warnings + Non-Drug Care */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
                    <h4 className="text-sm font-semibold text-slate-900 mb-2.5">
                      配套循证非药物物理护理
                    </h4>
                    <ul className="space-y-2 text-xs text-slate-700 leading-relaxed">
                      {analysis.nonDrugCare.slice(0, 6).map((care) => (
                        <li key={care} className="flex items-start gap-2">
                          <span className="text-teal-700 font-bold" aria-hidden="true">
                            ·
                          </span>
                          <span>{care}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
                    <h4 className="text-sm font-semibold text-slate-900 mb-2.5">
                      当前症状关键临床警示
                    </h4>
                    {analysis.symptomWarnings.length > 0 ? (
                      <ul className="space-y-2 text-xs text-slate-700 leading-relaxed">
                        {analysis.symptomWarnings.map((w) => (
                          <li key={w.symptomLabel}>
                            <span className="font-semibold text-slate-900">
                              {w.symptomLabel}：
                            </span>
                            {w.note}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-xs text-slate-600 leading-relaxed">
                        若症状持续超过 5–7 天无缓解、高热超过 3 天不退，或好转后再次突然加重，请及时前往呼吸内科或发热门诊评估。
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
