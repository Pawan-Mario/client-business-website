export const locales = ['en', 'hi', 'fr', 'ar', 'ja', 'de'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export const localeMeta = {
  en: { language: 'English', native: 'English', region: 'United Kingdom', symbol: '🇬🇧', dir: 'ltr' },
  hi: { language: 'Hindi', native: 'हिन्दी', region: 'India', symbol: '🇮🇳', dir: 'ltr' },
  fr: { language: 'French', native: 'Français', region: 'Afrique francophone', symbol: '🌍', dir: 'ltr' },
  ar: { language: 'Arabic', native: 'العربية', region: 'الشرق الأوسط', symbol: '◉', dir: 'rtl' },
  ja: { language: 'Japanese', native: '日本語', region: '日本', symbol: '🇯🇵', dir: 'ltr' },
  de: { language: 'German', native: 'Deutsch', region: 'Deutschsprachiges Europa', symbol: '🇪🇺', dir: 'ltr' }
} as const;

export const regions = [
  { locale: 'hi', region: 'India', native: 'हिन्दी', symbol: '🇮🇳' },
  { locale: 'en', region: 'United Kingdom', native: 'English', symbol: '🇬🇧' },
  { locale: 'en', region: 'United States', native: 'English', symbol: '🇺🇸' },
  { locale: 'fr', region: 'French-speaking Africa', native: 'Français', symbol: '🌍' },
  { locale: 'ar', region: 'Middle East', native: 'العربية', symbol: '◉' },
  { locale: 'ja', region: 'Japan', native: '日本語', symbol: '🇯🇵' },
  { locale: 'de', region: 'German-speaking Europe', native: 'Deutsch', symbol: '🇪🇺' }
] as const;
