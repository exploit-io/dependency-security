import React, { useState } from 'react';
import { CheckCircle2, RefreshCw } from 'lucide-react';
import { Language } from '../types';
import { formatNumber } from '../data/uiStrings';

interface Props {
  lang: Language;
}

type OutcomeTab = 'likelihood' | 'severity';

export const Slide5MainResults: React.FC<Props> = ({ lang }) => {
  const [outcome, setOutcome] = useState<OutcomeTab>('likelihood');
  const [deltaDeps, setDeltaDeps] = useState<number>(23); // paper's average increase = 23
  const [deltaCoupling, setDeltaCoupling] = useState<number>(1); // paper's +1 unit = -9.2%

  // Exact Table 2 coefficients
  // Likelihood (FE Logit): Complexity = +0.0015***, TightCoupling = -0.0969***
  // Severity (FE OLS, 0-4 CVSS): Complexity = +0.0004***, TightCoupling = -0.0098***
  const compOddsPct = (Math.exp(0.0015 * deltaDeps) - 1) * 100;
  const coupOddsPct = (Math.exp(-0.0969 * deltaCoupling) - 1) * 100;
  const netOddsPct = (Math.exp(0.0015 * deltaDeps - 0.0969 * deltaCoupling) - 1) * 100;

  const compSevDelta = 0.0004 * deltaDeps;
  const coupSevDelta = -0.0098 * deltaCoupling;
  const netSevDelta = compSevDelta + coupSevDelta;

  const tableRows = [
    {
      name: { en: 'Complexity (t − 1)', fa: 'پیچیدگی (t − 1)' },
      logit: '+0.0015***',
      logitSe: '(0.0001)',
      ols: '+0.0004***',
      olsSe: '(4E-05)',
      highlight: 'risk',
    },
    {
      name: { en: 'TightCoupling (t − 1)', fa: 'پیوند نزدیک (t − 1)' },
      logit: '−0.0969***',
      logitSe: '(0.0080)',
      ols: '−0.0098***',
      olsSe: '(0.0017)',
      highlight: 'protect',
    },
    {
      name: { en: 'Developers (t − 1)', fa: 'تعداد توسعه‌دهندگان (t − 1)' },
      logit: '−0.0429***',
      logitSe: '(0.0028)',
      ols: '−0.0016***',
      olsSe: '(0.0001)',
      highlight: 'none',
    },
    {
      name: { en: 'Age (months)', fa: 'سن بسته (ماه)' },
      logit: '−0.0605***',
      logitSe: '(0.0005)',
      ols: '−0.0136***',
      olsSe: '(0.0001)',
      highlight: 'none',
    },
    {
      name: { en: 'Dependents (t − 1)', fa: 'بسته‌های وابسته پایین‌دستی' },
      logit: '−6E-06*',
      logitSe: '(3E-06)',
      ols: '−1E-06*',
      olsSe: '(5E-07)',
      highlight: 'none',
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch h-full">
      {/* Left: Table 2 Main Regression Findings */}
      <div className="lg:col-span-6 flex flex-col justify-between gap-4">
        <div className="space-y-2.5">
          <div className="text-xs font-medium text-slate-500">
            {lang === 'fa' ? '۰۵ · یافته‌های اصلی · جدول ۲ (احتمال و شدت آسیب‌پذیری)' : '05 · Main Findings · Table 2 (Likelihood & CVSS Severity)'}
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
            {lang === 'fa'
              ? 'شگفتی تجربی: پیچیدگی ریسک را بالا می‌برد، اما پیوند نزدیک آن را می‌کاهد'
              : 'The Empirical Surprise: Complexity Hurts, Tight Coupling Protects'}
          </h2>
        </div>

        {/* Verdict Cards */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-red-50/70 border border-red-200 rounded-xl p-3.5 space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-bold text-red-800">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{lang === 'fa' ? 'H1 تأیید شد (+)' : 'H1 Supported (+)'}</span>
            </div>
            <div className="text-xl font-bold font-mono tabular-nums text-red-900">
              {lang === 'fa' ? '۳٫۵٪+ شانس' : '+3.5% odds'}
            </div>
            <p className="text-[11px] text-red-800/90 leading-snug">
              {lang === 'fa'
                ? 'به ازای رشد میانگین ۲۳ وابستگی (۰٫۲٪+ برای هر وابستگی)'
                : 'Per avg. +23 dependency increase (+0.2% per single dep)'}
            </p>
          </div>

          <div className="bg-teal-50/80 border border-teal-200 rounded-xl p-3.5 space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-bold text-teal-800">
              <RefreshCw className="w-4 h-4 shrink-0" />
              <span>{lang === 'fa' ? 'H2 معکوس شد (−)' : 'H2 Reversed (−)'}</span>
            </div>
            <div className="text-xl font-bold font-mono tabular-nums text-teal-900">
              {lang === 'fa' ? '≈ ۹٪− شانس' : '−9.2% (~9%)'}
            </div>
            <p className="text-[11px] text-teal-800/90 leading-snug">
              {lang === 'fa'
                ? 'کاهش شانس آسیب‌پذیری به ازای هر ۱ واحد درصد افزایش پیوند نزدیک'
                : 'Odds reduction per +1 percentage-point rise in tight coupling'}
            </p>
          </div>
        </div>

        {/* Clean Table 2 Excerpt */}
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                <th className="py-2.5 px-3 text-start font-semibold">
                  {lang === 'fa' ? 'متغیر (جدول ۲)' : 'Variable (Table 2)'}
                </th>
                <th className="py-2.5 px-3 text-end font-semibold font-mono">
                  {lang === 'fa' ? 'احتمال (Logit)' : 'Vulnerable (1)'}
                </th>
                <th className="py-2.5 px-3 text-end font-semibold font-mono">
                  {lang === 'fa' ? 'شدت CVSS (OLS)' : 'Severity (2)'}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {tableRows.map((row, idx) => (
                <tr
                  key={idx}
                  className={
                    row.highlight === 'risk'
                      ? 'bg-red-50/40'
                      : row.highlight === 'protect'
                        ? 'bg-teal-50/40'
                        : ''
                  }
                >
                  <td className="py-2 px-3 font-medium text-slate-800">{row.name[lang]}</td>
                  <td className="py-2 px-3 text-end font-mono tabular-nums" dir="ltr">
                    <span
                      className={`font-semibold ${
                        row.highlight === 'risk'
                          ? 'text-red-700'
                          : row.highlight === 'protect'
                            ? 'text-teal-700'
                            : 'text-slate-800'
                      }`}
                    >
                      {row.logit}
                    </span>{' '}
                    <span className="text-[10px] text-slate-400">{row.logitSe}</span>
                  </td>
                  <td className="py-2 px-3 text-end font-mono tabular-nums" dir="ltr">
                    <span
                      className={`font-semibold ${
                        row.highlight === 'risk'
                          ? 'text-red-700'
                          : row.highlight === 'protect'
                            ? 'text-teal-700'
                            : 'text-slate-800'
                      }`}
                    >
                      {row.ols}
                    </span>{' '}
                    <span className="text-[10px] text-slate-400">{row.olsSe}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="px-3 py-2 bg-slate-50 border-t border-slate-200 text-[11px] text-slate-500 flex flex-wrap justify-between gap-2">
            <span>{lang === 'fa' ? 'اثرات ثابت بسته و ماه + پسماندهای تابع کنترل' : 'Package FE & Month FE · Control Function Residuals included'}</span>
            <span className="font-mono" dir="ltr">*p&lt;0.1 · ***p&lt;0.01</span>
          </div>
        </div>
      </div>

      {/* Right: Interactive Effect-Size Simulator */}
      <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              {lang === 'fa' ? 'شبیه‌ساز تقابل دو نیروی ساختاری' : 'Interactive Opposing-Forces Simulator'}
            </h3>
            <p className="text-xs text-slate-500">
              {lang === 'fa'
                ? 'اسلایدرها را حرکت دهید تا اثر مستقیم ضرایب جدول ۲ را مشاهده کنید.'
                : 'Adjust structural shifts to compute exact Table 2 odds or CVSS severity impacts.'}
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => setOutcome('likelihood')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                outcome === 'likelihood' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              {lang === 'fa' ? 'احتمال (Logit)' : 'Odds (Logit)'}
            </button>
            <button
              type="button"
              onClick={() => setOutcome('severity')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                outcome === 'severity' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              {lang === 'fa' ? 'شدت CVSS (OLS)' : 'Severity (0–4)'}
            </button>
          </div>
        </div>

        {/* Sliders */}
        <div className="space-y-4">
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <label htmlFor="s5-deps" className="font-medium text-slate-700">
                {lang === 'fa' ? 'افزایش پیچیدگی (تعداد وابستگی جدید)' : 'Increase in Complexity (Δ Dependencies)'}
              </label>
              <span className="font-mono font-bold text-red-700 tabular-nums" dir="ltr">
                +{formatNumber(deltaDeps, lang)} {deltaDeps === 23 ? (lang === 'fa' ? '(میانگین مقاله)' : '(paper avg)') : ''}
              </span>
            </div>
            <input
              id="s5-deps"
              type="range"
              min={0}
              max={150}
              step={1}
              value={deltaDeps}
              onChange={(e) => setDeltaDeps(Number(e.target.value))}
              className="w-full academic-slider"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <label htmlFor="s5-coup" className="font-medium text-slate-700">
                {lang === 'fa' ? 'افزایش پیوند نزدیک (واحد درصد)' : 'Increase in Tight Coupling (Δ percentage points)'}
              </label>
              <span className="font-mono font-bold text-teal-700 tabular-nums" dir="ltr">
                +{formatNumber(deltaCoupling.toFixed(1), lang)} pp
              </span>
            </div>
            <input
              id="s5-coup"
              type="range"
              min={0}
              max={6}
              step={0.5}
              value={deltaCoupling}
              onChange={(e) => setDeltaCoupling(Number(e.target.value))}
              className="w-full academic-slider"
            />
          </div>
        </div>

        {/* Visual Diverging Bar Chart */}
        <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 space-y-4">
          {outcome === 'likelihood' ? (
            <>
              <BarRow
                label={lang === 'fa' ? 'اثر پیچیدگی (e^(0.0015 × ΔC) − 1)' : 'Complexity Effect (e^(0.0015·ΔC) − 1)'}
                value={compOddsPct}
                maxAbs={45}
                unit="%"
                lang={lang}
              />
              <BarRow
                label={lang === 'fa' ? 'اثر پیوند نزدیک (e^(−0.0969 × ΔT) − 1)' : 'Tight Coupling Effect (e^(−0.0969·ΔT) − 1)'}
                value={coupOddsPct}
                maxAbs={45}
                unit="%"
                lang={lang}
              />
              <div className="pt-3 border-t border-slate-200">
                <BarRow
                  label={lang === 'fa' ? 'تغییر خالص شانس آسیب‌پذیری' : 'Combined Net Change in Vulnerability Odds'}
                  value={netOddsPct}
                  maxAbs={45}
                  unit="%"
                  bold
                  lang={lang}
                />
              </div>
            </>
          ) : (
            <>
              <BarRow
                label={lang === 'fa' ? 'اثر پیچیدگی بر امتیاز CVSS (+0.0004 × ΔC)' : 'Complexity Effect on CVSS (+0.0004·ΔC)'}
                value={compSevDelta}
                maxAbs={0.08}
                unit=" pts"
                decimals={4}
                lang={lang}
              />
              <BarRow
                label={lang === 'fa' ? 'اثر پیوند نزدیک بر امتیاز CVSS (−0.0098 × ΔT)' : 'Tight Coupling Effect on CVSS (−0.0098·ΔT)'}
                value={coupSevDelta}
                maxAbs={0.08}
                unit=" pts"
                decimals={4}
                lang={lang}
              />
              <div className="pt-3 border-t border-slate-200">
                <BarRow
                  label={lang === 'fa' ? 'تغییر خالص میانگین شدت CVSS (مقیاس ۰ تا ۴)' : 'Combined Net Change in Mean CVSS (0–4 Scale)'}
                  value={netSevDelta}
                  maxAbs={0.08}
                  unit=" pts"
                  decimals={4}
                  bold
                  lang={lang}
                />
              </div>
            </>
          )}
        </div>

        {/* Quick Classroom Preset Buttons */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-slate-500">{lang === 'fa' ? 'نمونه‌های مقاله:' : 'Paper benchmarks:'}</span>
          <button
            type="button"
            onClick={() => { setDeltaDeps(23); setDeltaCoupling(0); }}
            className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md font-medium cursor-pointer"
          >
            {lang === 'fa' ? 'رشد میانگین (+۲۳ وابستگی)' : 'Avg +23 deps (+3.5%)'}
          </button>
          <button
            type="button"
            onClick={() => { setDeltaDeps(0); setDeltaCoupling(1); }}
            className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md font-medium cursor-pointer"
          >
            {lang === 'fa' ? '+۱ واحد پیوند (−۹٫۲٪)' : '+1 pp Coupling (−9.2%)'}
          </button>
          <button
            type="button"
            onClick={() => { setDeltaDeps(65); setDeltaCoupling(1); }}
            className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md font-medium cursor-pointer"
          >
            {lang === 'fa' ? 'نقطه خنثی (۶۵ وابستگی و ۱pp)' : 'Offset point (+65 deps, +1 pp)'}
          </button>
        </div>
      </div>
    </div>
  );
};

interface BarRowProps {
  label: string;
  value: number;
  maxAbs: number;
  unit: string;
  decimals?: number;
  bold?: boolean;
  lang: Language;
}

const BarRow: React.FC<BarRowProps> = ({ label, value, maxAbs, unit, decimals = 1, bold, lang }) => {
  const isPositive = value > 0.00001;
  const isNegative = value < -0.00001;
  const pct = Math.min(100, (Math.abs(value) / maxAbs) * 100);
  const sign = isPositive ? '+' : '';
  const formatted = `${sign}${formatNumber(value.toFixed(decimals), lang)}${unit}`;

  return (
    <div className="space-y-1.5">
      <div className="flex justify-between items-baseline text-xs gap-2">
        <span className={bold ? 'font-semibold text-slate-900' : 'text-slate-600'}>{label}</span>
        <span
          className={`font-mono tabular-nums font-bold ${
            isPositive ? 'text-red-700' : isNegative ? 'text-teal-700' : 'text-slate-500'
          }`}
          dir="ltr"
        >
          {formatted}
        </span>
      </div>
      <div className="grid grid-cols-2 h-2.5 bg-white border border-slate-200 rounded-full overflow-hidden" dir="ltr">
        {/* Left half = Negative (Protective) */}
        <div className="flex justify-end border-r border-slate-300">
          {isNegative && (
            <div
              className="h-full bg-teal-600 transition-all duration-200"
              style={{ width: `${pct}%` }}
            />
          )}
        </div>
        {/* Right half = Positive (Higher Risk) */}
        <div className="flex justify-start">
          {isPositive && (
            <div
              className="h-full bg-red-600 transition-all duration-200"
              style={{ width: `${pct}%` }}
            />
          )}
        </div>
      </div>
    </div>
  );
};
