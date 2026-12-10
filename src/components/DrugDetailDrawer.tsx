import { AlertTriangle, Plus, X } from 'lucide-react';
import { useEffect } from 'react';
import type { Medication } from '../data/medications';

interface DrugDetailDrawerProps {
  medication: Medication | null;
  onClose: () => void;
  inChecker: boolean;
  onToggleChecker: (id: string) => void;
  onJumpToChecker: () => void;
}

export function DrugDetailDrawer({
  medication,
  onClose,
  inChecker,
  onToggleChecker,
  onJumpToChecker,
}: DrugDetailDrawerProps) {
  useEffect(() => {
    if (!medication) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [medication, onClose]);

  if (!medication) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drug-drawer-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white h-full overflow-y-auto border-l border-slate-200 flex flex-col justify-between shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          {/* Sticky Drawer Header */}
          <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-slate-200 px-6 py-4 flex items-start justify-between gap-4">
            <div>
              <div className="text-xs text-slate-500">
                {medication.category} · {medication.rxStatus} ·{' '}
                <span className="font-semibold text-teal-700">
                  {medication.evidenceGrade}
                </span>
              </div>
              <h3
                id="drug-drawer-title"
                className="text-xl font-bold text-slate-900 mt-1"
              >
                {medication.genericName}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                常见商品名：{medication.brandNames.join(' · ')}
              </p>
            </div>
            <button
              type="button"
              aria-label="关闭药物详情"
              onClick={onClose}
              className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Body */}
          <div className="p-6 space-y-6 text-sm">
            {/* Compound Warning Banner if applicable */}
            {medication.isCompound && medication.compoundWarning && (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs text-amber-950 leading-relaxed">
                <div className="flex items-center gap-2 font-bold text-amber-900 mb-1">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  复方多成分药物警示
                </div>
                <p>{medication.compoundWarning}</p>
              </div>
            )}

            {/* Active Ingredients */}
            <div>
              <h4 className="text-xs font-semibold text-slate-500 mb-2">
                活性药物成分明细
              </h4>
              <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg bg-slate-50/70">
                {medication.activeIngredients.map((ing) => (
                  <div
                    key={ing.name}
                    className="px-4 py-2.5 flex items-center justify-between gap-3 text-xs"
                  >
                    <span className="font-semibold text-slate-900">{ing.name}</span>
                    {ing.amountPerDose && (
                      <span className="font-mono-tabular text-slate-600">
                        {ing.amountPerDose}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Mechanism */}
            <div>
              <h4 className="text-xs font-semibold text-slate-500 mb-1.5">
                药理作用机制
              </h4>
              <p className="text-slate-700 leading-relaxed">{medication.mechanism}</p>
            </div>

            {/* Dosage & Ceiling */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 border border-slate-200 rounded-xl p-4">
              <div>
                <div className="text-xs text-slate-500 mb-1">成人常规用法用量</div>
                <div className="text-xs sm:text-sm font-semibold text-slate-900 leading-relaxed font-mono-tabular">
                  {medication.adultDosage}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500 mb-1">24 小时极量红线</div>
                <div className="text-xs sm:text-sm font-semibold text-rose-700 leading-relaxed font-mono-tabular">
                  {medication.maxDailyDose}
                </div>
              </div>
              <div className="sm:col-span-2 pt-3 border-t border-slate-200/80">
                <span className="text-xs text-slate-500">起效与维持时间：</span>
                <span className="text-xs font-medium text-slate-800 font-mono-tabular">
                  {medication.onsetAndDuration}
                </span>
              </div>
            </div>

            {/* Special Populations */}
            <div className="space-y-3">
              <h4 className="text-xs font-semibold text-slate-500">
                特殊人群循证分级
              </h4>
              <div className="space-y-2.5 text-xs leading-relaxed">
                <div className="p-3.5 rounded-lg border border-slate-200 bg-white">
                  <div className="font-semibold text-slate-900 mb-1">儿童与婴幼儿</div>
                  <p className="text-slate-600">{medication.pediatricNote}</p>
                </div>
                <div className="p-3.5 rounded-lg border border-slate-200 bg-white">
                  <div className="font-semibold text-slate-900 mb-1">妊娠与哺乳期</div>
                  <p className="text-slate-600">{medication.pregnancyNote}</p>
                </div>
                <div className="p-3.5 rounded-lg border border-slate-200 bg-white">
                  <div className="font-semibold text-slate-900 mb-1">
                    老年人与慢病/肝肾功能
                  </div>
                  <p className="text-slate-600">{medication.elderlyOrChronicNote}</p>
                </div>
              </div>
            </div>

            {/* Key Warnings */}
            <div>
              <h4 className="text-xs font-semibold text-rose-700 mb-2">
                核心安全警示
              </h4>
              <ul className="space-y-2 text-xs text-slate-800 leading-relaxed">
                {medication.keyWarnings.map((w) => (
                  <li
                    key={w}
                    className="p-3 rounded-lg bg-rose-50/70 border border-rose-200/80"
                  >
                    {w}
                  </li>
                ))}
              </ul>
            </div>

            {/* Drug-Drug Interactions */}
            <div>
              <h4 className="text-xs font-semibold text-slate-500 mb-1.5">
                需警惕的药物/饮食相互作用
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                {medication.interactions.join(' · ')}
              </p>
            </div>
          </div>
        </div>

        {/* Sticky Footer Action */}
        <div className="sticky bottom-0 bg-white border-t border-slate-200 px-6 py-4 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onToggleChecker(medication.id)}
            className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
              inChecker
                ? 'bg-teal-50 border-teal-600 text-teal-800'
                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Plus className={`w-4 h-4 ${inChecker ? 'rotate-45' : ''}`} />
            {inChecker ? '已加入联用核查' : '加入联用安全核查'}
          </button>

          <button
            type="button"
            onClick={() => {
              if (!inChecker) onToggleChecker(medication.id);
              onClose();
              onJumpToChecker();
            }}
            className="px-4 py-2.5 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors cursor-pointer"
          >
            前往核查药物冲突
          </button>
        </div>
      </div>
    </div>
  );
}
