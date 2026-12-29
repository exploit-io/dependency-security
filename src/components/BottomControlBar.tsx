import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  FileText,
  FolderArchive,
  Languages,
  Maximize2,
  Minimize2,
  LayoutGrid,
  Loader2,
  Check,
} from 'lucide-react';
import { Language } from '../types';
import { SLIDES_META, UI_STRINGS, formatNumber } from '../data/uiStrings';

interface Props {
  lang: Language;
  onToggleLanguage: () => void;
  currentSlide: number;
  totalSlides: number;
  onPrev: () => void;
  onNext: () => void;
  onSelectSlide: (index: number) => void;
  onOpenTranscript: () => void;
  onDownloadZip: () => Promise<void>;
  isZipping: boolean;
  zipSuccess: boolean;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export const BottomControlBar: React.FC<Props> = ({
  lang,
  onToggleLanguage,
  currentSlide,
  totalSlides,
  onPrev,
  onNext,
  onSelectSlide,
  onOpenTranscript,
  onDownloadZip,
  isZipping,
  zipSuccess,
  isFullscreen,
  onToggleFullscreen,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const ui = UI_STRINGS[lang];
  const isRtl = lang === 'fa';

  const PrevIcon = isRtl ? ChevronRight : ChevronLeft;
  const NextIcon = isRtl ? ChevronLeft : ChevronRight;

  return (
    <footer className="relative z-30 bg-white border-t border-slate-200 px-4 sm:px-6 py-2.5">
      {/* Slide Progress Hairline */}
      <div className="absolute top-0 inset-x-0 h-[2px] bg-slate-100">
        <div
          className="h-full bg-slate-900 transition-all duration-300"
          style={{ width: `${((currentSlide + 1) / totalSlides) * 100}%` }}
        />
      </div>

      {/* Slide Overview Popover */}
      {menuOpen && (
        <>
          <div
            className="fixed inset-0 z-20"
            onClick={() => setMenuOpen(false)}
          />
          <div className="absolute bottom-full mb-2 start-4 sm:start-6 z-30 w-80 max-w-[calc(100vw-2rem)] bg-white border border-slate-200 rounded-xl shadow-xl p-2 space-y-0.5">
            <div className="px-2.5 py-1.5 text-[11px] font-semibold text-slate-500 border-b border-slate-100 flex justify-between">
              <span>{ui.allSlides}</span>
              <span>{ui.totalDuration}</span>
            </div>
            {SLIDES_META.map((s, idx) => {
              const active = idx === currentSlide;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    onSelectSlide(idx);
                    setMenuOpen(false);
                  }}
                  className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-xs text-start transition-colors cursor-pointer ${
                    active
                      ? 'bg-slate-900 text-white font-semibold'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="truncate">
                    <span className="font-mono opacity-75 me-2">{formatNumber(s.id, lang)}.</span>
                    {s.shortTitle[lang]}
                  </span>
                  <span className={`text-[10.5px] shrink-0 ${active ? 'text-slate-300' : 'text-slate-400'}`}>
                    {s.section[lang]}
                  </span>
                </button>
              );
            })}
          </div>
        </>
      )}

      <div className="max-w-[1380px] mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* Left Zone: Navigation Controls + Slide Picker */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onPrev}
            disabled={currentSlide === 0}
            className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 disabled:pointer-events-none rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
            aria-label={ui.prevSlide}
          >
            <PrevIcon className="w-4 h-4" />
            <span className="hidden sm:inline">{ui.prevSlide}</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-800 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums"
          >
            <LayoutGrid className="w-3.5 h-3.5 text-slate-500" />
            <span className="font-mono font-semibold">
              {formatNumber(currentSlide + 1, lang)} / {formatNumber(totalSlides, lang)}
            </span>
            <span className="hidden md:inline text-slate-500 max-w-[180px] truncate">
              · {SLIDES_META[currentSlide].shortTitle[lang]}
            </span>
          </button>

          <button
            type="button"
            onClick={onNext}
            disabled={currentSlide === totalSlides - 1}
            className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 disabled:opacity-40 disabled:pointer-events-none rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
            aria-label={ui.nextSlide}
          >
            <span className="hidden sm:inline">{ui.nextSlide}</span>
            <NextIcon className="w-4 h-4" />
          </button>
        </div>

        {/* Right Zone: Language Toggle + Transcript PDF + Source/Docker Zip + Fullscreen */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Language Toggle (EN | فارسی) placed explicitly in bottom control bar */}
          <button
            type="button"
            onClick={onToggleLanguage}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-blue-800 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
            title={lang === 'en' ? 'Switch to Persian (RTL)' : 'تغییر زبان به انگلیسی (LTR)'}
          >
            <Languages className="w-4 h-4 shrink-0" />
            <span>{lang === 'en' ? 'EN · فارسی' : 'فارسی · EN'}</span>
          </button>

          {/* Transcript & PDF Button */}
          <button
            type="button"
            onClick={onOpenTranscript}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-800 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <FileText className="w-4 h-4 text-slate-600 shrink-0" />
            <span>{ui.transcript}</span>
          </button>

          {/* Complete Source + Docker .zip Download Button */}
          <button
            type="button"
            disabled={isZipping}
            onClick={onDownloadZip}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-800 bg-white hover:bg-slate-100 border border-slate-200 disabled:opacity-60 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {isZipping ? (
              <Loader2 className="w-4 h-4 animate-spin text-slate-600 shrink-0" />
            ) : zipSuccess ? (
              <Check className="w-4 h-4 text-teal-600 shrink-0" />
            ) : (
              <FolderArchive className="w-4 h-4 text-slate-600 shrink-0" />
            )}
            <span>{isZipping ? ui.preparingZip : ui.downloadZip}</span>
          </button>

          {/* Fullscreen Toggle */}
          <button
            type="button"
            onClick={onToggleFullscreen}
            className="hidden sm:inline-flex items-center justify-center p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors cursor-pointer shrink-0"
            aria-label={isFullscreen ? ui.exitFullscreen : ui.fullscreen}
            title={isFullscreen ? ui.exitFullscreen : ui.fullscreen}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </footer>
  );
};
