import { AlertOctagon, Check, RotateCcw } from 'lucide-react';
import { useEffect, useState } from 'react';
import { HOME_CABINET_CHECKLIST, RED_FLAG_CATEGORIES } from '../data/mythsAndCare';

const HOME_CARE_IMAGE = '/src/assets/images/card_home_care_1796875785383.jpg';
const STORAGE_KEY = 'respira_atlas_home_cabinet_v1';

export function RedFlagsAndCare() {
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage access errors
    }
    return ['cab-thermometer', 'cab-saline'];
  });
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // Ignore storage errors
    }
  }, [checkedIds]);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const progressPct = Math.round(
    (checkedIds.length / HOME_CABINET_CHECKLIST.length) * 100
  );

  return (
    <section id="red-flags" className="py-16 lg:py-20 scroll-mt-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Part A: Emergency Red Flags */}
        <div>
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-medium text-rose-700 mb-2">
              05. 急诊就医红线与居家常备药箱
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              什么时候不能硬扛？记住这些危重症红线
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              绝大多数病毒性上呼吸道感染可在 5–10 天内自愈，但一旦触及以下成人或儿童急诊指标，请立刻停止居家观察，第一时间前往急诊。
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {RED_FLAG_CATEGORIES.map((category) => (
              <div
                key={category.id}
                className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6"
              >
                <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-100">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      {category.group}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">{category.subtitle}</p>
                  </div>
                  <AlertOctagon className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" aria-hidden="true" />
                </div>

                <ul className="divide-y divide-slate-100 mt-2">
                  {category.items.map((item) => (
                    <li key={item.sign} className="py-3.5 space-y-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="text-sm font-bold text-slate-900">
                          {item.sign}
                        </span>
                        <span
                          className={`text-xs font-semibold ${
                            item.urgency === '立即120/急诊'
                              ? 'text-rose-700'
                              : 'text-amber-700'
                          }`}
                        >
                          {item.urgency}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {item.detail}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Part B: Interactive Home Medicine Cabinet Checklist + Recovery Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-4 flex flex-col justify-between bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="relative h-56 lg:h-64 bg-slate-100 border-b border-slate-200">
              {!imgFailed ? (
                <img
                  src={HOME_CARE_IMAGE}
                  alt="居家康复温热茶饮、电子体温计与补液水壶静物"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-slate-100 to-slate-200" />
              )}
            </div>

            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  极简科学家庭药箱自查表
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mt-2">
                  不需要囤积几十盒名目繁杂的复方感冒药。按“监测 + 退热单方 + 鼻咽护理 + 祛痰 + 补液”备齐这 10 项，即可从容应对 95% 家庭轻症呼吸道感染。勾选状态自动保存在本地浏览器。
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <div className="flex items-baseline justify-between text-xs mb-2">
                  <span className="font-medium text-slate-600">当前家庭储备进度</span>
                  <span className="font-mono-tabular font-bold text-teal-800">
                    {checkedIds.length} / {HOME_CABINET_CHECKLIST.length}（{progressPct}%）
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-teal-600 transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
                {checkedIds.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setCheckedIds([])}
                    className="mt-3 inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    重置药箱勾选
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {HOME_CABINET_CHECKLIST.map((item) => {
                const checked = checkedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-pressed={checked}
                    className={`text-left p-4 rounded-xl border transition-all duration-150 flex items-start gap-3 cursor-pointer ${
                      checked
                        ? 'bg-teal-50/40 border-teal-600/60'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded flex items-center justify-center shrink-0 mt-0.5 border transition-colors ${
                        checked
                          ? 'bg-teal-700 border-teal-700 text-white'
                          : 'bg-white border-slate-300'
                      }`}
                    >
                      {checked && <Check className="w-3.5 h-3.5" />}
                    </span>
                    <div className="min-w-0">
                      <div className="text-[11px] text-slate-400">{item.category}</div>
                      <div
                        className={`text-sm font-semibold mt-0.5 ${
                          checked ? 'text-teal-900' : 'text-slate-900'
                        }`}
                      >
                        {item.name}
                      </div>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                        {item.purpose}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-1">
                        注意：{item.tip}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
