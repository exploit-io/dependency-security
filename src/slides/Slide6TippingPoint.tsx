import React, { useState } from 'react';
import { ShieldCheck, MinusCircle, AlertOctagon } from 'lucide-react';
import { Language } from '../types';
import { formatNumber } from '../data/uiStrings';

interface Props {
  lang: Language;
}

// Table 4 Column (1): TightCoupling = -0.0934*** (SE 0.0082), TightCoupling x Complexity = +0.0010*** (SE 0.00005)
function calcME(c: number): { me: number; ciHalf: number } {
  const me = -0.0934 + 0.001 * c;
  // Approximate SE using var(b1) + c^2*var(b3) for visual 95% CI matching Figure 2(a)
  const se = Math.sqrt(0.0082 ** 2 + (c * 0.00005) ** 2);
  return { me, ciHalf: 1.96 * se };
}

export const Slide6TippingPoint: React.FC<Props> = ({ lang }) => {
  const [complexity, setComplexity] = useState<number>(350);

  const { me, ciHalf } = calcME(complexity);
  const oddsImpactPct = (Math.exp(me) - 1) * 100;

  const regime: 'protective' | 'transition' | 'harmful' =
    complexity < 100 ? 'protective' : complexity <= 200 ? 'transition' : 'harmful';

  // SVG chart coordinates (matching Figure 2a: x = 1..1000, y = -0.2..1.05)
  const padL = 52;
  const padR = 20;
  const padT = 18;
  const padB = 38;
  const W = 500;
  const H = 265;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const xScale = (c: number) => padL + (c / 1000) * plotW;
  const yMin = -0.22;
  const yMax = 1.05;
  const yScale = (y: number) => padT + ((yMax - y) / (yMax - yMin)) * plotH;

  const samplePoints = [1, 100, 200, 300, 400, 500, 600, 700, 800, 900, 1000];
  const linePath = samplePoints
    .map((c, idx) => `${idx === 0 ? 'M' : 'L'} ${xScale(c).toFixed(1)} ${yScale(calcME(c).me).toFixed(1)}`)
    .join(' ');

  const upperBand = samplePoints.map((c) => {
    const { me: m, ciHalf: h } = calcME(c);
    return `${xScale(c).toFixed(1)},${yScale(m + h).toFixed(1)}`;
  });
  const lowerBand = [...samplePoints].reverse().map((c) => {
    const { me: m, ciHalf: h } = calcME(c);
    return `${xScale(c).toFixed(1)},${yScale(m - h).toFixed(1)}`;
  });
  const bandPoints = [...upperBand, ...lowerBand].join(' ');

  const curX = xScale(complexity);
  const curY = yScale(me);
  const zeroY = yScale(0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch h-full">
      {/* Left Analytical Narrative */}
      <div className="lg:col-span-5 flex flex-col justify-between gap-4">
        <div className="space-y-3">
          <div className="text-xs font-medium text-slate-500">
            {lang === 'fa' ? '۰۶ · شرایط مرزی · بازسازی شکل ۲-الف و جدول ۴ ستون (۱)' : '06 · Boundary Conditions · Figure 2(a) & Table 4 Col. (1)'}
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
            {lang === 'fa'
              ? 'نقطه عطف ۲۰۰ وابستگی: وقتی پیوند نزدیک دوباره خطرناک می‌شود'
              : 'The 200-Dependency Tipping Point: When Tight Coupling Reverses'}
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            {lang === 'fa'
              ? 'چرا میانگین اثر پیوند نزدیک منفی است اما نظریه حوادث عادی هشدار می‌دهد؟ تعامل پیوند نزدیک با پیچیدگی (۰٫۰۰۱۰+***) نشان می‌دهد که اثر محافظتی تنها در شبکه‌های کم‌پیچیده برقرار است.'
              : 'To reconcile the main finding with Normal Accident Theory, Yoo et al. interact Tight Coupling with Complexity (+0.0010***, p < 0.01). The protective effect holds only while dependency networks stay cognitively manageable.'}
          </p>
        </div>

        {/* Three Regimes Breakdown */}
        <div className="space-y-2.5">
          <div
            className={`p-3.5 rounded-xl border transition-colors ${
              regime === 'protective' ? 'bg-teal-50 border-teal-300' : 'bg-white border-slate-200'
            }`}
          >
            <div className="flex items-center justify-between text-xs font-semibold text-teal-800">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" />
                {lang === 'fa' ? 'ناحیه ۱: زیر ۱۰۰ وابستگی' : 'Regime 1: < 100 Dependencies'}
              </span>
              <span className="font-mono" dir="ltr">ME &lt; 0</span>
            </div>
            <p className="text-xs text-slate-600 mt-1">
              {lang === 'fa'
                ? 'پیوند نزدیک به‌طور معنادار احتمال آسیب‌پذیری را کاهش می‌دهد (هوشیاری و نظارت کارآمد).'
                : 'Tight coupling significantly lowers vulnerability probability—interdependence spurs vigilance.'}
            </p>
          </div>

          <div
            className={`p-3.5 rounded-xl border transition-colors ${
              regime === 'transition' ? 'bg-amber-50 border-amber-300' : 'bg-white border-slate-200'
            }`}
          >
            <div className="flex items-center justify-between text-xs font-semibold text-amber-800">
              <span className="flex items-center gap-1.5">
                <MinusCircle className="w-4 h-4" />
                {lang === 'fa' ? 'ناحیه ۲: حدود ۱۰۰ تا ۲۰۰ وابستگی' : 'Regime 2: ~100–200 Dependencies'}
              </span>
              <span className="font-mono" dir="ltr">ME ≈ 0</span>
            </div>
            <p className="text-xs text-slate-600 mt-1">
              {lang === 'fa'
                ? 'منطقه گذار: هزینه هماهنگی با اثر هوشیاری خنثی می‌شود و اثر از نظر آماری بی‌معنا می‌گردد.'
                : 'Transition zone: coordination burden offsets heightened vigilance; marginal effect crosses zero.'}
            </p>
          </div>

          <div
            className={`p-3.5 rounded-xl border transition-colors ${
              regime === 'harmful' ? 'bg-red-50 border-red-300' : 'bg-white border-slate-200'
            }`}
          >
            <div className="flex items-center justify-between text-xs font-semibold text-red-800">
              <span className="flex items-center gap-1.5">
                <AlertOctagon className="w-4 h-4" />
                {lang === 'fa' ? 'ناحیه ۳: بالای ۲۰۰ وابستگی (میانه نمونه)' : 'Regime 3: > 200 Dependencies (~Median)'}
              </span>
              <span className="font-mono" dir="ltr">ME &gt; 0</span>
            </div>
            <p className="text-xs text-slate-600 mt-1">
              {lang === 'fa'
                ? 'وارونگی کامل علامت! در نیمی از بسته‌ها، پیوند نزدیک ریسک آسیب‌پذیری را تشدید می‌کند (مطابق NAT).'
                : 'Sign reversal! For ~half of packages, tight coupling amplifies vulnerability risk as NAT warned.'}
            </p>
          </div>
        </div>
      </div>

      {/* Right Interactive Figure 2(a) Marginal Effects Plot */}
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              {lang === 'fa' ? 'نمودار تعاملی اثر نهایی پیوند نزدیک (شکل ۲-الف)' : 'Interactive Marginal Effects of Tight Coupling (Fig. 2a)'}
            </h3>
            <p className="text-xs text-slate-500">
              {lang === 'fa'
                ? 'اثر بر پیش‌بینی خطی با بازه اطمینان ۹۵٪ · ضریب تعامل: ۰٫۰۰۱۰+***'
                : 'Effect on linear prediction with 95% CIs · Interaction β = +0.0010***'}
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            {[
              { val: 30, label: lang === 'fa' ? '۳۰ گره' : '30 deps' },
              { val: 150, label: lang === 'fa' ? '۱۵۰ گره' : '150 deps' },
              { val: 500, label: lang === 'fa' ? '۵۰۰ گره' : '500 deps' },
            ].map((p) => (
              <button
                key={p.val}
                type="button"
                onClick={() => setComplexity(p.val)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  complexity === p.val
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* SVG Marginal Effects Plot */}
        <div className="bg-slate-50/70 border border-slate-200/80 rounded-lg p-3 flex items-center justify-center flex-1 min-h-[240px]" dir="ltr">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-full max-h-[280px]">
            {/* Shaded Regimes */}
            <rect x={xScale(0)} y={padT} width={xScale(100) - xScale(0)} height={plotH} fill="#f0fdfa" />
            <rect x={xScale(100)} y={padT} width={xScale(200) - xScale(100)} height={plotH} fill="#fffbeb" />
            <rect x={xScale(200)} y={padT} width={xScale(1000) - xScale(200)} height={plotH} fill="#fef2f2" opacity="0.65" />

            {/* Horizontal Grid Lines */}
            {[0, 0.25, 0.5, 0.75, 1.0].map((tick) => (
              <g key={tick}>
                <line
                  x1={padL}
                  y1={yScale(tick)}
                  x2={W - padR}
                  y2={yScale(tick)}
                  stroke={tick === 0 ? '#dc2626' : '#e2e8f0'}
                  strokeWidth={tick === 0 ? 1.4 : 1}
                  strokeDasharray={tick === 0 ? '4 3' : undefined}
                />
                <text
                  x={padL - 8}
                  y={yScale(tick) + 3.5}
                  textAnchor="end"
                  fill={tick === 0 ? '#dc2626' : '#64748b'}
                  fontSize="10"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {tick.toFixed(2)}
                </text>
              </g>
            ))}

            {/* Vertical 200-dependency Tipping Point Marker */}
            <line
              x1={xScale(200)}
              y1={padT}
              x2={xScale(200)}
              y2={H - padB}
              stroke="#b45309"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
            <text
              x={xScale(200) + 5}
              y={padT + 13}
              fill="#b45309"
              fontSize="10"
              fontWeight="600"
              style={{ fontFamily: lang === 'fa' ? 'Vazirmatn, sans-serif' : 'Plus Jakarta Sans, sans-serif' }}
            >
              {lang === 'fa' ? 'آستانه ۲۰۰ (میانه)' : '200-dep threshold'}
            </text>

            {/* 95% CI Shaded Band */}
            <polygon points={bandPoints} fill="#0f172a" opacity="0.11" />

            {/* Error bars matching paper Figure 2(a) */}
            {samplePoints.map((c) => {
              const { me: m, ciHalf: h } = calcME(c);
              return (
                <g key={c}>
                  <line
                    x1={xScale(c)}
                    y1={yScale(m - h)}
                    x2={xScale(c)}
                    y2={yScale(m + h)}
                    stroke="#64748b"
                    strokeWidth="1"
                  />
                  <circle cx={xScale(c)} cy={yScale(m)} r="2.6" fill="#0f172a" />
                </g>
              );
            })}

            {/* Main Marginal Effect Line */}
            <path d={linePath} fill="none" stroke="#0f172a" strokeWidth="2.2" />

            {/* Interactive Cursor Drop Line & Point */}
            <line x1={curX} y1={zeroY} x2={curX} y2={curY} stroke={regime === 'protective' ? '#0f766e' : regime === 'transition' ? '#d97706' : '#dc2626'} strokeWidth="2" />
            <circle
              cx={curX}
              cy={curY}
              r="6.5"
              fill={regime === 'protective' ? '#0f766e' : regime === 'transition' ? '#d97706' : '#dc2626'}
              stroke="#ffffff"
              strokeWidth="2"
            />

            {/* X-axis Ticks */}
            {[0, 200, 400, 600, 800, 1000].map((c) => (
              <text
                key={c}
                x={xScale(c)}
                y={H - padB + 15}
                textAnchor="middle"
                fill="#64748b"
                fontSize="10"
                fontFamily="IBM Plex Mono, monospace"
              >
                {c === 0 ? '1' : c}
              </text>
            ))}
            <text
              x={padL + plotW / 2}
              y={H - 5}
              textAnchor="middle"
              fill="#334155"
              fontSize="11"
              fontWeight="600"
              style={{ fontFamily: lang === 'fa' ? 'Vazirmatn, sans-serif' : 'Plus Jakarta Sans, sans-serif' }}
            >
              {lang === 'fa' ? 'تعداد وابستگی‌ها (Complexity)' : 'Number of Dependencies (Complexity)'}
            </text>
          </svg>
        </div>

        {/* Interactive Scrubber & Live Readout */}
        <div className="space-y-3">
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <label htmlFor="s6-comp" className="font-medium text-slate-700">
                {lang === 'fa' ? 'پیچیدگی شبکه وابستگی (تعداد کل وابستگی‌ها):' : 'Inspect Network Complexity (Total Dependencies):'}
              </label>
              <span className="font-mono font-bold text-slate-900 tabular-nums">
                {formatNumber(complexity, lang)} {lang === 'fa' ? 'وابستگی' : 'dependencies'}
              </span>
            </div>
            <input
              id="s6-comp"
              type="range"
              min={1}
              max={1000}
              step={1}
              value={complexity}
              onChange={(e) => setComplexity(Number(e.target.value))}
              className="w-full academic-slider"
            />
          </div>

          <div className="grid grid-cols-3 gap-2.5 pt-2 border-t border-slate-200 text-xs">
            <div className="bg-slate-50 rounded-lg px-3 py-2">
              <div className="text-[11px] text-slate-500">{lang === 'fa' ? 'اثر نهایی (Log-Odds)' : 'Marginal Effect (β)'}</div>
              <div
                className={`text-base font-bold font-mono tabular-nums ${
                  me < 0 ? 'text-teal-700' : 'text-red-700'
                }`}
                dir="ltr"
              >
                {me >= 0 ? '+' : ''}{me.toFixed(3)}
              </div>
            </div>
            <div className="bg-slate-50 rounded-lg px-3 py-2">
              <div className="text-[11px] text-slate-500">{lang === 'fa' ? 'تغییر شانس به ازای +1pp پیوند' : 'Odds Δ per +1 pp Coupling'}</div>
              <div
                className={`text-base font-bold font-mono tabular-nums ${
                  oddsImpactPct < 0 ? 'text-teal-700' : 'text-red-700'
                }`}
                dir="ltr"
              >
                {oddsImpactPct >= 0 ? '+' : ''}{oddsImpactPct.toFixed(1)}%
              </div>
            </div>
            <div
              className={`rounded-lg px-3 py-2 border ${
                regime === 'protective'
                  ? 'bg-teal-50 border-teal-200 text-teal-800'
                  : regime === 'transition'
                    ? 'bg-amber-50 border-amber-200 text-amber-800'
                    : 'bg-red-50 border-red-200 text-red-800'
              }`}
            >
              <div className="text-[11px] opacity-80">{lang === 'fa' ? 'وضعیت رژیم' : 'Active Regime'}</div>
              <div className="text-xs font-bold mt-0.5">
                {regime === 'protective'
                  ? lang === 'fa'
                    ? 'محافظتی (منفی)'
                    : 'Protective (−)'
                  : regime === 'transition'
                    ? lang === 'fa'
                      ? 'ناحیه گذار (خنثی)'
                      : 'Transition (Null)'
                    : lang === 'fa'
                      ? 'تشدید ریسک (مثبت)'
                      : 'Risk Amplifying (+)'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
