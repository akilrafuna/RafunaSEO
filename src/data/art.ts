// Words inside the drawings at the top of the inner pages (components/Art.astro).
//   msg, reply  asking a customer for a review        parts  what a Google profile is made of, top to bottom
//   you, other, gaps, sample  the free check: your profile beside the strongest competitor's
import type { Lang } from './site';
export const art: Record<Lang, { msg: string; reply: string; parts: [string, string, string, string, string]; you: string; other: string; gaps: string[]; sample: string }> = {
  sq: { msg: 'Faleminderit që ishit te ne. A na lini një vlerësim në Google?', reply: 'Po, me kënaqësi.', parts: ['Fotot', 'Emri', 'Vlerësimet', 'Kategoria', 'Telefoni'], you: 'Ju', other: 'Konkurrenti më i fortë', gaps: ['Vlerësimet', 'Fotot', 'Shërbimet', 'Përgjigjet'], sample: 'Shembull' },
  en: { msg: 'Thank you for visiting us. Would you leave us a review on Google?', reply: 'Yes, happy to.', parts: ['Photos', 'Name', 'Reviews', 'Category', 'Phone'], you: 'You', other: 'Strongest competitor', gaps: ['Reviews', 'Photos', 'Services', 'Replies'], sample: 'Example' },
  de: { msg: 'Danke für Ihren Besuch. Schreiben Sie uns eine Bewertung auf Google?', reply: 'Ja, sehr gerne.', parts: ['Fotos', 'Name', 'Bewertungen', 'Kategorie', 'Telefon'], you: 'Sie', other: 'Stärkster Wettbewerber', gaps: ['Bewertungen', 'Fotos', 'Leistungen', 'Antworten'], sample: 'Beispiel' },
};
