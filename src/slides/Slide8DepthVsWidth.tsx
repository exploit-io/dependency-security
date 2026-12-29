import React, { useState, useMemo } from 'react';
import { ArrowDownWideNarrow, ArrowRightLeft } from 'lucide-react';
import { Language } from '../types';
import { formatNumber } from '../data/uiStrings';

interface Props {
  lang: Language;
}

export const Slide8DepthVsWidth: React.FC<Props> = ({ lang }) => {
  const [width, setWidth] = useState<number>(4); // Direct tier-1 deps (Horizontal)
  const [depth, setDepth] = useState<number>(6); // Max path length / tiers (Vertical)

  // Table 4 Column (4): Horizontal = +0.0159*** (+1.6% odds/unit), Vertical = +0.0894*** (+9.4% odds/unit)
  const widthOddsMult = Math.exp(0.0159 * width);
  const depthOddsMult = Math.exp(0.0894 * depth);
  const totalOddsMult = widthOddsMult * depthOddsMult;

  const widthPct = (widthOddsMult - 1) * 100;
  const depthPct = (depthOddsMult - 1) * 100;
  const totalPct = (totalOddsMult - 1) * 100;

  // Generate dynamic layered SVG tree for visualization
  const tree = useMemo(() => {
    const svgW = 480;
    const svgH = 260;
    const topY = 28;
    const bottomY = 232;
    const tierGap = depth > 1 ? (bottomY - topY) / depth : 110;

    interface TreeNode {
      id: string;
      tier: number;
      x: number;
      y: number;
    }
    const nodes: TreeNode[] = [{ id: 'root', tier: 0, x: svgW / 2, y: topY }];
    const edges: Array<{ x1: number; y1: number; x2: number; y2: number; tier: number }> = [];

    // Tier 1: width direct dependencies
    const tier1Count = width;
    const span1 = Math.min(410, Math.max(120, tier1Count * 36));
    const start1 = (svgW - span1) / 2;
    const tier1Nodes: TreeNode[] = [];
    for (let i = 0; i < tier1Count; i++) {
      const x = tier1Count === 1 ? svgW / 2 : start1 + (i / (tier1Count - 1)) * span1;
      const node: TreeNode = { id: `t1-${i}`, tier: 1, x, y: topY + tierGap };
      tier1Nodes.push(node);
      nodes.push(node);
      edges.push({ x1: svgW / 2, y1: topY, x2: x, y2: node.y, tier: 1 });
    }

    // Tiers 2..depth: cascade from first 2–3 direct branches so depth is unmistakably clear
    let prevLayer = tier1Nodes.slice(0, Math.min(3, tier1Nodes.length));
    for (let t = 2; t <= depth; t++) {
      const y = topY + tierGap * t;
      const nextCount = Math.min(Math.max(2, prevLayer.length), 4);
      const span = Math.min(280, Math.max(90, nextCount * 68));
      const startX = (svgW - span) / 2;
      const currentLayer: TreeNode[] = [];
      for (let j = 0; j < nextCount; j++) {
        const x = nextCount === 1 ? svgW / 2 : startX + (j / (nextCount - 1)) * span;
        const node: TreeNode = { id: `t${t}-${j}`, tier: t, x, y };
        currentLayer.push(node);
        nodes.push(node);
        const parent = prevLayer[j % prevLayer.length];
        edges.push({ x1: parent.x, y1: parent.y, x2: x, y2: y, tier: t });
      }
      prevLayer = currentLayer;
    }

    return { nodes, edges, svgW, svgH, topY, tierGap };
  }, [width, depth]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch h-full">
      {/* Left Quantitative Comparison */}
      <div className="lg:col-span-5 flex flex-col justify-between gap-4">
        <div className="space-y-3">
          <div className="text-xs font-medium text-slate-500">
            {lang === 'fa' ? '۰۸ · کالبدشکافی پیچیدگی · جدول ۴ ستون (۴)' : '08 · Structural Anatomy · Table 4 Col. (4)'}
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
            {lang === 'fa'
              ? 'عمق شبکه بسیار پرخطرتر از عرض آن است'
              : 'Vertical Depth Beats Horizontal Width Nearly 6-to-1'}
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            {lang === 'fa'
              ? 'نویسندگان پیچیدگی را به دو بُعد هندسی تفکیک می‌کنند (بدون بُعد مکانی در فضای دیجیتال): عرض افقی (وابستگی‌های مستقیم لایه ۱) و عمق عمودی (تعداد کل لایه‌ها یا بیشینه طول مسیر).'
              : 'Decomposing complexity into Width (direct tier-1 dependencies) vs. Depth (max path length / tiers) reveals that deep indirect chains drive disproportionate vulnerability exposure.'}
          </p>
        </div>

        {/* Head-to-Head Unit Impact Comparison */}
        <div className="space-y-3">
          <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-blue-700 flex items-center gap-1.5">
                <ArrowRightLeft className="w-4 h-4" />
                {lang === 'fa' ? 'پیچیدگی افقی (عرض · لایه ۱)' : 'Horizontal Complexity (Width)'}
              </span>
              <span className="font-mono text-xs font-bold text-blue-800 tabular-nums" dir="ltr">
                β = +0.0159***
              </span>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-bold font-mono tabular-nums text-slate-900" dir="ltr">
                +{formatNumber('1.6', lang)}%
              </span>
              <span className="text-xs text-slate-500">
                {lang === 'fa' ? 'افزایش شانس به ازای +۱ وابستگی مستقیم (میانگین ۱۱٫۹)' : 'odds per +1 direct dep (Mean 11.91)'}
              </span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-blue-600 rounded-full" style={{ width: '17%' }} />
            </div>
          </div>

          <div className="bg-red-50/70 border border-red-200 rounded-xl p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-red-800 flex items-center gap-1.5">
                <ArrowDownWideNarrow className="w-4 h-4" />
                {lang === 'fa' ? 'پیچیدگی عمودی (عمق · لایه‌ها)' : 'Vertical Complexity (Depth)'}
              </span>
              <span className="font-mono text-xs font-bold text-red-800 tabular-nums" dir="ltr">
                β = +0.0894***
              </span>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-bold font-mono tabular-nums text-red-900" dir="ltr">
                +{formatNumber('9.4', lang)}%
              </span>
              <span className="text-xs text-red-800/80">
                {lang === 'fa' ? 'افزایش شانس به ازای +۱ لایه عمق (میانگین ۱۰٫۹، بیشینه ۳۷)' : 'odds per +1 tier deeper (Mean 10.95, Max 37)'}
              </span>
            </div>
            <div className="h-2 bg-red-100 rounded-full overflow-hidden">
              <div className="h-full bg-red-600 rounded-full" style={{ width: '100%' }} />
            </div>
          </div>
        </div>

        {/* Architectural Takeaway */}
        <div className="text-xs text-slate-600 bg-slate-100/90 rounded-xl p-3.5 leading-relaxed">
          <strong className="text-slate-900">
            {lang === 'fa' ? 'توصیه معماری: ' : 'Architectural Rule: '}
          </strong>
          {lang === 'fa'
            ? 'مسطح‌سازی شبکه وابستگی (انتخاب بسته‌های مستقیم و ساده‌تر به‌جای زنجیره‌های تودرتوی عمیق) ریسک آسیب‌پذیری‌های پنهان را به‌طور نامتناسبی کاهش می‌دهد.'
            : 'Flattening dependency graphs—replacing deeply nested libraries with simpler, direct dependencies—cuts hidden supply-chain exposure far more effectively than trimming direct imports alone.'}
        </div>
      </div>

      {/* Right Interactive Flatten vs. Deepen Comparator */}
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              {lang === 'fa' ? 'مقایسه‌گر تعاملی «مسطح‌سازی در برابر عمیق‌سازی»' : 'Interactive "Flatten vs. Deepen" Graph Comparator'}
            </h3>
            <p className="text-xs text-slate-500">
              {lang === 'fa'
                ? 'عرض و عمق گراف را مقایسه کنید تا جهش ریسک در لایه‌های عمیق را ببینید.'
                : 'Compare a wide-but-shallow tree against a narrow-but-deep transitive chain.'}
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => { setWidth(12); setDepth(2); }}
              className={`px-2.5 py-1 text-xs font-medium rounded-md cursor-pointer whitespace-nowrap ${
                width === 12 && depth === 2 ? 'bg-blue-700 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {lang === 'fa' ? 'تخت و عریض (W=12, D=2)' : 'Flat & Wide (12, 2)'}
            </button>
            <button
              type="button"
              onClick={() => { setWidth(3); setDepth(8); }}
              className={`px-2.5 py-1 text-xs font-medium rounded-md cursor-pointer whitespace-nowrap ${
                width === 3 && depth === 8 ? 'bg-red-700 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {lang === 'fa' ? 'عمیق و تودرتو (W=3, D=8)' : 'Deep & Nested (3, 8)'}
            </button>
          </div>
        </div>

        {/* Dynamic SVG Tree */}
        <div className="flex-1 min-h-[220px] bg-slate-50/70 border border-slate-200/80 rounded-lg p-2 flex items-center justify-center" dir="ltr">
          <svg viewBox={`0 0 ${tree.svgW} ${tree.svgH}`} className="w-full h-full max-h-[260px]">
            {/* Subtle horizontal tier guide lines */}
            {Array.from({ length: depth }, (_, i) => i + 1).map((t) => {
              const y = tree.topY + tree.tierGap * t;
              return (
                <g key={t}>
                  <line x1={38} y1={y} x2={tree.svgW - 14} y2={y} stroke="#e2e8f0" strokeDasharray="3 3" />
                  <text
                    x={32}
                    y={y + 3}
                    textAnchor="end"
                    fill={t === 1 ? '#1d4ed8' : t >= 5 ? '#dc2626' : '#64748b'}
                    fontSize="9.5"
                    fontFamily="IBM Plex Mono, monospace"
                    fontWeight="600"
                  >
                    T{t}
                  </text>
                </g>
              );
            })}

            {/* Edges */}
            {tree.edges.map((e, i) => (
              <line
                key={i}
                x1={e.x1}
                y1={e.y1}
                x2={e.x2}
                y2={e.y2}
                stroke={e.tier === 1 ? '#93c5fd' : e.tier >= 5 ? '#fca5a5' : '#cbd5e1'}
                strokeWidth={1.6}
              />
            ))}

            {/* Nodes */}
            {tree.nodes.map((n) => {
              const isRoot = n.tier === 0;
              const isDirect = n.tier === 1;
              const isDeep = n.tier >= 5;
              return (
                <circle
                  key={n.id}
                  cx={n.x}
                  cy={n.y}
                  r={isRoot ? 11 : isDirect ? 7 : 5.5}
                  fill={isRoot ? '#0f172a' : isDirect ? '#1d4ed8' : isDeep ? '#dc2626' : '#64748b'}
                  stroke="#ffffff"
                  strokeWidth="1.5"
                />
              );
            })}
          </svg>
        </div>

        {/* Sliders */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <label htmlFor="s8-w" className="font-medium text-blue-800">
                {lang === 'fa' ? 'عرض (وابستگی‌های مستقیم)' : 'Width (Direct Deps)'}
              </label>
              <span className="font-mono font-bold text-blue-800 tabular-nums">{formatNumber(width, lang)}</span>
            </div>
            <input
              id="s8-w"
              type="range"
              min={1}
              max={14}
              step={1}
              value={width}
              onChange={(e) => setWidth(Number(e.target.value))}
              className="w-full academic-slider"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <label htmlFor="s8-d" className="font-medium text-red-800">
                {lang === 'fa' ? 'عمق (تعداد لایه‌ها)' : 'Depth (Max Tiers)'}
              </label>
              <span className="font-mono font-bold text-red-800 tabular-nums">{formatNumber(depth, lang)}</span>
            </div>
            <input
              id="s8-d"
              type="range"
              min={1}
              max={10}
              step={1}
              value={depth}
              onChange={(e) => setDepth(Number(e.target.value))}
              className="w-full academic-slider"
            />
          </div>
        </div>

        {/* Calculated Odds Breakdown */}
        <div className="grid grid-cols-3 gap-2.5 pt-2 border-t border-slate-200 text-xs">
          <div className="bg-blue-50/70 border border-blue-200 rounded-lg px-3 py-2">
            <div className="text-[11px] text-blue-800">{lang === 'fa' ? 'سهم عرض (افقی)' : 'Width Contribution'}</div>
            <div className="text-base font-bold font-mono tabular-nums text-blue-900" dir="ltr">
              +{widthPct.toFixed(1)}%
            </div>
          </div>
          <div className="bg-red-50/70 border border-red-200 rounded-lg px-3 py-2">
            <div className="text-[11px] text-red-800">{lang === 'fa' ? 'سهم عمق (عمودی)' : 'Depth Contribution'}</div>
            <div className="text-base font-bold font-mono tabular-nums text-red-900" dir="ltr">
              +{depthPct.toFixed(1)}%
            </div>
          </div>
          <div className="bg-slate-900 text-white rounded-lg px-3 py-2">
            <div className="text-[11px] text-slate-300">{lang === 'fa' ? 'افزایش کل شانس' : 'Combined Odds Lift'}</div>
            <div className="text-base font-bold font-mono tabular-nums" dir="ltr">
              +{totalPct.toFixed(1)}%
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
