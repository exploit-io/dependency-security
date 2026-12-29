import React, { useState } from 'react';
import { X, Download, PlayCircle, ArrowRight, Loader2, CheckCircle2 } from 'lucide-react';
import { Language, TranscriptMode } from '../types';
import { TRANSCRIPT_DATA } from '../data/transcriptData';
import { UI_STRINGS, formatNumber } from '../data/uiStrings';
import { downloadTranscriptPdf } from '../utils/exportPdf';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  currentSlide: number;
  onSelectSlide: (slideIndex: number) => void;
}

export const TranscriptModal: React.FC<Props> = ({
  isOpen,
  onClose,
  lang,
  currentSlide,
  onSelectSlide,
}) => {
  const [mode, setMode] = useState<TranscriptMode>(lang === 'fa' ? 'fa' : 'en');
  const [scope, setScope] = useState<'current' | 'all'>('all');
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState<string>('');
  const [exportDone, setExportDone] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);

  if (!isOpen) return null;

  const ui = UI_STRINGS[lang];
  const segments =
    scope === 'current'
      ? TRANSCRIPT_DATA.filter((s) => s.slideId === currentSlide + 1)
      : TRANSCRIPT_DATA;

  const handleDownloadPdf = async () => {
    setIsExporting(true);
    setExportError(null);
    setExportDone(false);
    try {
      await downloadTranscriptPdf(mode, (cur, total) => {
        setExportProgress(`${cur}/${total}`);
      });
      setExportDone(true);
      setTimeout(() => setExportDone(false), 3000);
    } catch (err) {
      setExportError(
        lang === 'fa'
          ? 'تولید PDF با خطا مواجه شد. لطفاً دوباره تلاش کنید.'
          : 'Could not generate PDF. Please try again.'
      );
      console.error(err);
    } finally {
      setIsExporting(false);
      setExportProgress('');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={ui.transcriptModalTitle}
      onClick={onClose}
    >
      <div
        className="bg-white border border-slate-200 rounded-2xl shadow-2xl w-full max-w-5xl max-h-[88vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-start justify-between gap-4 bg-slate-50/70">
          <div className="space-y-0.5">
            <h2 className="text-lg font-bold text-slate-900">{ui.transcriptModalTitle}</h2>
            <p className="text-xs text-slate-500">
              {ui.transcriptSubtitle} · <span className="font-medium text-slate-700">{ui.totalDuration}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 transition-colors cursor-pointer"
            aria-label={ui.close}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Toolbar: Scope + Format Mode + PDF Download */}
        <div className="px-5 py-3 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-white">
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Scope Segmented Control */}
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              <button
                type="button"
                onClick={() => setScope('current')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  scope === 'current' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {ui.currentSlideOnly} ({formatNumber(currentSlide + 1, lang)})
              </button>
              <button
                type="button"
                onClick={() => setScope('all')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  scope === 'all' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {ui.allSlidesTranscript}
              </button>
            </div>

            {/* Language Format Segmented Control */}
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              {(
                [
                  { id: 'en', label: ui.modeEnglish },
                  { id: 'fa', label: ui.modePersian },
                  { id: 'bilingual', label: ui.modeBilingual },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    mode === m.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            disabled={isExporting}
            onClick={handleDownloadPdf}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 disabled:opacity-60 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {isExporting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>
                  {ui.generatingPdf} {exportProgress}
                </span>
              </>
            ) : exportDone ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-teal-400" />
                <span>{lang === 'fa' ? 'فایل PDF دانلود شد' : 'PDF Downloaded'}</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>
                  {ui.downloadPdf} ({mode === 'en' ? 'EN' : mode === 'fa' ? 'FA' : 'EN+FA'})
                </span>
              </>
            )}
          </button>
        </div>

        {exportError && (
          <div className="px-5 py-2 bg-red-50 border-b border-red-200 text-xs text-red-700">
            {exportError}
          </div>
        )}

        {/* Scrollable Transcript Content */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6 bg-slate-50/50">
          {segments.map((seg) => {
            const isCurrent = seg.slideId === currentSlide + 1;
            return (
              <article
                key={seg.slideId}
                className={`bg-white border rounded-xl p-5 space-y-4 ${
                  isCurrent ? 'border-blue-300 ring-1 ring-blue-100' : 'border-slate-200'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono font-semibold text-slate-900">
                      {lang === 'fa' ? `اسلاید ${formatNumber(seg.slideId, lang)}` : `Slide ${seg.slideId}`}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      ~{formatNumber(seg.durationMin, lang)} {ui.minutesShort}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectSlide(seg.slideId - 1);
                      onClose();
                    }}
                    className="text-xs font-medium text-blue-700 hover:text-blue-900 underline-offset-2 hover:underline cursor-pointer"
                  >
                    {ui.jumpToSlide} {formatNumber(seg.slideId, lang)}
                  </button>
                </div>

                {mode === 'bilingual' ? (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <TranscriptColumn seg={seg} colLang="en" />
                    <div className="lg:border-s lg:border-slate-200 lg:ps-6">
                      <TranscriptColumn seg={seg} colLang="fa" />
                    </div>
                  </div>
                ) : (
                  <TranscriptColumn seg={seg} colLang={mode} />
                )}
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const TranscriptColumn: React.FC<{
  seg: (typeof TRANSCRIPT_DATA)[number];
  colLang: 'en' | 'fa';
}> = ({ seg, colLang }) => {
  const isFa = colLang === 'fa';
  const ui = UI_STRINGS[colLang];

  return (
    <div dir={isFa ? 'rtl' : 'ltr'} className="space-y-3.5 text-start">
      <h3 className="text-base font-bold text-slate-900">{seg.title[colLang]}</h3>

      <p className="text-sm leading-relaxed text-slate-700">{seg.opening[colLang]}</p>

      <div className="bg-teal-50/80 border border-teal-200 rounded-lg p-3.5 space-y-1">
        <div className="flex items-center gap-1.5 text-xs font-bold text-teal-800">
          <PlayCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{ui.liveDemoCue}</span>
        </div>
        <p className="text-xs sm:text-[13px] leading-relaxed text-teal-950">{seg.demoCue[colLang]}</p>
      </div>

      <div className="space-y-1.5">
        <div className="text-xs font-semibold text-slate-600">{ui.keyPoints}</div>
        <ul className="space-y-1 text-xs sm:text-[13px] text-slate-700 list-disc ps-5">
          {seg.coreTalkingPoints[colLang].map((pt, idx) => (
            <li key={idx} className="leading-relaxed">
              {pt}
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-1">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-600">
          <ArrowRight className={`w-3.5 h-3.5 shrink-0 ${isFa ? 'rotate-180' : ''}`} />
          <span>{ui.transitionCue}</span>
        </div>
        <p className="text-xs sm:text-[13px] leading-relaxed text-slate-700 italic">
          {isFa ? `«${seg.transition.fa}»` : `"${seg.transition.en}"`}
        </p>
      </div>
    </div>
  );
};
