import en from './en.json';
import hi from './hi.json';
import fr from './fr.json';
import ar from './ar.json';
import ja from './ja.json';
import de from './de.json';
import { defaultLocale, locales, type Locale } from './config';

export const dictionaries = { en, hi, fr, ar, ja, de } as const;
export type Dictionary = typeof en;

export function isLocale(value: string | undefined): value is Locale {
  return Boolean(value && locales.includes(value as Locale));
}
export function getDictionary(locale: Locale = defaultLocale): Dictionary { return dictionaries[locale] as Dictionary; }
export function stripLocale(pathname: string) {
  const segments = pathname.split('/').filter(Boolean);
  if (isLocale(segments[0])) segments.shift();
  return `/${segments.join('/')}${segments.length ? '/' : ''}`;
}
export function localizePath(pathname: string, locale: Locale) {
  const base = stripLocale(pathname);
  return locale === defaultLocale ? base : `/${locale}${base}`;
}
export function alternateLocaleLinks(pathname: string) { return locales.map(locale => ({ locale, href: localizePath(pathname, locale) })); }
