import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, RotateCcw, MousePointerClick } from 'lucide-react';
import { Language } from '../types';
import { formatNumber } from '../data/uiStrings';

interface Props {
  lang: Language;
}

interface GraphNode {
  id: string;
  label: string;
  tier: number;
  x: number;
  y: number;
  role: { en: string; fa: string };
}

interface GraphEdge {
  from: string; // upstream dependency
  to: string;   // downstream dependent
}

const NODES: GraphNode[] = [
  { id: 'app', label: 'focal-app', tier: 0, x: 465, y: 185, role: { en: 'Focal Package (v₀)', fa: 'بسته کانونی (v₀)' } },
  { id: 'web', label: 'web-router', tier: 1, x: 335, y: 95, role: { en: 'Tier 1 · Direct', fa: 'لایه ۱ · مستقیم' } },
  { id: 'auth', label: 'auth-kit', tier: 1, x: 335, y: 275, role: { en: 'Tier 1 · Direct', fa: 'لایه ۱ · مستقیم' } },
  { id: 'http', label: 'http-parse', tier: 2, x: 200, y: 70, role: { en: 'Tier 2 · Indirect', fa: 'لایه ۲ · غیرمستقیم' } },
  { id: 'jwt', label: 'token-sign', tier: 2, x: 200, y: 185, role: { en: 'Tier 2 · Indirect', fa: 'لایه ۲ · غیرمستقیم' } },
  { id: 'yaml', label: 'cfg-loader', tier: 2, x: 200, y: 300, role: { en: 'Tier 2 · Indirect', fa: 'لایه ۲ · غیرمستقیم' } },
  { id: 'regex', label: 'str-match', tier: 3, x: 68, y: 115, role: { en: 'Tier 3 · Deep Indirect', fa: 'لایه ۳ · غیرمستقیم عمیق' } },
  { id: 'crypto', label: 'crypto-util', tier: 3, x: 68, y: 255, role: { en: 'Tier 3 · Deep Indirect', fa: 'لایه ۳ · غیرمستقیم عمیق' } },
];

const EDGES: GraphEdge[] = [
  { from: 'web', to: 'app' },
  { from: 'auth', to: 'app' },
  { from: 'http', to: 'web' },
  { from: 'jwt', to: 'web' },
  { from: 'jwt', to: 'auth' },
  { from: 'yaml', to: 'auth' },
  { from: 'regex', to: 'http' },
  { from: 'regex', to: 'jwt' },
  { from: 'crypto', to: 'jwt' },
  { from: 'crypto', to: 'yaml' },
];

function getDownstreamNodes(sourceId: string): { nodes: Set<string>; edges: Set<string> } {
  const visited = new Set<string>([sourceId]);
  const activeEdges = new Set<string>();
  const queue = [sourceId];
  while (queue.length > 0) {
    const cur = queue.shift()!;
    for (const edge of EDGES) {
      if (edge.from === cur) {
        activeEdges.add(`${edge.from}->${edge.to}`);
        if (!visited.has(edge.to)) {
          visited.add(edge.to);
          queue.push(edge.to);
        }
      }
    }
  }
  return { nodes: visited, edges: activeEdges };
}

export const Slide1Intro: React.FC<Props> = ({ lang }) => {
  const [infectedSource, setInfectedSource] = useState<string>('crypto');

  const propagation = useMemo(() => {
    if (!infectedSource) return { nodes: new Set<string>(), edges: new Set<string>() };
    return getDownstreamNodes(infectedSource);
  }, [infectedSource]);

  const selectedNode = NODES.find((n) => n.id === infectedSource);
  const compromisedCount = propagation.nodes.size;

  const stats = [
    {
      value: lang === 'fa' ? '≈ ۸۰٪' : '~80%',
      label: lang === 'fa' ? 'سهم کد از وابستگی‌ها' : 'Source code from dependencies',
    },
    {
      value: lang === 'fa' ? '۶۰٪ / ۸۱٪' : '60% / 81%',
      label: lang === 'fa' ? 'متن‌باز / تجاری با آسیب‌پذیری' : 'OSS / commercial w/ vuln. deps',
    },
    {
      value: lang === 'fa' ? '۶۵۰٪+' : '+650%',
      label: lang === 'fa' ? 'رشد حملات زنجیره تأمین (۲۰۲۰–۲۱)' : 'Supply-chain attack surge (2020–21)',
    },
    {
      value: lang === 'fa' ? '۱۴۳ میلیون' : '143M',
      label: lang === 'fa' ? 'افراد متأثر در نفوذ Equifax' : 'Exposed in Equifax framework flaw',
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch h-full">
      {/* Left Narrative Column */}
      <div className="lg:col-span-6 flex flex-col justify-between gap-6">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
            <span>{lang === 'fa' ? 'نشریه سیستم‌های اطلاعات مدیریت (JMIS)' : 'Journal of Management Information Systems'}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{formatNumber('2025', lang)}, Vol. {formatNumber('42', lang)}({formatNumber('4', lang)})</span>
            <span aria-hidden="true">·</span>
            <span>{lang === 'fa' ? 'دیدگاه شبکه‌های پیچیده' : 'Complex Networks Perspective'}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-slate-900 leading-[1.14] text-balance">
            {lang === 'fa'
              ? 'ساختار شبکه وابستگی و آسیب‌پذیری‌های امنیتی در زنجیره تأمین نرم‌افزار'
              : 'Dependency Network Structure and Security Vulnerabilities in Software Supply Chains'}
          </h1>

          <p className="text-sm sm:text-base text-slate-600 font-medium">
            {lang === 'fa'
              ? 'یو (Eunae Yoo)، کریگ‌هد (Christopher W. Craighead) و سمتانی (Sagar Samtani)'
              : 'Eunae Yoo · Christopher W. Craighead · Sagar Samtani'}
            <span className="block text-xs text-slate-500 font-normal mt-1">
              {lang === 'fa'
                ? 'دانشگاه ایندیانا (Kelley School of Business) و دانشگاه تنسی (Haslam College of Business)'
                : 'Indiana University (Kelley) & University of Tennessee (Haslam)'}
            </span>
          </p>

          <p className="text-sm sm:text-[15px] leading-relaxed text-slate-700 pt-1">
            {lang === 'fa'
              ? 'توسعه نرم‌افزار مدرن به جای کدنویسی از صفر بر وارد کردن بسته‌های آماده تکیه دارد. هر وابستگی مستقیم خود به بسته‌های دیگری متکی است و یک گراف جهت‌دار چندلایه می‌سازد. این پژوهش بر روی ۴۰٬۰۴۹ بسته نرم‌افزاری بررسی می‌کند که چگونه دو ویژگی ساختاری شبکه—پیچیدگی و پیوند نزدیک—احتمال و شدت تکیه بر وابستگی‌های آسیب‌پذیر را رقم می‌زنند.'
              : 'Modern software builds on layers of imported open-source packages. Because every direct dependency imports its own dependencies, each package sits atop a deep directed network G = (V, E). Analyzing 40,049 packages, this study uncovers how two structural dimensions—Complexity and Tight Coupling—shape vulnerability risk.'}
          </p>
        </div>

        {/* Quantitative Context Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-200">
          {stats.map((s, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + idx * 0.06, duration: 0.35 }}
              className="space-y-1"
            >
              <div className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-slate-900">
                {s.value}
              </div>
              <div className="text-xs text-slate-500 leading-snug">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Right Interactive Network Stage */}
      <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              {lang === 'fa' ? 'شبیه‌ساز سرایت آسیب‌پذیری در گراف وابستگی' : 'Interactive Transitive Vulnerability Cascade'}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1.5">
              <MousePointerClick className="w-3.5 h-3.5 shrink-0 text-blue-600" />
              <span>
                {lang === 'fa'
                  ? 'روی هر گره کلیک کنید تا مسیر سرایت آسیب‌پذیری تا بسته اصلی را ببینید.'
                  : 'Click any upstream package node to trigger a vulnerability cascade to the focal app.'}
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={() => setInfectedSource('')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/80 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{lang === 'fa' ? 'پاک‌سازی' : 'Clear'}</span>
          </button>
        </div>

        {/* SVG Directed Dependency Graph */}
        <div className="relative flex-1 min-h-[270px] bg-slate-50/70 border border-slate-200/80 rounded-lg overflow-hidden flex items-center justify-center" dir="ltr">
          <svg viewBox="0 0 540 360" className="w-full h-full max-h-[340px]">
            <defs>
              <marker id="arrow-neutral" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#94a3b8" />
              </marker>
              <marker id="arrow-danger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
                <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#dc2626" />
              </marker>
            </defs>

            {/* Tier Column Labels */}
            {[
              { x: 68, label: lang === 'fa' ? 'لایه ۳' : 'Tier 3' },
              { x: 200, label: lang === 'fa' ? 'لایه ۲' : 'Tier 2' },
              { x: 335, label: lang === 'fa' ? 'لایه ۱ (مستقیم)' : 'Tier 1 (Direct)' },
              { x: 465, label: lang === 'fa' ? 'بسته اصلی' : 'Focal App' },
            ].map((col, idx) => (
              <g key={idx}>
                <line x1={col.x} y1={34} x2={col.x} y2={335} stroke="#e2e8f0" strokeDasharray="3 4" strokeWidth="1" />
                <text
                  x={col.x}
                  y={22}
                  textAnchor="middle"
                  fill="#64748b"
                  fontSize="11"
                  fontWeight="600"
                  style={{ fontFamily: lang === 'fa' ? 'Vazirmatn, sans-serif' : 'Plus Jakarta Sans, sans-serif' }}
                >
                  {col.label}
                </text>
              </g>
            ))}

            {/* Directed Edges */}
            {EDGES.map((edge) => {
              const src = NODES.find((n) => n.id === edge.from)!;
              const dst = NODES.find((n) => n.id === edge.to)!;
              const key = `${edge.from}->${edge.to}`;
              const isDanger = propagation.edges.has(key);

              // Shorten line so arrowhead sits cleanly at node border
              const dx = dst.x - src.x;
              const dy = dst.y - src.y;
              const len = Math.hypot(dx, dy);
              const rSrc = src.id === 'app' ? 32 : 26;
              const rDst = dst.id === 'app' ? 34 : 28;
              const x1 = src.x + (dx / len) * rSrc;
              const y1 = src.y + (dy / len) * rSrc;
              const x2 = dst.x - (dx / len) * rDst;
              const y2 = dst.y - (dy / len) * rDst;

              return (
                <g key={key}>
                  <line
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={isDanger ? '#dc2626' : '#cbd5e1'}
                    strokeWidth={isDanger ? 2.6 : 1.6}
                    markerEnd={isDanger ? 'url(#arrow-danger)' : 'url(#arrow-neutral)'}
                    className="transition-colors duration-200"
                  />
                  {isDanger && (
                    <motion.circle
                      r="4"
                      fill="#dc2626"
                      initial={{ cx: x1, cy: y1, opacity: 1 }}
                      animate={{ cx: [x1, x2], cy: [y1, y2], opacity: [1, 0.9, 0.2] }}
                      transition={{ duration: 1.15, repeat: Infinity, ease: 'easeInOut' }}
                    />
                  )}
                </g>
              );
            })}

            {/* Graph Nodes */}
            {NODES.map((node) => {
              const isSource = node.id === infectedSource;
              const isAffected = propagation.nodes.has(node.id);
              const isFocal = node.id === 'app';
              const radius = isFocal ? 30 : 24;

              let fill = '#ffffff';
              let stroke = '#94a3b8';
              let textColor = '#0f172a';

              if (isSource) {
                fill = '#dc2626';
                stroke = '#991b1b';
                textColor = '#ffffff';
              } else if (isAffected) {
                fill = '#fef2f2';
                stroke = '#dc2626';
                textColor = '#991b1b';
              } else if (isFocal) {
                fill = '#0f172a';
                stroke = '#0f172a';
                textColor = '#ffffff';
              }

              return (
                <g
                  key={node.id}
                  onClick={() => setInfectedSource(node.id)}
                  className="cursor-pointer group"
                >
                  {isSource && (
                    <motion.circle
                      cx={node.x}
                      cy={node.y}
                      r={radius + 6}
                      fill="none"
                      stroke="#dc2626"
                      strokeWidth="1.5"
                      initial={{ opacity: 0.7, scale: 0.95 }}
                      animate={{ opacity: [0.65, 0.15, 0.65], scale: [1, 1.14, 1] }}
                      transition={{ duration: 1.6, repeat: Infinity }}
                      style={{ transformOrigin: `${node.x}px ${node.y}px` }}
                    />
                  )}
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={radius}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={isSource || isAffected ? 2.4 : 1.6}
                    className="transition-all duration-200"
                  />
                  <text
                    x={node.x}
                    y={node.y + 3.5}
                    textAnchor="middle"
                    fill={textColor}
                    fontSize="9.5"
                    fontWeight="600"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Live Propagation Status Callout (Dual-coded icon + explicit state label) */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 text-xs">
          {selectedNode ? (
            <div className="flex items-center gap-2 text-red-700 font-medium">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>
                {lang === 'fa'
                  ? `منبع آسیب‌پذیری: ${selectedNode.label} (${selectedNode.role.fa}) ← ${formatNumber(compromisedCount, lang)} از ۸ گره در معرض خطر`
                  : `Origin: ${selectedNode.label} (${selectedNode.role.en}) → ${compromisedCount} of 8 packages exposed`}
              </span>
            </div>
          ) : (
            <div className="text-slate-600">
              {lang === 'fa'
                ? 'وضعیت: ایمن — برای آزمایش سرایت، روی یک وابستگی کلیک کنید.'
                : 'State: Nominal — Click any upstream package to simulate CVE propagation.'}
            </div>
          )}
          <div className="text-slate-500 font-mono tabular-nums">
            {lang === 'fa' ? 'جهت یال: وابستگی ← بسته مصرف‌کننده' : 'Edge direction: dependency → dependent'}
          </div>
        </div>
      </div>
    </div>
  );
};
