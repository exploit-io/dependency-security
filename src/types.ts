export type Language = 'en' | 'fa';

export type TranscriptMode = 'en' | 'fa' | 'bilingual';

export interface BilingualText {
  en: string;
  fa: string;
}

export interface SlideMeta {
  id: number;
  shortTitle: BilingualText;
  section: BilingualText;
  durationMin: number;
}

export interface TranscriptSegment {
  slideId: number;
  title: BilingualText;
  durationMin: number;
  opening: BilingualText;
  demoCue: BilingualText;
  coreTalkingPoints: {
    en: string[];
    fa: string[];
  };
  transition: BilingualText;
}
