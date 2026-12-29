import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Eye, Layers, GitMerge } from 'lucide-react';
import { Language } from '../types';

interface Props {
  lang: Language;
}

type Level = 'low' | 'high';

interface MiniNode {
  id: string;
  x: number;
  y: number;
  focal?: boolean;
}

interface MiniEdge {
  a: string;
  b: string;
  cross?: boolean;
}

const LOW_NODES: MiniNode[] = [
  { id: 'A', x: 350, y: 120, focal: true },
  { id: 'B', x: 230, y: 65 },
  { id: 'C', x: 230, y: 175 },
  { id: 'D', x: 105, y: 65 },
  { id: 'E', x: 105, y: 175 },
];

const HIGH_NODES: MiniNode[] = [
  { id: 'A', x: 355, y: 120, focal: true },
  { id: 'B', x: 265, y: 45 },
  { id: 'C', x: 265, y: 120 },
  { id: 'D', x: 265, y: 195 },
  { id: 'E', x: 170, y: 35 },
  { id: 'F', x: 170, y: 92 },
  { id: 'G', x: 170, y: 148 },
  { id: 'H', x: 170, y: 205 },
  { id: 'I', x: 75, y: 55 },
  { id: 'J', x: 75, y: 120 },
  { id: 'K', x: 75, y: 185 },
];

const LOW_LOOSE_EDGES: MiniEdge[] = [
  { a: 'B', b: 'A' },
  { a: 'C', b: 'A' },
  { a: 'D', b: 'B' },
  { a: 'E', b: 'C' },
];

const LOW_TIGHT_EDGES: MiniEdge[] = [
  ...LOW_LOOSE_EDGES,
  { a: 'E', b: 'B', cross: true },
  { a: 'D', b: 'C', cross: true },
  { a: 'D', b: 'E', cross: true },
  { a: 'C', b: 'B', cross: true },
];

const HIGH_LOOSE_EDGES: MiniEdge[] = [
  { a: 'B', b: 'A' },
  { a: 'C', b: 'A' },
  { a: 'D', b: 'A' },
  { a: 'E', b: 'B' },
  { a: 'F', b: 'B' },
  { a: 'G', b: 'C' },
  { a: 'H', b: 'D' },
  { a: 'I', b: 'E' },
  { a: 'J', b: 'G' },
  { a: 'K', b: 'H' },
];

const HIGH_TIGHT_EDGES: MiniEdge[] = [
  ...HIGH_LOOSE_EDGES,
  { a: 'F', b: 'C', cross: true },
  { a: 'G', b: 'B', cross: true },
  { a: 'G', b: 'D', cross: true },
  { a: 'H', b: 'C', cross: true },
  { a: 'I', b: 'F', cross: true },
  { a: 'J', b: 'F', cross: true },
  { a: 'J', b: 'H', cross: true },
  { a: 'K', b: 'G', cross: true },
  { a: 'E', b: 'F', cross: true },
  { a: 'I', b: 'J', cross: true },
];

export const Slide2Theory: React.FC<Props> = ({ lang }) => {
  const [complexity, setComplexity] = useState<Level>('high');
  const [coupling, setCoupling] = useState<Level>('high');

  const nodes = complexity === 'high' ? HIGH_NODES : LOW_NODES;
  const edges =
    complexity === 'high'
      ? coupling === 'high'
        ? HIGH_TIGHT_EDGES
        : HIGH_LOOSE_EDGES
      : coupling === 'high'
        ? LOW_TIGHT_EDGES
        : LOW_LOOSE_EDGES;

  const quadrantNotes = {
    'low-low': {
      title: { en: 'Simple & Modular', fa: 'ساده و ماژولار' },
      nat: { en: 'Lowest structural failure risk; isolated components are easy to audit and patch.', fa: 'کمترین ریسک شکست ساختاری؛ اجزای مستقل به‌راحتی ممیزی و وصله می‌شوند.' },
      empirical: { en: 'Baseline safe regime in both NAT and empirical data.', fa: 'وضعیت امن پایه هم در نظریه NAT و هم در داده‌های تجربی.' },
      tone: 'text-teal-700 bg-teal-50 border-teal-200',
    },
    'high-low': {
      title: { en: 'Complex & Loosely Coupled', fa: 'پیچیده با پیوند سست' },
      nat: { en: 'High vulnerability injection surface (Σ p_d) and high monitoring workload across many independent packages.', fa: 'سطح تزریق آسیب‌پذیری بالا (Σ p_d) و بار کاری زیاد برای پایش ده‌ها بسته مستقل.' },
      empirical: { en: 'H1 Confirmed: More components reliably raise vulnerability odds.', fa: 'تأیید H1: افزایش تعداد اجزا به‌طور معنادار شانس آسیب‌پذیری را بالا می‌برد.' },
      tone: 'text-amber-800 bg-amber-50 border-amber-200',
    },
    'low-high': {
      title: { en: 'Compact & Tightly Coupled', fa: 'فشرده با پیوند نزدیک' },
      nat: { en: 'NAT predicts higher maintenance friction due to ripple effects.', fa: 'NAT پیش‌بینی می‌کند اثر موجی تغییرات هزینه نگهداری را بالا ببرد.' },
      empirical: { en: 'Empirical Surprise: Manageable size + high stakes trigger vigilance & shared oversight (Protective!).', fa: 'شگفتی تجربی: ابعاد قابل مدیریت + پیامد آشکار، هوشیاری و نظارت مشترک را فعال می‌کند (محافظتی!).' },
      tone: 'text-blue-800 bg-blue-50 border-blue-200',
    },
    'high-high': {
      title: { en: 'Complex & Tightly Coupled (NAT Danger Zone)', fa: 'پیچیده و دارای پیوند نزدیک (منطقه خطر NAT)' },
      nat: { en: 'Perrow’s classic "Normal Accident" zone: cascading interactions overwhelm cognitive capacity.', fa: 'منطقه کلاسیک «حوادث عادی» پرو: تعاملات آبشاری ظرفیت شناختی تیم را در هم می‌شکند.' },
      empirical: { en: 'Above ~200 dependencies, tight coupling reverses sign and amplifies vulnerability risk.', fa: 'بالاتر از حدود ۲۰۰ وابستگی، اثر پیوند نزدیک معکوس شده و ریسک را تشدید می‌کند.' },
      tone: 'text-red-800 bg-red-50 border-red-200',
    },
  }[`${complexity}-${coupling}` as 'low-low' | 'high-low' | 'low-high' | 'high-high'];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch h-full">
      {/* Left Theory Column */}
      <div className="lg:col-span-6 flex flex-col justify-between gap-5">
        <div className="space-y-3">
          <div className="text-xs font-medium text-slate-500">
            {lang === 'fa' ? '۰۲ · چارچوب نظری · نظریه حوادث عادی (Perrow 1984)' : '02 · Theoretical Lens · Normal Accident Theory (Perrow, 1984)'}
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
            {lang === 'fa'
              ? 'چرا ساختار شبکه تعیین‌کننده شکست‌های امنیتی است؟'
              : 'Why Network Topology Drives Security Failures'}
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            {lang === 'fa'
              ? 'پژوهشگران نظریه حوادث عادی (NAT) و شبکه‌های تأمین فیزیکی را به دارایی‌های دیجیتال پیوند می‌دهند. برخلاف زنجیره تأمین فیزیکی که تنها لایه‌های ۱ و ۲ قابل مشاهده است، کد منبع اجازه ترسیم کامل کل گراف وابستگی را می‌دهد.'
              : 'Yoo et al. bridge Normal Accident Theory and physical supply-network research to digital software supply chains. Unlike physical supply chains—rarely mapped past tier 2—open-source code exposes the entire multi-tier dependency graph.'}
          </p>
        </div>

        {/* Hypotheses Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-blue-700">
              <span className="flex items-center gap-1.5">
                <Layers className="w-4 h-4" />
                {lang === 'fa' ? 'فرضیه ۱: پیچیدگی' : 'Hypothesis 1: Complexity'}
              </span>
              <span className="font-mono">H1 (+)</span>
            </div>
            <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
              {lang === 'fa'
                ? 'پیچیدگی بالاتر (تعداد بیشتر وابستگی‌ها) نقاط تزریق آسیب‌پذیری (Σ p_d) و بار پایش را بالا می‌برد ← احتمال آسیب‌پذیری بیشتر.'
                : 'More distinct dependencies expand the vulnerability injection surface (Σ p_d) and increase code-monitoring costs → higher vulnerability risk.'}
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-red-700">
              <span className="flex items-center gap-1.5">
                <GitMerge className="w-4 h-4" />
                {lang === 'fa' ? 'فرضیه ۲: پیوند نزدیک' : 'Hypothesis 2: Tight Coupling'}
              </span>
              <span className="font-mono">H2 (+)</span>
            </div>
            <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
              {lang === 'fa'
                ? 'درهم‌تنیدگی بالای وابستگی‌ها پیش‌بینی اثر موجی تغییرات را پرهزینه و دشوار می‌کند ← پیش‌بینی NAT: احتمال آسیب‌پذیری بیشتر.'
                : 'High interdependence creates hard-to-trace ripple effects and cognitive load during patching → NAT predicts higher vulnerability risk.'}
            </p>
          </div>
        </div>

        {/* Central Theoretical Tension */}
        <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
            <Eye className="w-4 h-4 text-teal-400" />
            <span>{lang === 'fa' ? 'تنش رفتاری کلیدی در مقاله' : 'The Core Behavioral Tension'}</span>
          </div>
          <p className="text-xs sm:text-[13px] text-slate-200 leading-relaxed">
            {lang === 'fa'
              ? 'آیا پیچیدگی و پیوند نزدیک ظرفیت تیم را فرسوده کرده و به بی‌عملی منجر می‌شوند (منطق NAT)، یا با آشکارسازی پیامدهای سنگین شکست، هوشیاری امنیتی و نظارت پیشگیرانه را برمی‌انگیزند؟'
              : 'Do complexity and tight coupling overwhelm developer resources and induce inaction (NAT), or do they signal high failure stakes and catalyze proactive security vigilance?'}
          </p>
        </div>
      </div>

      {/* Right Interactive 2x2 Topology Sandbox */}
      <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4">
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-base font-semibold text-slate-900">
              {lang === 'fa' ? 'شبیه‌ساز ماتریس ۲×۲ توپولوژی شبکه' : 'Interactive 2×2 Network Topology Sandbox'}
            </h3>
            <span className="text-xs font-mono tabular-nums text-slate-500">
              |V| = {nodes.length} · |E| = {edges.length}
            </span>
          </div>

          {/* Interactive Controls */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <div className="text-xs font-medium text-slate-600">
                {lang === 'fa' ? 'پیچیدگی (تعداد گره)' : 'Complexity (Nodes)'}
              </div>
              <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg">
                {(['low', 'high'] as Level[]).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setComplexity(lvl)}
                    className={`py-1.5 px-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      complexity === lvl
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {lvl === 'low'
                      ? lang === 'fa'
                        ? 'کم (۵ گره)'
                        : 'Low (5)'
                      : lang === 'fa'
                        ? 'زیاد (۱۱ گره)'
                        : 'High (11)'}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="text-xs font-medium text-slate-600">
                {lang === 'fa' ? 'پیوند (درهم‌تنیدگی یال)' : 'Coupling (Cross-Edges)'}
              </div>
              <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg">
                {(['low', 'high'] as Level[]).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setCoupling(lvl)}
                    className={`py-1.5 px-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      coupling === lvl
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {lvl === 'low'
                      ? lang === 'fa'
                        ? 'سست (ماژولار)'
                        : 'Loose'
                      : lang === 'fa'
                        ? 'نزدیک (متراکم)'
                        : 'Tight'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Live Morphing Network Graph */}
        <div className="flex-1 min-h-[200px] bg-slate-50/70 border border-slate-200/80 rounded-lg flex items-center justify-center p-2" dir="ltr">
          <svg viewBox="0 0 420 240" className="w-full h-full max-h-[235px]">
            {edges.map((edge, idx) => {
              const src = nodes.find((n) => n.id === edge.a);
              const dst = nodes.find((n) => n.id === edge.b);
              if (!src || !dst) return null;
              return (
                <motion.line
                  key={`${complexity}-${coupling}-${idx}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.25 }}
                  x1={src.x}
                  y1={src.y}
                  x2={dst.x}
                  y2={dst.y}
                  stroke={edge.cross ? '#dc2626' : '#94a3b8'}
                  strokeWidth={edge.cross ? 1.8 : 1.5}
                  strokeDasharray={edge.cross ? '4 2' : undefined}
                />
              );
            })}
            {nodes.map((node) => (
              <motion.g
                key={`${complexity}-${node.id}`}
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.25 }}
              >
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={node.focal ? 19 : 14}
                  fill={node.focal ? '#0f172a' : '#ffffff'}
                  stroke={node.focal ? '#0f172a' : '#1d4ed8'}
                  strokeWidth="2"
                />
                <text
                  x={node.x}
                  y={node.y + 4}
                  textAnchor="middle"
                  fill={node.focal ? '#ffffff' : '#0f172a'}
                  fontSize="10"
                  fontWeight="600"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {node.id}
                </text>
              </motion.g>
            ))}
          </svg>
        </div>

        {/* Dynamic Quadrant Interpretation */}
        <div className={`border rounded-lg p-3.5 space-y-1.5 ${quadrantNotes.tone}`}>
          <div className="flex items-center gap-2 text-xs font-bold">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{quadrantNotes.title[lang]}</span>
          </div>
          <p className="text-xs leading-relaxed opacity-90">
            <strong>{lang === 'fa' ? 'نظریه NAT: ' : 'NAT Prediction: '}</strong>
            {quadrantNotes.nat[lang]}
          </p>
          <p className="text-xs leading-relaxed opacity-90">
            <strong>{lang === 'fa' ? 'واقعیت تجربی: ' : 'Empirical Reality: '}</strong>
            {quadrantNotes.empirical[lang]}
          </p>
        </div>
      </div>
    </div>
  );
};
