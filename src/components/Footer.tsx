export function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 py-10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pb-8 border-b border-slate-100">
          <div className="max-w-xl">
            <div className="text-lg font-bold text-slate-900">清息医典</div>
            <p className="mt-2 text-xs text-slate-500 leading-relaxed">
              面向公众的呼吸道感染循证科普与家庭安全用药参考站。所有疾病分期、药物成分拆解、相互作用与儿童体重剂量换算均整理自世界卫生组织（WHO）、美国 CDC、UpToDate 临床参考及国家卫健委流行性感冒诊疗方案，仅用于医学健康教育与用药安全自查，不构成临床诊疗意见。
            </p>
          </div>

          <div className="flex flex-wrap gap-6 text-xs font-medium text-slate-600 shrink-0">
            <a href="#diseases" className="hover:text-teal-700 transition-colors">
              病症图谱
            </a>
            <a href="#symptom-matcher" className="hover:text-teal-700 transition-colors">
              症状选药
            </a>
            <a href="#medications" className="hover:text-teal-700 transition-colors">
              药物百科
            </a>
            <a href="#safety" className="hover:text-teal-700 transition-colors">
              安全核查
            </a>
            <a href="#red-flags" className="hover:text-teal-700 transition-colors">
              就医红线
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-400">
          <span>清息医典 · 循证呼吸道科普与用药安全指南</span>
          <span>如出现呼吸困难、持续高热不退、意识异常等急症，请立即拨打 120 或就近急诊</span>
        </div>
      </div>
    </footer>
  );
}
