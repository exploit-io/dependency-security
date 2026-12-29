import React, { useState, useMemo } from 'react';
import { RotateCcw, Plus, Check } from 'lucide-react';
import { Language } from '../types';
import { formatNumber } from '../data/uiStrings';

interface Props {
  lang: Language;
}

const NODE_IDS = ['A', 'B', 'C', 'D', 'E'] as const;
type NodeId = (typeof NODE_IDS)[number];

const NODE_POS: Record<NodeId, { x: number; y: number; tierLabel: { en: string; fa: string } }> = {
  A: { x: 350, y: 120, tierLabel: { en: 'Focal', fa: 'کانونی' } },
  B: { x: 245, y: 58, tierLabel: { en: 'Tier 1', fa: 'لایه ۱' } },
  C: { x: 245, y: 182, tierLabel: { en: 'Tier 1', fa: 'لایه ۱' } },
  D: { x: 145, y: 182, tierLabel: { en: 'Tier 2', fa: 'لایه ۲' } },
  E: { x: 52, y: 182, tierLabel: { en: 'Tier 3', fa: 'لایه ۳' } },
};

// Base edges from Figure 1: A relies on B & C; C relies on D; D relies on E
// Directed edge u -> v means v relies on u (flow of dependency / vulnerability)
const BASE_EDGES: Array<[NodeId, NodeId]> = [
  ['B', 'A'],
  ['C', 'A'],
  ['D', 'C'],
  ['E', 'D'],
];

const EXTRA_TOGGLES: Array<{
  id: string;
  edge: [NodeId, NodeId];
  label: { en: string; fa: string };
}> = [
  { id: 'D->B', edge: ['D', 'B'], label: { en: 'B depends on D', fa: 'وابستگی B به D' } },
  { id: 'E->B', edge: ['E', 'B'], label: { en: 'B depends on E', fa: 'وابستگی B به E' } },
  { id: 'C->B', edge: ['C', 'B'], label: { en: 'B depends on C', fa: 'وابستگی B به C' } },
  { id: 'E->C', edge: ['E', 'C'], label: { en: 'C depends on E', fa: 'وابستگی C به E' } },
];

export const Slide3Formalization: React.FC<Props> = ({ lang }) => {
  const [activeExtras, setActiveExtras] = useState<string[]>([]);

  const toggleExtra = (id: string) => {
    setActiveExtras((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const allEdges = useMemo(() => {
    const extras = EXTRA_TOGGLES.filter((t) => activeExtras.includes(t.id)).map((t) => t.edge);
    return [...BASE_EDGES, ...extras];
  }, [activeExtras]);

  // Compute transitive reachability matrix M (all path lengths >= 1)
  // M[row][col] = 1 if node col depends (directly or indirectly) on node row (path from row to col)
  const reachability = useMemo(() => {
    const idxMap: Record<NodeId, number> = { A: 0, B: 1, C: 2, D: 3, E: 4 };
    const n = NODE_IDS.length;
    const mat: number[][] = Array.from({ length: n }, () => Array(n).fill(0));
    for (const [u, v] of allEdges) {
      mat[idxMap[u]][idxMap[v]] = 1;
    }
    // Floyd-Warshall transitive closure
    for (let k = 0; k < n; k++) {
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
          if (mat[i][k] && mat[k][j]) {
            mat[i][j] = 1;
          }
        }
      }
    }
    let ones = 0;
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        ones += mat[i][j];
      }
    }
    const couplingPct = (ones / (n * n)) * 100;
    return { mat, ones, couplingPct, n };
  }, [allEdges]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch h-full">
      {/* Left: Mathematical Definitions & Descriptive Stats */}
      <div className="lg:col-span-5 flex flex-col justify-between gap-4">
        <div className="space-y-3">
          <div className="text-xs font-medium text-slate-500">
            {lang === 'fa' ? '۰۳ · صورت‌بندی گرافی · بازسازی شکل ۱ و جدول ۱' : '03 · Graph Formalization · Figure 1 & Table 1 Metrics'}
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
            {lang === 'fa'
              ? 'اندازه‌گیری پیچیدگی و پیوند نزدیک در گراف G = (V, E)'
              : 'Measuring Complexity & Tight Coupling on G = (V, E)'}
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            {lang === 'fa'
              ? 'هر بسته به‌صورت گراف جهت‌دار مدل می‌شود که یال v₂ → v₁ به معنای وابستگی v₁ به v₂ است. طول مسیر، لایه (Tier) وابستگی را تعیین می‌کند.'
              : 'Each package is mapped as a directed graph G = (V, E). A directed edge v₂ → v₁ means v₁ relies on v₂. Path length defines tier: length 1 is direct; >1 is indirect.'}
          </p>
        </div>

        {/* Formula Definitions */}
        <div className="space-y-3">
          <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-blue-700">
                {lang === 'fa' ? 'پیچیدگی (Complexity)' : 'Complexity (Count)'}
              </span>
              <span className="font-mono text-slate-500 tabular-nums">
                {lang === 'fa' ? 'میانگین: ۲۷۸٫۳ · بیشینه: ۱٬۸۰۱' : 'Mean: 278.3 · Max: 1,801'}
              </span>
            </div>
            <div className="font-mono text-xs sm:text-sm text-slate-900 bg-slate-50 px-3 py-2 rounded-lg border border-slate-100" dir="ltr">
              Complexity<sub>it</sub> = |Direct Deps| + |Indirect Deps|
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-teal-700">
                {lang === 'fa' ? 'پیوند نزدیک (Tight Coupling)' : 'Tight Coupling (Reachability Density)'}
              </span>
              <span className="font-mono text-slate-500 tabular-nums">
                {lang === 'fa' ? 'میانگین: ۵٫۵۹٪ · بیشینه: ۸۸٫۹٪' : 'Mean: 5.59% · Max: 88.9%'}
              </span>
            </div>
            <div className="font-mono text-xs sm:text-sm text-slate-900 bg-slate-50 px-3 py-2 rounded-lg border border-slate-100" dir="ltr">
              TightCoupling<sub>it</sub> = ( Σ<sub>u,v</sub> M<sub>uv</sub> / |V|² ) × 100
            </div>
            <p className="text-xs text-slate-500 leading-snug pt-0.5">
              {lang === 'fa'
                ? 'درصد وابستگی‌هایی که به‌طور میانگین در صورت تغییر یک وابستگی تحت تأثیر قرار می‌گیرند.'
                : 'Average percentage of dependencies affected across all path lengths when one dependency changes.'}
            </p>
          </div>
        </div>

        {/* Table 1 Quick Benchmarks */}
        <div className="grid grid-cols-3 gap-2.5 pt-2 border-t border-slate-200 text-xs">
          <div>
            <div className="font-mono font-bold text-slate-900 text-base tabular-nums">
              {formatNumber('11.91', lang)}
            </div>
            <div className="text-slate-500">{lang === 'fa' ? 'میانگین عرض (افقی)' : 'Mean Width (Direct)'}</div>
          </div>
          <div>
            <div className="font-mono font-bold text-slate-900 text-base tabular-nums">
              {formatNumber('10.95', lang)}
            </div>
            <div className="text-slate-500">{lang === 'fa' ? 'میانگین عمق (تا ۳۷)' : 'Mean Depth (Max 37)'}</div>
          </div>
          <div>
            <div className="font-mono font-bold text-red-700 text-base tabular-nums">
              {formatNumber('18.3%', lang)}
            </div>
            <div className="text-slate-500">{lang === 'fa' ? 'بسته‌های آسیب‌پذیر' : 'Vulnerable Rate'}</div>
          </div>
        </div>
      </div>

      {/* Right: Interactive Figure 1 Graph + Live Reachability Matrix */}
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              {lang === 'fa' ? 'آزمایشگاه تعاملی گراف و ماتریس دسترس‌پذیری (شکل ۱)' : 'Interactive Graph & All-Paths Matrix Lab (Fig. 1)'}
            </h3>
            <p className="text-xs text-slate-500">
              {lang === 'fa'
                ? 'با افزودن یال‌های میان‌لایه‌ای ببینید چگونه پیچیدگی ثابت می‌ماند اما پیوند نزدیک جهش می‌کند.'
                : 'Add cross-tier edges below: watch Complexity stay fixed at 4 while Tight Coupling jumps.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setActiveExtras([])}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{lang === 'fa' ? 'شکل ۱ پایه' : 'Reset Fig. 1'}</span>
          </button>
        </div>

        {/* Toggle Cross-Dependency Buttons */}
        <div className="flex flex-wrap gap-2">
          {EXTRA_TOGGLES.map((t) => {
            const active = activeExtras.includes(t.id);
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => toggleExtra(t.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-teal-700 text-white border-teal-700'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                {active ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                <span>{t.label[lang]}</span>
              </button>
            );
          })}
        </div>

        {/* Split Graph + Matrix View */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center flex-1">
          {/* Directed Graph SVG */}
          <div className="md:col-span-7 bg-slate-50/70 border border-slate-200/80 rounded-lg p-2 h-full flex items-center justify-center min-h-[210px]" dir="ltr">
            <svg viewBox="0 0 405 240" className="w-full h-full max-h-[230px]">
              <defs>
                <marker id="fig1-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#475569" />
                </marker>
                <marker id="fig1-arrow-teal" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#0f766e" />
                </marker>
              </defs>

              {allEdges.map(([u, v], i) => {
                const p1 = NODE_POS[u];
                const p2 = NODE_POS[v];
                const isExtra = i >= BASE_EDGES.length;
                const dx = p2.x - p1.x;
                const dy = p2.y - p1.y;
                const len = Math.hypot(dx, dy);
                const x1 = p1.x + (dx / len) * 23;
                const y1 = p1.y + (dy / len) * 23;
                const x2 = p2.x - (dx / len) * 26;
                const y2 = p2.y - (dy / len) * 26;

                return (
                  <line
                    key={`${u}-${v}`}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={isExtra ? '#0f766e' : '#64748b'}
                    strokeWidth={isExtra ? 2.4 : 1.8}
                    strokeDasharray={isExtra ? '5 3' : undefined}
                    markerEnd={isExtra ? 'url(#fig1-arrow-teal)' : 'url(#fig1-arrow)'}
                  />
                );
              })}

              {NODE_IDS.map((id) => {
                const p = NODE_POS[id];
                const isFocal = id === 'A';
                return (
                  <g key={id}>
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r={21}
                      fill={isFocal ? '#0f172a' : '#ffffff'}
                      stroke={isFocal ? '#0f172a' : '#1d4ed8'}
                      strokeWidth="2"
                    />
                    <text
                      x={p.x}
                      y={p.y + 5}
                      textAnchor="middle"
                      fill={isFocal ? '#ffffff' : '#0f172a'}
                      fontSize="14"
                      fontWeight="700"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {id}
                    </text>
                    <text
                      x={p.x}
                      y={p.y + 34}
                      textAnchor="middle"
                      fill="#64748b"
                      fontSize="9.5"
                      style={{ fontFamily: lang === 'fa' ? 'Vazirmatn, sans-serif' : 'Plus Jakarta Sans, sans-serif' }}
                    >
                      {p.tierLabel[lang]}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* All-Paths Reachability Matrix */}
          <div className="md:col-span-5 flex flex-col justify-center gap-2">
            <div className="text-xs font-medium text-slate-600 flex items-center justify-between">
              <span>{lang === 'fa' ? 'ماتریس دسترس‌پذیری M' : 'Reachability Matrix M'}</span>
              <span className="font-mono text-[11px] text-slate-500" dir="ltr">row → col</span>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-2.5" dir="ltr">
              <table className="w-full text-center font-mono text-xs tabular-nums border-collapse">
                <thead>
                  <tr>
                    <th className="p-1 text-slate-400">↓/→</th>
                    {NODE_IDS.map((col) => (
                      <th key={col} className="p-1 font-semibold text-slate-700">{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {NODE_IDS.map((row, rIdx) => (
                    <tr key={row}>
                      <td className="p-1 font-semibold text-slate-700">{row}</td>
                      {NODE_IDS.map((col, cIdx) => {
                        const val = reachability.mat[rIdx][cIdx];
                        return (
                          <td key={col} className="p-0.5">
                            <div
                              className={`w-7 h-7 mx-auto rounded flex items-center justify-center font-semibold transition-colors ${
                                val === 1
                                  ? 'bg-teal-600 text-white'
                                  : 'bg-white text-slate-300 border border-slate-100'
                              }`}
                            >
                              {val}
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Live Calculated Metrics Footer */}
        <div className="grid grid-cols-3 gap-3 pt-3 border-t border-slate-200">
          <div className="bg-slate-50 rounded-lg px-3 py-2">
            <div className="text-[11px] text-slate-500">{lang === 'fa' ? 'پیچیدگی (تعداد وابستگی)' : 'Complexity (Deps)'}</div>
            <div className="text-lg font-bold font-mono tabular-nums text-blue-700">
              {formatNumber(4, lang)} <span className="text-xs font-normal text-slate-500">{lang === 'fa' ? '(ثابت)' : '(fixed)'}</span>
            </div>
          </div>
          <div className="bg-slate-50 rounded-lg px-3 py-2">
            <div className="text-[11px] text-slate-500">{lang === 'fa' ? 'مجموع درایه‌های ۱ ماتریس' : 'Active Paths (Σ M)'}</div>
            <div className="text-lg font-bold font-mono tabular-nums text-slate-900">
              {formatNumber(reachability.ones, lang)} / {formatNumber(25, lang)}
            </div>
          </div>
          <div className="bg-teal-50 border border-teal-200 rounded-lg px-3 py-2">
            <div className="text-[11px] text-teal-800 font-medium">{lang === 'fa' ? 'پیوند نزدیک (Tight Coupling)' : 'Tight Coupling (%)'}</div>
            <div className="text-lg font-bold font-mono tabular-nums text-teal-800">
              {formatNumber(reachability.couplingPct.toFixed(1), lang)}%
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
