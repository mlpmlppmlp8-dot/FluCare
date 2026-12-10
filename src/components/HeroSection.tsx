import { ArrowRight, ShieldCheck } from 'lucide-react';
import { useState } from 'react';

const HERO_IMAGE_PATH = '/src/assets/images/hero_respiratory_science_1796875783097.jpg';

const METRICS = [
  { value: '6 类', label: '高频呼吸道感染系统鉴别', sub: '普通感冒 · 甲乙流 · 新冠 · 支原体 · RSV · 细菌咽炎' },
  { value: '12 项', label: '核心临床症状精准对症', sub: '按人群分层过滤儿童、孕哺与老人慢病禁忌' },
  { value: '22 种', label: '循证单方、抗病毒及复方拆解', sub: '完整标注活性成分毫克数、日极量与药物冲突' },
  { value: '48 h', label: '流感抗病毒黄金干预窗口', sub: '明确奥司他韦与玛巴洛沙韦适用边界与时机' },
];

export function HeroSection() {
  const [imgFailed, setImgFailed] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="top" className="pt-10 pb-14 lg:pt-14 lg:pb-20 bg-white border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Balanced 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 flex flex-col justify-between py-1">
            <div>
              <p className="text-xs font-medium tracking-wide text-teal-700 mb-4">
                循证呼吸道健康指南 · 症状鉴别与安全用药参考
              </p>

              <h1
                className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-slate-900 leading-[1.18] mb-5"
                style={{ textWrap: 'balance' }}
              >
                感冒、流感与呼吸道感染：从病程鉴别到精准对症用药
              </h1>

              <p className="text-base text-slate-600 leading-relaxed max-w-xl mb-8">
                发烧该吃对乙酰氨基酚还是布洛芬？普通感冒和甲流、支原体如何区分？复方感冒药为什么容易吃伤肝？这里提供系统化、无广告、严格遵循现代循证医学的呼吸道感染科普与交互式选药工具。
              </p>

              <div className="flex flex-wrap items-center gap-4 mb-8">
                <button
                  type="button"
                  onClick={() => scrollTo('symptom-matcher')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 active:scale-[0.98] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
                >
                  进入症状选药引擎
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTo('diseases')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200/80 active:scale-[0.98] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
                >
                  对比 6 大病症病程
                </button>
              </div>
            </div>

            <div className="pt-5 border-t border-slate-200 flex items-start gap-2.5 text-xs text-slate-500 leading-relaxed">
              <ShieldCheck className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                医学科普声明：本站内容参考 WHO、CDC 及国家卫健委呼吸道诊疗指南整理，仅供健康科普与用药安全核查参考，不能替代执业医师面对面诊断与处方。
              </p>
            </div>
          </div>

          {/* Right Scientific Editorial Visual */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[300px] lg:min-h-[420px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              {!imgFailed ? (
                <img
                  src={HERO_IMAGE_PATH}
                  alt="呼吸道支气管树与空气动力学科学插画"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-teal-50/50 to-slate-200 p-8 text-center">
                  <svg viewBox="0 0 120 120" className="w-20 h-20 text-teal-700 mb-3" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M60 14v38M60 52L34 74M60 52l26 22M34 74l-14 14M34 74l8 18M86 74l14 14M86 74l-8 18" strokeLinecap="round" />
                  </svg>
                  <p className="text-sm font-medium text-slate-700">清息医典 · 呼吸道循证科普图谱</p>
                </div>
              )}

              {/* Measured contrast scrim at bottom */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/45 to-transparent p-5 sm:p-6">
                <p className="text-xs font-medium text-teal-200 mb-1">
                  临床核心原则 · 对因鉴别与单方精准缓解
                </p>
                <p className="text-sm sm:text-base font-medium text-white leading-snug">
                  90% 以上急性感冒为自限性病毒感染——明确病原边界，避开复方重叠与抗生素滥用，是最安全高效的康复路径。
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Reference Strip below the split */}
        <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {METRICS.map((item) => (
            <div key={item.label} className="space-y-1">
              <div className="text-2xl sm:text-3xl font-bold text-slate-900 font-mono-tabular">
                {item.value}
              </div>
              <div className="text-sm font-semibold text-slate-800">{item.label}</div>
              <p className="text-xs text-slate-500 leading-relaxed">{item.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
