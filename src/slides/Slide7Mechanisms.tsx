import React, { useState } from 'react';
import { Users, Globe2 } from 'lucide-react';
import { Language } from '../types';
import { formatNumber } from '../data/uiStrings';

interface Props {
  lang: Language;
}

// Table 4 Col (2): TightCoupling = -0.0943*** (SE 0.0080), TightCoupling x Developers = -0.0041*** (SE 0.0005)
// Table 4 Col (3): TightCoupling = -0.0890*** (SE 0.0097), TightCoupling x AvgDevsPerDep = -0.0094*** (SE 0.0016)
function meFocal(devs: number) {
  const me = -0.0943 - 0.0041 * devs;
  const se = Math.sqrt(0.008 ** 2 + (devs * 0.0005) ** 2);
  return { me, ci: 1.96 * se };
}

function meUpstream(avgDevs: number) {
  const me = -0.089 - 0.0094 * avgDevs;
  const se = Math.sqrt(0.0097 ** 2 + (avgDevs * 0.0016) ** 2);
  return { me, ci: 1.96 * se };
}

export const Slide7Mechanisms: React.FC<Props> = ({ lang }) => {
  const [focalDevs, setFocalDevs] = useState<number>(150);
  const [upstreamDevs, setUpstreamDevs] = useState<number>(8);

  const focalVal = meFocal(focalDevs);
  const upVal = meUpstream(upstreamDevs);

  return (
    <div className="flex flex-col justify-between gap-5 h-full">
      {/* Top Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3">
        <div className="space-y-1.5 max-w-3xl">
          <div className="text-xs font-medium text-slate-500">
            {lang === 'fa' ? '۰۷ · سازوکارهای اجتماعی-فنی · شکل‌های ۲-ب و ۲-پ و جدول ۴ ستون‌های (۲) و (۳)' : '07 · Socio-Technical Mechanisms · Figures 2(b) & 2(c), Table 4 Cols. (2) & (3)'}
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
            {lang === 'fa'
              ? 'چرا پیوند نزدیک می‌تواند محافظت‌کننده باشد؟ دو سازوکار انسانی-شبکه‌ای'
              : 'Why Tight Coupling Protects: Two Human-Network Mechanisms'}
          </h2>
        </div>
        <div className="text-xs text-slate-600 max-w-md leading-relaxed">
          {lang === 'fa'
            ? 'گراف وابستگی تنها یک ساختار کدی نیست؛ بلکه یک شبکه اجتماعی-فنی است که در آن پیوند نزدیک با ظرفیت توسعه‌دهندگان در دو سطح برهم‌کنش دارد.'
            : 'Software dependency graphs are socio-technical networks: tight coupling interacts with human maintenance capacity inside the focal team and across upstream ecosystems.'}
        </div>
      </div>

      {/* Dual Interactive Panels (Figure 2b & Figure 2c) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 items-stretch">
        {/* Panel 1: Internal Developer Capacity (Fig 2b) */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
                <Users className="w-4 h-4 text-blue-700 shrink-0" />
                <span>{lang === 'fa' ? '۱. ظرفیت داخلی تیم (هوشیاری فعال)' : '1. Internal Capacity (Vigilance Effect)'}</span>
              </h3>
              <span className="font-mono text-xs font-semibold text-teal-700 tabular-nums" dir="ltr">
                β = −0.0041***
              </span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              {lang === 'fa'
                ? 'پیوند نزدیک هزینه بی‌عملی را بالا می‌برد و انگیزه پایش را تشدید می‌کند؛ اما تنها تیم‌های بزرگ‌تر ظرفیت عملیاتی تبدیل این هوشیاری به امنیت واقعی را دارند.'
                : 'Tight coupling heightens perceived stakes of a cascade, prompting proactive vigilance—an advantage realized when the focal package has enough active developers.'}
            </p>
          </div>

          <MechanismChart
            xMax={400}
            xTicks={[0, 100, 200, 300, 400]}
            yMin={-2.25}
            yMax={0.08}
            yTicks={[0, -0.5, -1.0, -1.5, -2.0]}
            curXVal={focalDevs}
            calcFn={meFocal}
            accent="#1d4ed8"
            xLabel={lang === 'fa' ? 'تعداد توسعه‌دهندگان فعال بسته اصلی' : 'Active Focal Package Developers'}
            lang={lang}
          />

          <div className="space-y-2.5 pt-2 border-t border-slate-100">
            <div className="flex justify-between text-xs">
              <label htmlFor="s7-focal" className="font-medium text-slate-700">
                {lang === 'fa' ? 'تعداد توسعه‌دهندگان بسته اصلی:' : 'Focal Package Developers:'}
              </label>
              <span className="font-mono font-bold text-blue-800 tabular-nums">
                {formatNumber(focalDevs, lang)} {lang === 'fa' ? 'نفر' : 'devs'}
              </span>
            </div>
            <input
              id="s7-focal"
              type="range"
              min={0}
              max={400}
              step={10}
              value={focalDevs}
              onChange={(e) => setFocalDevs(Number(e.target.value))}
              className="w-full academic-slider"
            />
            <div className="flex items-center justify-between text-xs bg-blue-50/70 border border-blue-200/80 rounded-lg px-3 py-2">
              <span className="text-blue-900">
                {lang === 'fa' ? 'اثر نهایی پیوند نزدیک (Log-Odds):' : 'Marginal Effect of Tight Coupling:'}
              </span>
              <span className="font-mono font-bold text-blue-900 tabular-nums" dir="ltr">
                {focalVal.me.toFixed(3)} (±{focalVal.ci.toFixed(2)})
              </span>
            </div>
          </div>
        </div>

        {/* Panel 2: Inherited Ecosystem Oversight (Fig 2c) */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
                <Globe2 className="w-4 h-4 text-teal-700 shrink-0" />
                <span>{lang === 'fa' ? '۲. نظارت به ارث‌رسیده از اکوسیستم' : '2. Inherited Ecosystem Oversight'}</span>
              </h3>
              <span className="font-mono text-xs font-semibold text-teal-700 tabular-nums" dir="ltr">
                β = −0.0094***
              </span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              {lang === 'fa'
                ? 'در شبکه‌های با پیوند نزدیک، وابستگی‌ها به‌طور گسترده‌تری مشترک و قابل‌مشاهده‌اند؛ این مرکزیت، جوامع بزرگ‌تری از نگهدارندگان را جذب کرده و نظارت امنیتی را تقویت می‌کند.'
                : 'Interconnected dependencies are widely shared rather than isolated—higher visibility attracts larger upstream maintainer communities that catch and patch vulnerabilities faster.'}
            </p>
          </div>

          <MechanismChart
            xMax={16}
            xTicks={[0, 4, 8, 12, 16]}
            yMin={-0.31}
            yMax={0.02}
            yTicks={[0, -0.1, -0.2, -0.3]}
            curXVal={upstreamDevs}
            calcFn={meUpstream}
            accent="#0f766e"
            xLabel={lang === 'fa' ? 'میانگین توسعه‌دهندگان فعال به ازای هر وابستگی' : 'Avg. Active Developers per Dependency'}
            lang={lang}
          />

          <div className="space-y-2.5 pt-2 border-t border-slate-100">
            <div className="flex justify-between text-xs">
              <label htmlFor="s7-up" className="font-medium text-slate-700">
                {lang === 'fa' ? 'میانگین نگهدارندگان هر وابستگی:' : 'Avg. Developers per Dependency:'}
              </label>
              <span className="font-mono font-bold text-teal-800 tabular-nums">
                {formatNumber(upstreamDevs, lang)} {lang === 'fa' ? '(میانگین نمونه: ۱٫۹۶)' : '(sample mean: 1.96)'}
              </span>
            </div>
            <input
              id="s7-up"
              type="range"
              min={0}
              max={16}
              step={1}
              value={upstreamDevs}
              onChange={(e) => setUpstreamDevs(Number(e.target.value))}
              className="w-full academic-slider"
            />
            <div className="flex items-center justify-between text-xs bg-teal-50/70 border border-teal-200/80 rounded-lg px-3 py-2">
              <span className="text-teal-900">
                {lang === 'fa' ? 'اثر نهایی پیوند نزدیک (Log-Odds):' : 'Marginal Effect of Tight Coupling:'}
              </span>
              <span className="font-mono font-bold text-teal-900 tabular-nums" dir="ltr">
                {upVal.me.toFixed(3)} (±{upVal.ci.toFixed(2)})
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface MechanismChartProps {
  xMax: number;
  xTicks: number[];
  yMin: number;
  yMax: number;
  yTicks: number[];
  curXVal: number;
  calcFn: (x: number) => { me: number; ci: number };
  accent: string;
  xLabel: string;
  lang: Language;
}

const MechanismChart: React.FC<MechanismChartProps> = ({
  xMax,
  xTicks,
  yMin,
  yMax,
  yTicks,
  curXVal,
  calcFn,
  accent,
  xLabel,
  lang,
}) => {
  const W = 420;
  const H = 195;
  const padL = 48;
  const padR = 16;
  const padT = 14;
  const padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const xs = (x: number) => padL + (x / xMax) * plotW;
  const ys = (y: number) => padT + ((yMax - y) / (yMax - yMin)) * plotH;

  const steps = 8;
  const pts = Array.from({ length: steps + 1 }, (_, i) => (i / steps) * xMax);
  const path = pts
    .map((x, idx) => `${idx === 0 ? 'M' : 'L'} ${xs(x).toFixed(1)} ${ys(calcFn(x).me).toFixed(1)}`)
    .join(' ');

  const poly = [
    ...pts.map((x) => `${xs(x).toFixed(1)},${ys(calcFn(x).me + calcFn(x).ci).toFixed(1)}`),
    ...[...pts].reverse().map((x) => `${xs(x).toFixed(1)},${ys(calcFn(x).me - calcFn(x).ci).toFixed(1)}`),
  ].join(' ');

  const cur = calcFn(curXVal);

  return (
    <div className="bg-slate-50/70 border border-slate-200/80 rounded-lg p-2 flex-1 flex items-center justify-center min-h-[175px]" dir="ltr">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-full max-h-[210px]">
        {/* Protective region tint below 0 */}
        <rect x={padL} y={ys(0)} width={plotW} height={ys(yMin) - ys(0)} fill={accent} opacity="0.04" />

        {yTicks.map((t) => (
          <g key={t}>
            <line
              x1={padL}
              y1={ys(t)}
              x2={W - padR}
              y2={ys(t)}
              stroke={t === 0 ? '#dc2626' : '#e2e8f0'}
              strokeWidth={t === 0 ? 1.3 : 1}
              strokeDasharray={t === 0 ? '4 3' : undefined}
            />
            <text
              x={padL - 7}
              y={ys(t) + 3.5}
              textAnchor="end"
              fill={t === 0 ? '#dc2626' : '#64748b'}
              fontSize="9.5"
              fontFamily="IBM Plex Mono, monospace"
            >
              {t.toFixed(1)}
            </text>
          </g>
        ))}

        {/* 95% CI Band */}
        <polygon points={poly} fill={accent} opacity="0.14" />

        {/* Error bars */}
        {pts.map((x) => {
          const { me, ci } = calcFn(x);
          return (
            <g key={x}>
              <line x1={xs(x)} y1={ys(me - ci)} x2={xs(x)} y2={ys(me + ci)} stroke={accent} opacity="0.55" strokeWidth="1" />
              <circle cx={xs(x)} cy={ys(me)} r="2.2" fill={accent} />
            </g>
          );
        })}

        <path d={path} fill="none" stroke={accent} strokeWidth="2.2" />

        {/* Active Marker */}
        <line x1={xs(curXVal)} y1={ys(0)} x2={xs(curXVal)} y2={ys(cur.me)} stroke={accent} strokeDasharray="3 2" strokeWidth="1.5" />
        <circle cx={xs(curXVal)} cy={ys(cur.me)} r="5.5" fill={accent} stroke="#ffffff" strokeWidth="2" />

        {xTicks.map((x) => (
          <text
            key={x}
            x={xs(x)}
            y={H - padB + 14}
            textAnchor="middle"
            fill="#64748b"
            fontSize="9.5"
            fontFamily="IBM Plex Mono, monospace"
          >
            {x}
          </text>
        ))}

        <text
          x={padL + plotW / 2}
          y={H - 4}
          textAnchor="middle"
          fill="#475569"
          fontSize="10"
          fontWeight="600"
          style={{ fontFamily: lang === 'fa' ? 'Vazirmatn, sans-serif' : 'Plus Jakarta Sans, sans-serif' }}
        >
          {xLabel}
        </text>
      </svg>
    </div>
  );
};
