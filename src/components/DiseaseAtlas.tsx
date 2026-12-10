import { ArrowLeftRight, Info } from 'lucide-react';
import { useMemo, useState } from 'react';
import { DISEASES, type DiseaseProfile } from '../data/diseases';

const VIRUS_IMAGE_PATH = '/src/assets/images/card_virus_mechanisms_1796875783243.jpg';

export function DiseaseAtlas() {
  const [selectedId, setSelectedId] = useState<string>('influenza');
  const [compareId, setCompareId] = useState<string>('common-cold');
  const [viewMode, setViewMode] = useState<'detail' | 'compare'>('detail');
  const [hoveredDayIdx, setHoveredDayIdx] = useState<number>(1);
  const [imgFailed, setImgFailed] = useState(false);

  const selectedDisease = useMemo(
    () => DISEASES.find((d) => d.id === selectedId) ?? DISEASES[0],
    [selectedId]
  );

  const compareDisease = useMemo(
    () => DISEASES.find((d) => d.id === compareId) ?? DISEASES[0],
    [compareId]
  );

  const activePoint = selectedDisease.curve[hoveredDayIdx] ?? selectedDisease.curve[0];

  // SVG chart dimensions
  const chartW = 620;
  const chartH = 220;
  const padL = 44;
  const padR = 24;
  const padT = 20;
  const padB = 34;
  const plotW = chartW - padL - padR;
  const plotH = chartH - padT - padB;

  const getX = (idx: number, total: number) =>
    padL + (idx / Math.max(total - 1, 1)) * plotW;

  const getTempY = (temp: number) => {
    const minT = 36.2;
    const maxT = 40.4;
    const ratio = (temp - minT) / (maxT - minT);
    return padT + plotH - Math.min(Math.max(ratio, 0), 1) * plotH;
  };

  const getScoreY = (score: number) => {
    const ratio = score / 100;
    return padT + plotH - ratio * plotH;
  };

  const buildSmoothPath = (points: { x: number; y: number }[]) => {
    if (points.length === 0) return '';
    return points
      .map((pt, i) => {
        if (i === 0) return `M ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`;
        const prev = points[i - 1];
        const midX = ((prev.x + pt.x) / 2).toFixed(1);
        return `C ${midX} ${prev.y.toFixed(1)}, ${midX} ${pt.y.toFixed(1)}, ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`;
      })
      .join(' ');
  };

  const tempPoints = selectedDisease.curve.map((pt, i) => ({
    x: getX(i, selectedDisease.curve.length),
    y: getTempY(pt.temp),
  }));

  const symptomPoints = selectedDisease.curve.map((pt, i) => ({
    x: getX(i, selectedDisease.curve.length),
    y: getScoreY(pt.symptomScore),
  }));

  const tempPath = buildSmoothPath(tempPoints);
  const symptomPath = buildSmoothPath(symptomPoints);

  const compareRows: { label: string; getValue: (d: DiseaseProfile) => string }[] = [
    { label: '核心病原体', getValue: (d) => `${d.pathogenType} · ${d.pathogens}` },
    { label: '起病速度', getValue: (d) => d.onsetSpeed },
    { label: '潜伏期', getValue: (d) => d.incubation },
    { label: '典型发热特征', getValue: (d) => `${d.feverProfile}（峰值 ${d.peakFever}）` },
    { label: '标志性核心症状', getValue: (d) => d.hallmarkSymptoms.join('；') },
    { label: '传染窗口期', getValue: (d) => d.contagiousWindow },
    { label: '推荐检测手段', getValue: (d) => d.diagnosticTest },
    { label: '特效药 / 核心方案', getValue: (d) => d.specificTreatment },
    { label: '是否需要抗生素', getValue: (d) => d.antibioticNeeded },
    { label: '典型病程周期', getValue: (d) => d.typicalDuration },
    { label: '重点高危人群', getValue: (d) => d.highRiskGroups },
  ];

  return (
    <section id="diseases" className="py-16 lg:py-20 scroll-mt-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Mode Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-teal-700 mb-2">
              01. 呼吸道感染病症图谱与鉴别诊断
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              同样是发烧咳嗽，到底得了哪一种？
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              普通感冒、甲乙流、新冠、肺炎支原体、RSV 与细菌性扁桃体炎的发热曲线与治疗窗口截然不同。点击切换病症查看逐日演变，或开启双病种并排对照。
            </p>
          </div>

          <div
            role="tablist"
            aria-label="病症视图切换"
            className="inline-flex items-center p-1 bg-slate-200/70 rounded-lg self-start md:self-auto shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'detail'}
              onClick={() => setViewMode('detail')}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'detail'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              单病症深度图谱
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'compare'}
              onClick={() => setViewMode('compare')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'compare'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ArrowLeftRight className="w-3.5 h-3.5" />
              双病种并排鉴别
            </button>
          </div>
        </div>

        {viewMode === 'detail' ? (
          <div className="space-y-6">
            {/* 6-Disease Selector Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
              {DISEASES.map((disease) => {
                const isSelected = disease.id === selectedDisease.id;
                return (
                  <button
                    key={disease.id}
                    type="button"
                    onClick={() => {
                      setSelectedId(disease.id);
                      setHoveredDayIdx(1);
                    }}
                    className={`text-left px-3.5 py-3 rounded-lg border transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                      isSelected
                        ? 'bg-white border-teal-600 ring-1 ring-teal-600/20'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="text-xs text-slate-500 mb-1 truncate">
                      {disease.pathogenType} · {disease.peakFever}
                    </div>
                    <div
                      className={`text-sm font-semibold truncate ${
                        isSelected ? 'text-teal-800' : 'text-slate-900'
                      }`}
                    >
                      {disease.name}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Detail Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Left 7 Cols: Interactive Course Curve + Key Clinical Specs */}
              <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-slate-100">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">
                        {selectedDisease.name}
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {selectedDisease.englishName} · 病原类型：{selectedDisease.pathogenType} · 潜伏期 {selectedDisease.incubation}
                      </p>
                    </div>
                    <span className="text-xs font-medium font-mono-tabular text-slate-600">
                      典型病程 {selectedDisease.typicalDuration}
                    </span>
                  </div>

                  <p className="mt-4 text-sm text-slate-700 leading-relaxed">
                    {selectedDisease.clinicalSummary}
                  </p>

                  {/* Interactive SVG Course Visualizer */}
                  <div className="mt-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-semibold text-slate-800">
                        逐日体温与症状负荷演变曲线（悬停或点击节点查看分期）
                      </span>
                      <div className="flex items-center gap-4 text-xs text-slate-500">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-3 h-0.5 bg-rose-600 inline-block" />
                          典型体温 (°C)
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-3 h-0.5 bg-teal-600 inline-block border-t border-dashed border-teal-600" />
                          症状综合强度
                        </span>
                      </div>
                    </div>

                    <div className="bg-slate-50/80 border border-slate-200/80 rounded-lg p-3">
                      <svg
                        viewBox={`0 0 ${chartW} ${chartH}`}
                        className="w-full h-auto overflow-visible select-none"
                        role="img"
                        aria-label={`${selectedDisease.name}逐日体温与症状强度变化图`}
                      >
                        {/* Horizontal temperature grid lines */}
                        {[37, 38, 39, 40].map((t) => {
                          const y = getTempY(t);
                          return (
                            <g key={t}>
                              <line
                                x1={padL}
                                x2={chartW - padR}
                                y1={y}
                                y2={y}
                                stroke="#E2E8F0"
                                strokeWidth="1"
                                strokeDasharray={t === 38 ? '4 3' : undefined}
                              />
                              <text
                                x={padL - 8}
                                y={y + 4}
                                textAnchor="end"
                                className="fill-slate-400 text-[10px] font-mono-tabular"
                              >
                                {t}°C
                              </text>
                            </g>
                          );
                        })}

                        {/* Symptom intensity curve */}
                        <path
                          d={symptomPath}
                          fill="none"
                          stroke="#0D9488"
                          strokeWidth="2"
                          strokeDasharray="5 4"
                          opacity="0.75"
                        />

                        {/* Temperature curve */}
                        <path
                          d={tempPath}
                          fill="none"
                          stroke="#E11D48"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />

                        {/* Active vertical crosshair */}
                        {tempPoints[hoveredDayIdx] && (
                          <line
                            x1={tempPoints[hoveredDayIdx].x}
                            x2={tempPoints[hoveredDayIdx].x}
                            y1={padT}
                            y2={padT + plotH}
                            stroke="#94A3B8"
                            strokeWidth="1"
                            strokeDasharray="3 3"
                          />
                        )}

                        {/* Interactive data points */}
                        {selectedDisease.curve.map((pt, i) => {
                          const tx = tempPoints[i].x;
                          const ty = tempPoints[i].y;
                          const sy = symptomPoints[i].y;
                          const isHovered = i === hoveredDayIdx;
                          return (
                            <g
                              key={pt.label}
                              className="cursor-pointer"
                              onMouseEnter={() => setHoveredDayIdx(i)}
                              onClick={() => setHoveredDayIdx(i)}
                            >
                              {/* Invisible wider hit column */}
                              <rect
                                x={tx - 26}
                                y={padT}
                                width={52}
                                height={plotH + 28}
                                fill="transparent"
                              />
                              <circle
                                cx={tx}
                                cy={sy}
                                r={isHovered ? 4.5 : 3}
                                fill="#FFFFFF"
                                stroke="#0D9488"
                                strokeWidth="2"
                              />
                              <circle
                                cx={tx}
                                cy={ty}
                                r={isHovered ? 6 : 4}
                                fill={isHovered ? '#E11D48' : '#FFFFFF'}
                                stroke="#E11D48"
                                strokeWidth="2.5"
                              />
                              <text
                                x={tx}
                                y={chartH - 10}
                                textAnchor="middle"
                                className={`text-[11px] font-mono-tabular ${
                                  isHovered
                                    ? 'fill-slate-900 font-semibold'
                                    : 'fill-slate-500'
                                }`}
                              >
                                {pt.label}
                              </text>
                            </g>
                          );
                        })}
                      </svg>

                      {/* Live Crosshair Readout Bar */}
                      <div className="mt-2 pt-2.5 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div className="flex flex-wrap items-center gap-3 text-slate-700">
                          <span className="font-semibold text-slate-900 font-mono-tabular">
                            第 {activePoint.day} 天 · {activePoint.phase}
                          </span>
                          <span className="text-slate-400">|</span>
                          <span className="font-mono-tabular text-rose-700 font-medium">
                            典型体温 {activePoint.temp.toFixed(1)}°C
                          </span>
                          <span className="text-slate-400">|</span>
                          <span className="font-mono-tabular text-teal-700 font-medium">
                            症状负荷 {activePoint.symptomScore}/100
                          </span>
                        </div>
                        <span className="text-slate-600">{activePoint.note}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom 3-Col Structured Quick Facts */}
                <div className="mt-6 pt-5 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                  <div>
                    <div className="text-slate-500 mb-1">起病方式与热型</div>
                    <div className="font-medium text-slate-900 leading-relaxed">
                      {selectedDisease.onsetSpeed}；{selectedDisease.feverProfile}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-500 mb-1">传染窗口期</div>
                    <div className="font-medium text-slate-900 leading-relaxed">
                      {selectedDisease.contagiousWindow}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-500 mb-1">抗生素使用判定</div>
                    <div
                      className={`font-semibold leading-relaxed ${
                        selectedDisease.antibioticNeeded.includes('不需要')
                          ? 'text-emerald-700'
                          : 'text-amber-700'
                      }`}
                    >
                      {selectedDisease.antibioticNeeded}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right 5 Cols: Clinical Checklist & Diagnostic / Treatment Guidance */}
              <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
                <div className="relative h-40 bg-slate-100 border-b border-slate-200 shrink-0">
                  {!imgFailed ? (
                    <img
                      src={VIRUS_IMAGE_PATH}
                      alt="呼吸道病原体显微结构科学可视化"
                      referrerPolicy="no-referrer"
                      onError={() => setImgFailed(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-slate-100 to-slate-200" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent flex items-end p-4">
                    <div className="text-white">
                      <div className="text-xs text-slate-200">病原学构成</div>
                      <div className="text-sm font-medium leading-snug mt-0.5">
                        {selectedDisease.pathogens}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-5 sm:p-6 space-y-5 flex-1 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-xs font-semibold text-slate-500 mb-2">
                        标志性核心表现
                      </h4>
                      <ul className="space-y-1.5 text-sm text-slate-800">
                        {selectedDisease.hallmarkSymptoms.map((sym) => (
                          <li key={sym} className="flex items-start gap-2">
                            <span className="text-teal-700 font-semibold mt-0.5" aria-hidden="true">
                              —
                            </span>
                            <span>{sym}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-slate-100">
                      <h4 className="text-xs font-semibold text-slate-500 mb-1.5">
                        推荐实验室检测手段
                      </h4>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {selectedDisease.diagnosticTest}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-100">
                      <h4 className="text-xs font-semibold text-slate-500 mb-1.5">
                        对因特效药与临床治疗策略
                      </h4>
                      <p className="text-sm text-slate-900 font-medium leading-relaxed">
                        {selectedDisease.specificTreatment}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-start gap-2 text-xs text-slate-600 bg-slate-50 -mx-5 sm:-mx-6 -mb-5 sm:-mb-6 px-5 sm:px-6 py-4">
                    <Info className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="font-semibold text-slate-800">重点高危人群：</span>
                      {selectedDisease.highRiskGroups}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Side-by-Side Dual Disease Comparator */
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="p-4 sm:p-5 bg-slate-50 border-b border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="compare-a" className="block text-xs font-medium text-slate-500 mb-1.5">
                  对照病症 A
                </label>
                <select
                  id="compare-a"
                  value={selectedId}
                  onChange={(e) => setSelectedId(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm font-semibold text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600 cursor-pointer"
                >
                  {DISEASES.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name}（{d.pathogenType}）
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="compare-b" className="block text-xs font-medium text-slate-500 mb-1.5">
                  对照病症 B
                </label>
                <select
                  id="compare-b"
                  value={compareId}
                  onChange={(e) => setCompareId(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm font-semibold text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600 cursor-pointer"
                >
                  {DISEASES.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name}（{d.pathogenType}）
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-xs text-slate-500 bg-white">
                    <th className="py-3.5 px-4 sm:px-6 font-medium w-[150px] sm:w-[190px]">
                      临床鉴别维度
                    </th>
                    <th className="py-3.5 px-4 sm:px-6 font-semibold text-teal-800 w-[40%]">
                      {selectedDisease.name}
                    </th>
                    <th className="py-3.5 px-4 sm:px-6 font-semibold text-slate-900 w-[40%]">
                      {compareDisease.name}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {compareRows.map((row) => (
                    <tr key={row.label} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3.5 px-4 sm:px-6 text-xs font-semibold text-slate-500 align-top">
                        {row.label}
                      </td>
                      <td className="py-3.5 px-4 sm:px-6 text-slate-800 leading-relaxed align-top">
                        {row.getValue(selectedDisease)}
                      </td>
                      <td className="py-3.5 px-4 sm:px-6 text-slate-800 leading-relaxed align-top">
                        {row.getValue(compareDisease)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
