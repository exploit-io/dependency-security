import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Database, Clock, GitCompare, ShieldCheck } from 'lucide-react';
import { Language } from '../types';
import { formatNumber } from '../data/uiStrings';

interface Props {
  lang: Language;
}

export const Slide4Methodology: React.FC<Props> = ({ lang }) => {
  const [activeStep, setActiveStep] = useState<number>(2);

  const funnel = [
    {
      count: '510,185',
      label: { en: 'All JS packages on GitHub / NPM (Oct 2015 – Jan 2019)', fa: 'کل بسته‌های جاوااسکریپت در GitHub و NPM (اکتبر ۲۰۱۵ تا ژانویه ۲۰۱۹)' },
      width: '100%',
    },
    {
      count: '417,219',
      label: { en: 'Packages with ≥ 1 dependency in ≥ 1 month', fa: 'بسته‌های دارای حداقل یک وابستگی در حداقل یک ماه' },
      width: '82%',
    },
    {
      count: '40,049',
      label: { en: '10% random sample → full transitive graphs extracted', fa: 'نمونه تصادفی ۱۰ درصدی ← استخراج کامل گراف‌های تراگذری' },
      width: '56%',
    },
    {
      count: '1,010,173',
      label: { en: 'Package-month panel observations · 659 GitHub Advisories', fa: 'مشاهده بسته-ماه در پانل · تطبیق با ۶۵۹ گزارش GitHub Advisory' },
      width: '44%',
    },
  ];

  const steps = [
    {
      icon: Database,
      title: { en: '1. Full Graph Reconstruction', fa: '۱. بازسازی کامل گراف' },
      short: { en: 'Monthly transitive snapshots', fa: 'گراف ماهانه تمام لایه‌ها' },
      detail: {
        en: 'Unlike physical supply-chain papers that truncate at Tier 1–2, source-code parsing reconstructs every direct and indirect dependency monthly (up to 37 tiers deep and 1,801 unique packages).',
        fa: 'برخلاف مطالعات زنجیره تأمین فیزیکی که تنها تا لایه ۱ یا ۲ را می‌بینند، تحلیل کد منبع کل وابستگی‌های مستقیم و غیرمستقیم را ماهانه بازسازی می‌کند (تا عمق ۳۷ لایه و ۱۸۰۱ بسته).',
      },
      formula: 'G_it = (V_it, E_it)  ·  Vulnerable_it ∈ {0, 1}  (Mean = 18.3%)',
    },
    {
      icon: Clock,
      title: { en: '2. Temporal Lagging (t − 1)', fa: '۲. وقفه زمانی یک‌ماهه (t − 1)' },
      short: { en: 'Mitigates reverse causality', fa: 'کاهش علیت معکوس' },
      detail: {
        en: 'When a vulnerability is disclosed, developers often drop or swap dependencies in response. Lagging Complexity, TightCoupling, Dependents, Developers, and Stars by 1 month prevents post-disclosure structural edits from biasing estimates.',
        fa: 'پس از افشای یک آسیب‌پذیری، توسعه‌دهندگان ممکن است ساختار وابستگی را تغییر دهند. اعمال وقفه یک‌ماهه برای متغیرهای شبکه‌ای مانع از اثرگذاری واکنش‌های پس از افشا بر برآورد علّی می‌شود.',
      },
      formula: 'X_{i,t-1} → Vulnerable_{i,t}  (Controls: Size, Age, Org)',
    },
    {
      icon: GitCompare,
      title: { en: '3. Control Function IVs', fa: '۳. تابع کنترل و متغیرهای ابزاری' },
      short: { en: 'Addresses endogenous choice', fa: 'رفع درون‌زایی انتخاب' },
      detail: {
        en: 'Developers choose dependencies strategically based on cost and skill. First-stage regressions instrument Complexity and TightCoupling using mean values of peer packages within ±20% of dependents, developers, stars, size, and age—then include residuals (û_it, v̂_it) in stage two.',
        fa: 'انتخاب وابستگی تصادفی نیست. در مرحله اول، پیچیدگی و پیوند نزدیک با میانگین بسته‌های همتا (در بازه ±۲۰٪ از نظر وابستگان، توسعه‌دهندگان، ستاره، حجم و سن) ابزارگذاری شده و پسماندها (û_it, v̂_it) به مدل اصلی اضافه می‌شوند.',
      },
      formula: 'SimComplexity_{i,t-1}, SimTightCoupling_{i,t-1} (±20% peer window)',
    },
    {
      icon: ShieldCheck,
      title: { en: '4. Two-Way FE & 5 Robustness Checks', fa: '۴. اثرات ثابت دوطرفه و ۵ آزمون استحکام' },
      short: { en: 'Package FE + Month FE + Rust', fa: 'اثرات ثابت بسته و ماه + Rust' },
      detail: {
        en: 'Conditional FE logistic regression (Hausman p < 0.01) absorbs all time-invariant package traits (Z_i) and macro monthly shocks (T_t), with package-clustered SEs. Verified across: (1) another 10% JS sample, (2) Rust packages, (3) FE LPM, (4) RE Logit, and (5) vulnerability count.',
        fa: 'رگرسیون لاجیت شرطی با اثرات ثابت بسته (Z_i) و ماه (T_t) و خطاهای استاندارد خوشه‌بندی‌شده. نتایج در ۵ آزمون تأیید شد: نمونه ۱۰٪ جایگزین JS، اکوسیستم Rust، مدل احتمال خطی، اثرات تصادفی و متغیر شمارشی.',
      },
      formula: 'logit(P(Vuln_it=1)) = βX_{i,t-1} + γResiduals + Z_i + T_t + ε_it',
    },
  ];

  const current = steps[activeStep];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch h-full">
      {/* Left: Dataset Funnel & Controls */}
      <div className="lg:col-span-5 flex flex-col justify-between gap-4">
        <div className="space-y-3">
          <div className="text-xs font-medium text-slate-500">
            {lang === 'fa' ? '۰۴ · طراحی تجربی · نمونه داده و شناسایی علّی' : '04 · Empirical Design · Dataset Scale & Identification'}
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
            {lang === 'fa'
              ? 'از یک میلیون گراف ماهانه تا استنتاج علّی'
              : 'From 1M+ Monthly Graphs to Causal Estimates'}
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            {lang === 'fa'
              ? 'ترکیب داده‌های GitHub API، GH Archive، NPM و پایگاه داده آسیب‌پذیری‌های GitHub همراه با کنترل دقیق درون‌زایی.'
              : 'Combining GitHub API, GH Archive, NPM, and the GitHub Advisory Database—with strict econometric controls for unobserved package heterogeneity.'}
          </p>
        </div>

        {/* Sample Funnel */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
          <div className="text-xs font-semibold text-slate-700">
            {lang === 'fa' ? 'قیف ساخت نمونه پژوهشی' : 'Sample Construction Funnel'}
          </div>
          <div className="space-y-2.5">
            {funnel.map((stage, i) => (
              <div key={i} className="space-y-1">
                <div className="flex items-baseline justify-between gap-2 text-xs">
                  <span className="font-mono font-bold text-slate-900 tabular-nums">
                    {formatNumber(stage.count, lang)}
                  </span>
                  <span className="text-slate-500 text-[11px] truncate">{stage.label[lang]}</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: stage.width }}
                    transition={{ delay: 0.1 * i, duration: 0.45 }}
                    className={i === 3 ? 'h-full bg-blue-700 rounded-full' : 'h-full bg-slate-800 rounded-full'}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Estimation Sample & Controls Summary */}
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="bg-slate-100/80 rounded-lg p-3">
            <div className="font-mono font-bold text-slate-900 text-base tabular-nums">
              {formatNumber('24,654', lang)} / {formatNumber('539,478', lang)}
            </div>
            <div className="text-slate-600 mt-0.5">
              {lang === 'fa' ? 'بسته / مشاهده در مدل لاجیت FE' : 'Packages / Obs. in FE Logit'}
            </div>
          </div>
          <div className="bg-slate-100/80 rounded-lg p-3">
            <div className="font-mono font-bold text-slate-900 text-base tabular-nums">
              {formatNumber('6', lang)} {lang === 'fa' ? 'متغیر کنترلی' : 'Controls'}
            </div>
            <div className="text-slate-600 mt-0.5">
              {lang === 'fa' ? 'وابستگان، تیم، ستاره، حجم، سن، سازمان' : 'Dependents, Devs, Stars, Size, Age, Org'}
            </div>
          </div>
        </div>
      </div>

      {/* Right: Interactive 4-Step Causal Identification Explorer */}
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4">
        <div className="space-y-1">
          <h3 className="text-base font-semibold text-slate-900">
            {lang === 'fa' ? 'معماری تعاملی شناسایی علّی و استحکام نتایج' : 'Interactive Causal Identification Pipeline'}
          </h3>
          <p className="text-xs text-slate-500">
            {lang === 'fa'
              ? 'روی هر گام کلیک کنید تا منطق اقتصادسنجی و معادله آن را مشاهده کنید.'
              : 'Select any stage to inspect how reverse causality, selection bias, and generalizability are addressed.'}
          </p>
        </div>

        {/* Step Selector Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const active = idx === activeStep;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`text-start p-3.5 rounded-xl border transition-all cursor-pointer ${
                  active
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50/80 text-slate-800 border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-2 text-xs font-semibold">
                  <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-teal-400' : 'text-blue-700'}`} />
                  <span>{step.title[lang]}</span>
                </div>
                <div className={`text-[11px] mt-1 ${active ? 'text-slate-300' : 'text-slate-500'}`}>
                  {step.short[lang]}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Stage Detail Inspector */}
        <motion.div
          key={activeStep}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
          className="flex-1 bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col justify-between gap-3"
        >
          <div className="space-y-2">
            <div className="text-sm font-semibold text-slate-900">{current.title[lang]}</div>
            <p className="text-xs sm:text-[13.5px] leading-relaxed text-slate-700">
              {current.detail[lang]}
            </p>
          </div>

          <div
            className="font-mono text-xs bg-white border border-slate-200 rounded-lg px-3.5 py-2.5 text-blue-800 overflow-x-auto"
            dir="ltr"
          >
            {current.formula}
          </div>
        </motion.div>

        {/* Robustness Bar */}
        <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
          <span className="font-semibold text-slate-800">
            {lang === 'fa' ? 'تأیید استحکام در ۵ آزمون (جدول ۳):' : 'Verified Across 5 Robustness Checks (Table 3):'}
          </span>
          <span className="text-[11px] text-slate-500">
            {lang === 'fa'
              ? 'نمونه دوم JS · اکوسیستم Rust · مدل خطی FE · لاجیت RE · تعداد آسیب‌پذیری‌ها'
              : 'Alt. 10% JS · Rust Ecosystem · FE LPM · RE Logit · Vuln. Count DV'}
          </span>
        </div>
      </div>
    </div>
  );
};
