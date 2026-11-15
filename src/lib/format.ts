import type { Lang } from '../data/site';

const NBSP = ' ';

/** Money with the locale's own convention and a non-breaking space: "1.000 €" (sq, de), "€1,000" (en). */
export function money(value: number, lang: Lang): string {
  if (lang === 'en') return `€${value.toLocaleString('en-GB')}`;
  const n = value.toLocaleString('de-DE'); // dot thousands, matches Albanian usage too
  return `${n}${NBSP}€`;
}

export const perMonth: Record<Lang, string> = { sq: 'në muaj', en: 'per month', de: 'pro Monat' };

/** "2026-11-02" -> "2 nëntor 2026" / "2 November 2026" / "2. November 2026" */
export function longDate(iso: string, lang: Lang): string {
  const d = new Date(iso + 'T12:00:00Z');
  return new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : lang, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
    .format(d)
    .replace(' ', NBSP);
}

/** Decimal with locale separator: 0.8 -> "0,8" (sq, de) / "0.8" (en). */
export function decimal(n: number, lang: Lang, digits = 1): string {
  const s = n.toFixed(digits);
  return lang === 'en' ? s : s.replace('.', ',');
}
