import React, { useState } from 'react';
import { ShieldAlert, CheckCircle2, AlertTriangle, Compass } from 'lucide-react';
import { Language } from '../types';
import { formatNumber } from '../data/uiStrings';

interface Props {
  lang: Language;
}

interface PackageProfile {
  complexity: number;
  depth: number;
  coupling: number;
  focalDevs: number;
  upstreamDevs: number;
}

const PRESETS: Array<{ id: string; label: { en: string; fa: string }; data: PackageProfile }> = [
  {
    id: 'lean',
    label: { en: 'Lean Core Library', fa: 'کتابخانه هسته سبک' },
    data: { complexity: 45, depth: 3, coupling: 14, focalDevs: 28, upstreamDevs: 6 },
  },
  {
    id: 'nested',
    label: { en: 'Deeply Nested Service', fa: 'سرویس عمیق و تودرتو' },
    data: { complexity: 260, depth: 15, coupling: 9, focalDevs: 4, upstreamDevs: 1.5 },
  },
  {
    id: 'monorepo',
    label: { en: 'Enterprise Monorepo', fa: 'مونوریپوی سازمانی' },
    data: { complexity: 640, depth: 19, coupling: 18, focalDevs: 65, upstreamDevs: 3 },
  },
];

export const Slide9Implications: React.FC<Props> = ({ lang }) => {
  const [profile, setProfile] = useState<PackageProfile>(PRESETS[1].data);

  // Grounded directly in the paper's empirical boundary conditions & Table 4 coefficients:
  // 1) Coupling marginal effect turns positive above 200 dependencies (-0.0934 + 0.0010 * C)
  const couplingSlope = -0.0934 + 0.001 * profile.complexity - 0.0041 * Math.min(profile.focalDevs, 200) * 0.25 - 0.0094 * Math.min(profile.upstreamDevs, 16) * 0.5;
  const aboveTippingPoint = profile.complexity > 200;
  const deepTree = profile.depth > 10; // sample mean = 10.95
  const tightCoupled = profile.coupling >= 8; // sample mean = 5.59%

  const riskLevel: 'low' | 'moderate' | 'high' =
    aboveTippingPoint && (tightCoupled || deepTree)
      ? 'high'
      : deepTree || aboveTippingPoint
        ? 'moderate'
        : 'low';

  const recommendations: Array<{ en: string; fa: string }> = [];
  if (aboveTippingPoint && tightCoupled) {
    recommendations.push({
      en: 'SOC Priority Flag: Exceeds the 200-dependency threshold with high coupling—tight coupling is now risk-amplifying.',
      fa: 'پرچم اولویت SOC: عبور از آستانه ۲۰۰ وابستگی همراه با پیوند نزدیک بالا—در این ناحیه پیوند نزدیک ریسک را تشدید می‌کند.',
    });
  }
  if (deepTree) {
    recommendations.push({
      en: `Flatten vertical depth (${profile.depth} tiers): Each extra tier raises odds +9.4%—replace deeply nested packages with direct alternatives.`,
      fa: `مسطح‌سازی عمق (${formatNumber(profile.depth, lang)} لایه): هر لایه اضافی شانس آسیب‌پذیری را ۹٫۴٪ بالا می‌برد—جایگزینی با وابستگی‌های مستقیم و ساده‌تر.`,
    });
  }
  if (profile.focalDevs < 10 && tightCoupled) {
    recommendations.push({
      en: 'Expand internal security capacity or adopt automated OpenSSF Scorecard checks before adding coupled dependencies.',
      fa: 'افزایش ظرفیت داخلی تیم یا به‌کارگیری ممیزی خودکار OpenSSF Scorecard پیش از افزودن وابستگی‌های درهم‌تنیده.',
    });
  }
  if (recommendations.length === 0) {
    recommendations.push({
      en: 'Healthy topology: Below 200 dependencies with strong maintainer oversight—tight coupling works in your favor.',
      fa: 'توپولوژی سالم: زیر ۲۰۰ وابستگی همراه با نظارت قوی نگهدارندگان—پیوند نزدیک در این محدوده به نفع امنیت عمل می‌کند.',
    });
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch h-full">
      {/* Left: Governance Takeaways & Study Limitations */}
      <div className="lg:col-span-6 flex flex-col justify-between gap-4">
        <div className="space-y-2.5">
          <div className="text-xs font-medium text-slate-500">
            {lang === 'fa' ? '۰۹ · پیامدهای کاربردی · حاکمیت SBOM، عملیات SOC و افق پژوهش' : '09 · Practical Implications · SBOM Governance, SOC Triage & Frontiers'}
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
            {lang === 'fa'
              ? 'از فهرست‌های مسطح SBOM به امنیت آگاه از توپولوژی شبکه'
              : 'From Static SBOM Lists to Topology-Aware Supply Chain Security'}
          </h2>
        </div>

        {/* 3 Stakeholder Pillars */}
        <div className="space-y-2.5">
          <div className="bg-white border border-slate-200 rounded-xl p-3.5">
            <div className="text-xs font-bold text-slate-900">
              {lang === 'fa' ? '۱. ارتقای SBOM و OpenSSF Scorecards' : '1. Upgrade SBOMs & OpenSSF Scorecards'}
            </div>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              {lang === 'fa'
                ? 'فرمان اجرایی امنیت سایبری بر SBOM تأکید دارد، اما فهرست ساده بسته‌ها کافی نیست. ابزارهای آینده باید عمق لایه‌ها، پیوند نزدیک و آستانه ۲۰۰ وابستگی را در امتیاز سلامت بگنجانند.'
                : 'Flat inventories count components but ignore configuration. Next-generation SBOM formats and OpenSSF Scorecards should embed network-level depth and coupling metrics.'}
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-3.5">
            <div className="text-xs font-bold text-slate-900">
              {lang === 'fa' ? '۲. قانون تریاژ پیشگیرانه برای تحلیلگران SOC' : '2. Proactive Risk Triage for SOC Analysts'}
            </div>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              {lang === 'fa'
                ? '۸۲ درصد سازمان‌ها اولویت اول SOC را شکار پیشگیرانه تهدید می‌دانند. بسته‌هایی با بیش از ۲۰۰ وابستگی + پیوند نزدیک بالا باید در صف اول پایش مداوم قرار گیرند.'
                : '82% of organizations prioritize proactive SOC threat hunting. Flagging packages that combine >200 dependencies with tight coupling or deep tiers sharpens risk triage.'}
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-3.5">
            <div className="text-xs font-bold text-slate-900">
              {lang === 'fa' ? '۳. تصمیم‌گیری معماری برای توسعه‌دهندگان' : '3. Architecture Guidance for Developers'}
            </div>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              {lang === 'fa'
                ? 'درخت وابستگی را مسطح کنید، پویایی جامعه نگهدارندگان بالادستی را ممیزی کنید و در شبکه‌های با پیوند نزدیک، ظرفیت نگهداری داخلی را تقویت نمایید.'
                : 'Flatten nested dependency chains, audit upstream maintainer vitality (AvgDevelopersPerDep), and scale internal team oversight when coupling is tight.'}
            </p>
          </div>
        </div>

        {/* Study Limitations & Future Research */}
        <div className="bg-slate-100/90 border border-slate-200/80 rounded-xl p-3.5 space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
            <Compass className="w-4 h-4 text-blue-700" />
            <span>{lang === 'fa' ? 'محدودیت‌ها و مسیرهای پژوهش آینده' : 'Limitations & Future Research'}</span>
          </div>
          <p className="text-[11.5px] text-slate-600 leading-relaxed">
            {lang === 'fa'
              ? 'تمرکز بر آسیب‌پذیری‌های افشاشده (نه حملات اجراشده) · فرض ساختار هزینه یکنواخت بدون وزن‌دهی کیفیت واسط میان خوشه‌ها · داده‌های متن‌باز JS و Rust (نیاز به آزمون در نرم‌افزارهای تجاری و زبان‌های دیگر).'
              : 'Focuses on disclosed vulnerabilities (rather than realized exploits) · assumes uniform dependency costs across modularity interfaces · examines open-source JS & Rust (commercial codebases remain open).'}
          </p>
        </div>
      </div>

      {/* Right: Interactive Topology Risk Triage Simulator */}
      <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-base font-semibold text-slate-900">
              {lang === 'fa' ? 'ماشین‌حساب تریاژ ریسک توپولوژیک (کاربرد کلاسی)' : 'Interactive Topology Risk Triage Calculator'}
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setProfile(p.data)}
                className="px-2.5 py-1.5 text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                {p.label[lang]}
              </button>
            ))}
          </div>
        </div>

        {/* Sliders */}
        <div className="space-y-3">
          <TriageSlider
            id="t-comp"
            label={lang === 'fa' ? 'پیچیدگی کل (تعداد وابستگی)' : 'Total Complexity (Dependencies)'}
            value={profile.complexity}
            min={10}
            max={800}
            step={10}
            display={`${formatNumber(profile.complexity, lang)}${profile.complexity > 200 ? (lang === 'fa' ? ' (> ۲۰۰)' : ' (> 200)') : ''}`}
            onChange={(v) => setProfile({ ...profile, complexity: v })}
          />
          <TriageSlider
            id="t-depth"
            label={lang === 'fa' ? 'عمق عمودی (بیشینه لایه‌ها)' : 'Vertical Depth (Max Tiers)'}
            value={profile.depth}
            min={1}
            max={25}
            step={1}
            display={formatNumber(profile.depth, lang)}
            onChange={(v) => setProfile({ ...profile, depth: v })}
          />
          <TriageSlider
            id="t-coup"
            label={lang === 'fa' ? 'پیوند نزدیک (٪)' : 'Tight Coupling (%)'}
            value={profile.coupling}
            min={1}
            max={35}
            step={1}
            display={`${formatNumber(profile.coupling, lang)}%`}
            onChange={(v) => setProfile({ ...profile, coupling: v })}
          />
          <div className="grid grid-cols-2 gap-3">
            <TriageSlider
              id="t-fdev"
              label={lang === 'fa' ? 'توسعه‌دهندگان تیم' : 'Focal Team Devs'}
              value={profile.focalDevs}
              min={1}
              max={100}
              step={1}
              display={formatNumber(profile.focalDevs, lang)}
              onChange={(v) => setProfile({ ...profile, focalDevs: v })}
            />
            <TriageSlider
              id="t-udev"
              label={lang === 'fa' ? 'میانگین تیم هر وابستگی' : 'Avg Devs / Dep'}
              value={profile.upstreamDevs}
              min={0.5}
              max={12}
              step={0.5}
              display={formatNumber(profile.upstreamDevs, lang)}
              onChange={(v) => setProfile({ ...profile, upstreamDevs: v })}
            />
          </div>
        </div>

        {/* Triage Verdict Panel */}
        <div
          className={`rounded-xl border p-4 space-y-2.5 ${
            riskLevel === 'high'
              ? 'bg-red-50 border-red-200 text-red-900'
              : riskLevel === 'moderate'
                ? 'bg-amber-50 border-amber-200 text-amber-900'
                : 'bg-teal-50 border-teal-200 text-teal-900'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-bold">
              {riskLevel === 'high' ? (
                <ShieldAlert className="w-4 h-4 shrink-0" />
              ) : riskLevel === 'moderate' ? (
                <AlertTriangle className="w-4 h-4 shrink-0" />
              ) : (
                <CheckCircle2 className="w-4 h-4 shrink-0" />
              )}
              <span>
                {riskLevel === 'high'
                  ? lang === 'fa'
                    ? 'اولویت بالای SOC — ریسک ساختاری تشدیدشونده'
                    : 'High-Priority SOC Triage — Compounding Risk'
                  : riskLevel === 'moderate'
                    ? lang === 'fa'
                      ? 'اولویت متوسط — پایش عمق و رشد وابستگی'
                      : 'Moderate Priority — Audit Depth & Growth'
                    : lang === 'fa'
                      ? 'اولویت پایین — ناحیه محافظتی و قابل کنترل'
                      : 'Low Priority — Protective Regime'}
              </span>
            </div>
            <span className="font-mono text-[11px] tabular-nums opacity-80" dir="ltr">
              ME≈{couplingSlope >= 0 ? '+' : ''}{couplingSlope.toFixed(2)}
            </span>
          </div>

          <ul className="space-y-1.5 text-xs leading-relaxed">
            {recommendations.map((rec, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-current shrink-0" />
                <span>{rec[lang]}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

interface TriageSliderProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  onChange: (v: number) => void;
}

const TriageSlider: React.FC<TriageSliderProps> = ({
  id,
  label,
  value,
  min,
  max,
  step,
  display,
  onChange,
}) => (
  <div className="space-y-1">
    <div className="flex justify-between text-xs gap-2">
      <label htmlFor={id} className="text-slate-600 font-medium truncate">
        {label}
      </label>
      <span className="font-mono font-bold text-slate-900 tabular-nums shrink-0">{display}</span>
    </div>
    <input
      id={id}
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="w-full academic-slider"
    />
  </div>
);
