import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Language } from './types';
import { SLIDES_META, UI_STRINGS, formatNumber } from './data/uiStrings';
import { Slide1Intro } from './slides/Slide1Intro';
import { Slide2Theory } from './slides/Slide2Theory';
import { Slide3Formalization } from './slides/Slide3Formalization';
import { Slide4Methodology } from './slides/Slide4Methodology';
import { Slide5MainResults } from './slides/Slide5MainResults';
import { Slide6TippingPoint } from './slides/Slide6TippingPoint';
import { Slide7Mechanisms } from './slides/Slide7Mechanisms';
import { Slide8DepthVsWidth } from './slides/Slide8DepthVsWidth';
import { Slide9Implications } from './slides/Slide9Implications';
import { BottomControlBar } from './components/BottomControlBar';
import { TranscriptModal } from './components/TranscriptModal';
import { downloadSourceAndDockerZip } from './utils/exportZip';

const TOTAL_SLIDES = SLIDES_META.length;

export default function App() {
  const [lang, setLang] = useState<Language>('fa');
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [direction, setDirection] = useState<number>(1);
  const [transcriptOpen, setTranscriptOpen] = useState<boolean>(false);
  const [isZipping, setIsZipping] = useState<boolean>(false);
  const [zipSuccess, setZipSuccess] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const isRtl = lang === 'fa';
  const ui = UI_STRINGS[lang];

  // Sync HTML dir and lang attributes globally for full RTL/LTR switching
  useEffect(() => {
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang, isRtl]);

  const goToSlide = useCallback(
    (nextIndex: number) => {
      const clamped = Math.max(0, Math.min(TOTAL_SLIDES - 1, nextIndex));
      if (clamped === currentSlide) return;
      setDirection(clamped > currentSlide ? 1 : -1);
      setCurrentSlide(clamped);
    },
    [currentSlide]
  );

  const handleNext = useCallback(() => {
    goToSlide(currentSlide + 1);
  }, [currentSlide, goToSlide]);

  const handlePrev = useCallback(() => {
    goToSlide(currentSlide - 1);
  }, [currentSlide, goToSlide]);

  const toggleLanguage = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'fa' : 'en'));
  }, []);

  // Keyboard shortcuts for classroom presentation flow
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.key === 'Escape' && transcriptOpen) {
        setTranscriptOpen(false);
        return;
      }
      if (transcriptOpen) return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (isRtl) handlePrev();
        else handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (isRtl) handleNext();
        else handlePrev();
      } else if (e.key === ' ' || e.key === 'PageDown') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'PageUp') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 't' || e.key === 'T') {
        setTranscriptOpen(true);
      } else if (e.key === 'l' || e.key === 'L') {
        toggleLanguage();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev, isRtl, transcriptOpen, toggleLanguage]);

  // Fullscreen state listener
  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial in restricted iframes
    }
  };

  const handleDownloadZip = async () => {
    setIsZipping(true);
    setZipSuccess(false);
    try {
      await downloadSourceAndDockerZip();
      setZipSuccess(true);
      setTimeout(() => setZipSuccess(false), 3000);
    } catch (err) {
      console.error('Zip packaging failed:', err);
    } finally {
      setIsZipping(false);
    }
  };

  const renderSlide = () => {
    switch (currentSlide) {
      case 0:
        return <Slide1Intro lang={lang} />;
      case 1:
        return <Slide2Theory lang={lang} />;
      case 2:
        return <Slide3Formalization lang={lang} />;
      case 3:
        return <Slide4Methodology lang={lang} />;
      case 4:
        return <Slide5MainResults lang={lang} />;
      case 5:
        return <Slide6TippingPoint lang={lang} />;
      case 6:
        return <Slide7Mechanisms lang={lang} />;
      case 7:
        return <Slide8DepthVsWidth lang={lang} />;
      case 8:
        return <Slide9Implications lang={lang} />;
      default:
        return <Slide1Intro lang={lang} />;
    }
  };

  const slideOffset = (isRtl ? -1 : 1) * direction * 28;

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="min-h-screen h-screen flex flex-col bg-slate-50 text-slate-900 overflow-hidden"
    >
      {/* Subtle Academic Running Header */}
      <header className="px-4 sm:px-8 py-3 bg-white/90 border-b border-slate-200 flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <span className="text-sm font-bold tracking-tight text-slate-900 whitespace-nowrap truncate">
            {ui.paperShortCite}
          </span>
        </div>

        {/* Clean Minimal Section Stepper (Clickable Slide Indicators) */}
        <nav
          aria-label={ui.allSlides}
          className="hidden md:flex items-center gap-1.5"
        >
          {SLIDES_META.map((s, idx) => {
            const active = idx === currentSlide;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => goToSlide(idx)}
                title={`${formatNumber(s.id, lang)}. ${s.shortTitle[lang]}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  active
                    ? 'w-7 bg-slate-900'
                    : idx < currentSlide
                      ? 'w-2.5 bg-slate-400 hover:bg-slate-600'
                      : 'w-2.5 bg-slate-200 hover:bg-slate-400'
                }`}
                aria-label={`${ui.jumpToSlide} ${s.id}`}
              />
            );
          })}
        </nav>

        <div className="text-xs text-slate-500 whitespace-nowrap shrink-0">
          <span>{SLIDES_META[currentSlide].section[lang]}</span>
          <span className="mx-1.5" aria-hidden="true">·</span>
          <span className="font-mono tabular-nums text-slate-700">
            {formatNumber(currentSlide + 1, lang)}/{formatNumber(TOTAL_SLIDES, lang)}
          </span>
        </div>
      </header>

      {/* Main Animated Slide Stage */}
      <main className="flex-1 overflow-y-auto px-4 sm:px-8 py-5 sm:py-7">
        <div className="max-w-[1340px] mx-auto h-full flex flex-col justify-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.section
              key={`${currentSlide}-${lang}`}
              initial={{ opacity: 0, x: slideOffset }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -slideOffset }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="w-full"
            >
              {renderSlide()}
            </motion.section>
          </AnimatePresence>
        </div>
      </main>

      {/* Bottom Classroom Control Bar (includes Language Toggle, Transcript & PDF, Source + Docker .zip) */}
      <BottomControlBar
        lang={lang}
        onToggleLanguage={toggleLanguage}
        currentSlide={currentSlide}
        totalSlides={TOTAL_SLIDES}
        onPrev={handlePrev}
        onNext={handleNext}
        onSelectSlide={goToSlide}
        onOpenTranscript={() => setTranscriptOpen(true)}
        onDownloadZip={handleDownloadZip}
        isZipping={isZipping}
        zipSuccess={zipSuccess}
        isFullscreen={isFullscreen}
        onToggleFullscreen={toggleFullscreen}
      />

      {/* Spoken Presentation Transcript & PDF Export Modal */}
      <TranscriptModal
        isOpen={transcriptOpen}
        onClose={() => setTranscriptOpen(false)}
        lang={lang}
        currentSlide={currentSlide}
        onSelectSlide={goToSlide}
      />
    </div>
  );
}
