import { ChevronRight, Plus, Search, X } from 'lucide-react';
import { useDeferredValue, useMemo, useState } from 'react';
import {
  DRUG_CATEGORIES,
  MEDICATIONS,
  type DrugCategory,
  type Medication,
} from '../data/medications';

const PHARM_IMAGE_PATH = '/src/assets/images/card_pharmacology_precision_1796875785951.jpg';

interface MedicationLibraryProps {
  onSelectMedication: (med: Medication) => void;
  checkerDrugIds: string[];
  onToggleCheckerDrug: (drugId: string) => void;
}

export function MedicationLibrary({
  onSelectMedication,
  checkerDrugIds,
  onToggleCheckerDrug,
}: MedicationLibraryProps) {
  const [activeCategory, setActiveCategory] = useState<DrugCategory | '全部'>('全部');
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const [imgFailed, setImgFailed] = useState(false);

  const filteredMeds = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return MEDICATIONS.filter((med) => {
      if (activeCategory !== '全部' && med.category !== activeCategory) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        med.genericName,
        ...med.brandNames,
        med.category,
        med.mechanism,
        ...med.activeIngredients.map((i) => i.name),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeCategory, deferredQuery]);

  return (
    <section id="medications" className="py-16 lg:py-20 scroll-mt-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header with Studio Visual Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-8">
          <div className="lg:col-span-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-teal-700 mb-2">
                03. 循证药物临床百科与复方透明拆解
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                看懂通用名与活性成分，不再被商品名迷惑
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                支持按通用名、常见商品名（如泰诺林、美林、达菲、速福达、沐舒坦、999感冒灵）或活性成分瞬间检索。所有复方感冒药均透明列出单片/单袋成分毫克数，支持一键加入“联用安全核查器”。
              </p>
            </div>

            {/* Instant Search Bar */}
            <div className="mt-6 relative max-w-xl">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="搜索药名、商品名或成分：如 泰诺、布洛芬、奥司他韦、对乙酰氨基酚..."
                aria-label="搜索药物百科"
                className="w-full pl-10 pr-10 py-3 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600 transition-shadow"
              />
              {query && (
                <button
                  type="button"
                  aria-label="清除搜索词"
                  onClick={() => setQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-4 hidden lg:block">
            <div className="relative h-full min-h-[180px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              {!imgFailed ? (
                <img
                  src={PHARM_IMAGE_PATH}
                  alt="药理学精密量器与透明玻璃药瓶静物摄影"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-slate-100 to-slate-200" />
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent p-4">
                <p className="text-xs font-medium text-white leading-snug">
                  单方优先原则：缺什么症状补什么药，避免为不需要的成分承担肝肾代谢负担。
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Category Segmented Filter Bar */}
        <div
          role="tablist"
          aria-label="药物分类筛选"
          className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-200/70 rounded-xl mb-6"
        >
          {(['全部', ...DRUG_CATEGORIES] as const).map((cat) => {
            const isActive = activeCategory === cat;
            const count =
              cat === '全部'
                ? MEDICATIONS.length
                : MEDICATIONS.filter((m) => m.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat}{' '}
                <span className="font-mono-tabular text-xs text-slate-400 ml-0.5">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Medication Cards Grid */}
        {filteredMeds.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
            <p className="text-sm font-medium text-slate-700">
              未找到匹配「{query}」的药物记录，试试搜索“对乙酰氨基酚”、“奥司他韦”或切换至全部分类。
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveCategory('全部');
              }}
              className="mt-4 px-4 py-2 text-xs font-semibold text-teal-800 bg-teal-50 hover:bg-teal-100 rounded-lg transition-colors cursor-pointer"
            >
              重置筛选条件
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredMeds.map((med) => {
              const inChecker = checkerDrugIds.includes(med.id);
              const gradeColor =
                med.evidenceGrade === '一线首选'
                  ? 'text-emerald-700'
                  : med.evidenceGrade === '精准处方'
                    ? 'text-sky-700'
                    : med.evidenceGrade === '复方慎选'
                      ? 'text-amber-700'
                      : 'text-slate-600';

              return (
                <article
                  key={med.id}
                  className="bg-white border border-slate-200 hover:border-slate-300 rounded-xl p-5 flex flex-col justify-between transition-colors duration-150"
                >
                  <div>
                    {/* Quiet unboxed metadata kicker */}
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2">
                      <span className="truncate">
                        {med.category} · {med.rxStatus}
                      </span>
                      <span className={`font-semibold shrink-0 ${gradeColor}`}>
                        {med.evidenceGrade}
                      </span>
                    </div>

                    {/* Title & Brand Names */}
                    <h3 className="text-base font-bold text-slate-900 leading-snug">
                      {med.genericName}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 truncate">
                      常见名：{med.brandNames.join(' · ')}
                    </p>

                    {/* Active Ingredients Breakdown */}
                    <div className="mt-3.5 pt-3 border-t border-slate-100 space-y-1">
                      <div className="text-[11px] font-medium text-slate-400">
                        核心活性成分
                      </div>
                      <div className="text-xs text-slate-800 font-medium leading-relaxed">
                        {med.activeIngredients
                          .map((ing) =>
                            ing.amountPerDose
                              ? `${ing.name}（${ing.amountPerDose}）`
                              : ing.name
                          )
                          .join(' + ')}
                      </div>
                    </div>

                    {/* Mechanism / Compound Warning */}
                    <p className="mt-3 text-xs text-slate-600 leading-relaxed line-clamp-3">
                      {med.isCompound && med.compoundWarning
                        ? med.compoundWarning + '。' + med.mechanism
                        : med.mechanism}
                    </p>
                  </div>

                  {/* Card Actions */}
                  <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleCheckerDrug(med.id)}
                      className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        inChecker
                          ? 'bg-teal-50 text-teal-800 hover:bg-teal-100'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                      }`}
                    >
                      <Plus
                        className={`w-3.5 h-3.5 transition-transform ${
                          inChecker ? 'rotate-45' : ''
                        }`}
                      />
                      {inChecker ? '已加入核查' : '加入联用核查'}
                    </button>

                    <button
                      type="button"
                      onClick={() => onSelectMedication(med)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-900 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      完整临床档案
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
