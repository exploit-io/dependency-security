import { Language, SlideMeta } from '../types';

export const SLIDES_META: SlideMeta[] = [
  {
    id: 1,
    shortTitle: {
      en: 'Hidden Software Networks',
      fa: 'شبکه‌های پنهان نرم‌افزار',
    },
    section: {
      en: 'Introduction',
      fa: 'مقدمه',
    },
    durationMin: 2,
  },
  {
    id: 2,
    shortTitle: {
      en: 'Normal Accident Theory',
      fa: 'نظریه حوادث عادی',
    },
    section: {
      en: 'Theoretical Lens',
      fa: 'چارچوب نظری',
    },
    durationMin: 2,
  },
  {
    id: 3,
    shortTitle: {
      en: 'Graph Formalization',
      fa: 'صورت‌بندی گرافی',
    },
    section: {
      en: 'Network Metrics',
      fa: 'سنجه‌های شبکه',
    },
    durationMin: 2.5,
  },
  {
    id: 4,
    shortTitle: {
      en: 'Data & Identification',
      fa: 'داده و شناسایی علّی',
    },
    section: {
      en: 'Empirical Design',
      fa: 'طراحی تجربی',
    },
    durationMin: 2,
  },
  {
    id: 5,
    shortTitle: {
      en: 'The Tight-Coupling Surprise',
      fa: 'شگفتی پیوند نزدیک',
    },
    section: {
      en: 'Main Findings',
      fa: 'یافته‌های اصلی',
    },
    durationMin: 2.5,
  },
  {
    id: 6,
    shortTitle: {
      en: 'The 200-Node Tipping Point',
      fa: 'نقطه عطف ۲۰۰ وابستگی',
    },
    section: {
      en: 'Boundary Conditions',
      fa: 'شرایط مرزی',
    },
    durationMin: 2,
  },
  {
    id: 7,
    shortTitle: {
      en: 'Capacity & Ecosystem Oversight',
      fa: 'ظرفیت تیم و نظارت اکوسیستم',
    },
    section: {
      en: 'Mechanisms',
      fa: 'سازوکارها',
    },
    durationMin: 2,
  },
  {
    id: 8,
    shortTitle: {
      en: 'Depth vs. Width Complexity',
      fa: 'عمق در برابر عرض شبکه',
    },
    section: {
      en: 'Structural Anatomy',
      fa: 'کالبدشکافی ساختاری',
    },
    durationMin: 2,
  },
  {
    id: 9,
    shortTitle: {
      en: 'SBOMs, SOC Triage & Limits',
      fa: 'حاکمیت، پایش و محدودیت‌ها',
    },
    section: {
      en: 'Implications',
      fa: 'پیامدهای کاربردی',
    },
    durationMin: 2,
  },
];

export const UI_STRINGS: Record<
  Language,
  {
    prevSlide: string;
    nextSlide: string;
    slideOf: string;
    allSlides: string;
    transcript: string;
    downloadZip: string;
    preparingZip: string;
    fullscreen: string;
    exitFullscreen: string;
    toggleLangLabel: string;
    transcriptModalTitle: string;
    transcriptSubtitle: string;
    modeEnglish: string;
    modePersian: string;
    modeBilingual: string;
    downloadPdf: string;
    generatingPdf: string;
    currentSlideOnly: string;
    allSlidesTranscript: string;
    liveDemoCue: string;
    transitionCue: string;
    keyPoints: string;
    close: string;
    minutesShort: string;
    totalDuration: string;
    paperShortCite: string;
    keyboardHint: string;
    jumpToSlide: string;
  }
> = {
  en: {
    prevSlide: 'Previous',
    nextSlide: 'Next',
    slideOf: 'of',
    allSlides: 'Slides',
    transcript: 'Transcript & PDF',
    downloadZip: 'Source + Docker (.zip)',
    preparingZip: 'Packaging .zip...',
    fullscreen: 'Fullscreen',
    exitFullscreen: 'Exit Fullscreen',
    toggleLangLabel: 'فارسی',
    transcriptModalTitle: 'Spoken Presentation Transcript',
    transcriptSubtitle:
      'Classroom delivery script with live interactive demo cues and slide transitions · Yoo, Craighead & Samtani (JMIS 2025)',
    modeEnglish: 'English',
    modePersian: 'Persian (فارسی)',
    modeBilingual: 'Bilingual',
    downloadPdf: 'Download PDF',
    generatingPdf: 'Generating PDF...',
    currentSlideOnly: 'Current Slide',
    allSlidesTranscript: 'Full Deck (9 Slides)',
    liveDemoCue: 'Live Demo Cue',
    transitionCue: 'Transition to Next Slide',
    keyPoints: 'Key Points to Emphasize',
    close: 'Close',
    minutesShort: 'min',
    totalDuration: '~19 min total',
    paperShortCite: 'Yoo, Craighead & Samtani · JMIS 2025',
    keyboardHint: 'Arrow keys to navigate · T for transcript · L for language',
    jumpToSlide: 'Jump to slide',
  },
  fa: {
    prevSlide: 'قبلی',
    nextSlide: 'بعدی',
    slideOf: 'از',
    allSlides: 'اسلایدها',
    transcript: 'متن ارائه و PDF',
    downloadZip: 'سورس + داکر (.zip)',
    preparingZip: 'در حال ساخت zip...',
    fullscreen: 'تمام‌صفحه',
    exitFullscreen: 'خروج از تمام‌صفحه',
    toggleLangLabel: 'English',
    transcriptModalTitle: 'متن گفتاری ارائه کلاسی',
    transcriptSubtitle:
      'راهنمای گام‌به‌گام ارائه همراه با نکات اجرای نمایش زنده و جملات گذار بین اسلایدها · یو، کریگ‌هد و سمتانی (JMIS 2025)',
    modeEnglish: 'انگلیسی',
    modePersian: 'فارسی',
    modeBilingual: 'دوزبانه',
    downloadPdf: 'دانلود فایل PDF',
    generatingPdf: 'در حال تولید PDF...',
    currentSlideOnly: 'اسلاید فعلی',
    allSlidesTranscript: 'کل ارائه (۹ اسلاید)',
    liveDemoCue: 'راهنمای نمایش تعاملی زنده',
    transitionCue: 'گذار به اسلاید بعدی',
    keyPoints: 'نکات کلیدی برای تأکید در کلاس',
    close: 'بستن',
    minutesShort: 'دقیقه',
    totalDuration: 'مجموعاً حدود ۱۹ دقیقه',
    paperShortCite: 'یو، کریگ‌هد و سمتانی · JMIS 2025',
    keyboardHint: 'کلیدهای جهت‌نما برای پیمایش · T برای متن ارائه · L برای زبان',
    jumpToSlide: 'رفتن به اسلاید',
  },
};

export function formatNumber(value: number | string, lang: Language): string {
  const str = String(value);
  if (lang === 'en') return str;
  const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return str.replace(/\d/g, (d) => persianDigits[Number(d)]);
}
