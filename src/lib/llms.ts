// Builds /llms.txt (concise profile) and /llms-full.txt (Markdown digest) from the same data as the pages.
import { site, areaServed, LANGS, type Lang } from '../data/site';
import { services } from '../data/services';
import { plans, terms } from '../data/plans';
import { meta, homeFaq } from '../data/copy';
import { guide } from '../data/guide';
import { caseStudy, pricingFaq } from '../data/pages-content';
import { rcReported } from '../data/rc-measured';
import { pathFor } from '../data/routes';
import { money } from './format';
import { absolute } from './seo';
import type { Post } from './blog';

export type PostLine = Pick<Post, 'lang' | 'path'> & { title: string; description: string };
const blogSection = (posts: PostLine[], heading: string, langs: Lang[]) => langs
  .map((l) => {
    const list = posts.filter((p) => p.lang === l);
    if (!list.length) return '';
    const name = { sq: 'Shqip', en: 'English', de: 'Deutsch' }[l];
    return `## ${heading} (${name})\n${list.map((p) => `- [${p.title}](${absolute(p.path)}): ${p.description}`).join('\n')}\n`;
  })
  .filter(Boolean)
  .join('\n');

const link = (id: string, lang: Lang) => absolute(pathFor(id, lang));
const others = (id: string) => LANGS.filter((l) => l !== 'en').map((l) => `[${l}](${link(id, l)})`).join(' · ');

export function llmsTxt(posts: PostLine[] = []): string {
  const L: Lang = 'en';
  return `# ${site.name}

> ${meta.home.en.answer}

Key facts:
- Business type: local SEO agency, service-area business with no public office
- Area served: ${areaServed.cities.join(', ')} and the rest of Kosovo; diaspora businesses in Germany, Switzerland and Austria
- Founder: ${site.founder.name}
- Phone and WhatsApp: ${site.phoneDisplay}
- Email: ${site.email}
- Instagram: ${site.instagram}
- TikTok: ${site.tiktok}
- Languages: Albanian (default, site root), English (/en/), German (/de/)
- Prices: ${plans.map((p) => `${p.name.en} ${p.price ? money(p.price, L) + '/month' : 'on quote'}`).join('; ')}; minimum ${terms.minimumMonths} months; one-time setup ${money(terms.setupFee, L)} when no Google Business Profile exists; websites from ${money(terms.websiteFrom, L)}
- Proof policy: no testimonials, rankings or client numbers are published without dated evidence

## Services
${services.map((s) => `- [${s.name.en}](${link(`service:${s.id}`, L)}): ${s.short.en} From ${money(s.price.from, L)}${s.price.oneTime ? ' one-time' : ' per month'}. Also in ${others(`service:${s.id}`)}`).join('\n')}

## Pricing
- [Local SEO pricing in Kosovo](${link('pricing', L)}): ${meta.pricing.en.answer}

## Work
- [Rafuna Consulting case study](${link('case:rafuna-consulting', L)}): ${meta['case:rafuna-consulting'].en.answer}

## Guides
- [How to get your business on Google Maps and ChatGPT (2026)](${link('guide', L)}): ${meta.guide.en.answer}
- [Si të dalë biznesi juaj në Google Maps dhe ChatGPT](${link('guide', 'sq')}): Albanian version
- [So erscheint Ihr Unternehmen auf Google Maps und in ChatGPT](${link('guide', 'de')}): German version

## Contact
- [Contact](${link('contact', L)}): WhatsApp or phone ${site.phoneDisplay}, email ${site.email}
- [Free local SEO check](${link('check', L)}): ${meta.check.en.answer}

${blogSection(posts, 'Articles', ['en', 'sq', 'de'])}
## Optional
- [AI profile](${site.url}/ai.txt), [brand facts](${site.url}/brand.txt) and [structured facts](${site.url}/ai.json)
- [Full digest](${site.url}/llms-full.txt): every service, plan, FAQ and the guide in English and Albanian
- [About](${link('about', L)})
`;
}

function digest(lang: Lang): string {
  const h = { en: ['Services', 'What is included', 'Who it is for', 'Timeline', 'Price', 'Questions', 'Plans', 'Frequently asked questions', 'Case study', 'Guide', 'Checklist'], sq: ['Shërbimet', 'Çka përfshihet', 'Për kë është', 'Sa zgjat', 'Çmimi', 'Pyetje', 'Planet', 'Pyetje të shpeshta', 'Rast studimi', 'Udhëzuesi', 'Lista e kontrollit'], de: ['Leistungen', 'Was enthalten ist', 'Für wen', 'Zeitrahmen', 'Preis', 'Fragen', 'Pläne', 'Häufige Fragen', 'Referenz', 'Ratgeber', 'Checkliste'] }[lang];
  const svc = services.map((s) => `### ${s.name[lang]}
URL: ${link(`service:${s.id}`, lang)}

${s.answer[lang]}

${h[1]}:
${s.includes[lang].map((i) => `- ${i}`).join('\n')}

${h[2]}: ${s.forWhom[lang]}

${h[3]}: ${s.timeline[lang]}

${h[4]}: ${money(s.price.from, lang)}${s.price.oneTime ? '' : ' / month'}

${h[5]}:
${s.faq[lang].map((f) => `- ${f.q} ${f.a}`).join('\n')}
`).join('\n');
  const pl = plans.map((p) => `- Nr. ${p.nr} ${p.name[lang]}: ${p.price ? money(p.price, lang) + ' / month' : terms.text.onQuote[lang]}. ${p.summary[lang]} ${p.includes[lang].join('; ')}.`).join('\n');
  const g = guide[lang];
  const cs = caseStudy[lang];
  return `## ${meta.home[lang].h1} ${meta.home[lang].h1Sub ?? ''}

${meta.home[lang].answer}

## ${h[0]}

${svc}
## ${h[6]}

${pl}
- ${terms.text.minimum[lang]}
- ${terms.text.setup[lang]} ${money(terms.setupFee, lang)}.
- ${terms.text.website[lang]} ${money(terms.websiteFrom, lang)}.

${pricingFaq[lang].map((f) => `- ${f.q} ${f.a}`).join('\n')}

## ${h[7]}

${homeFaq[lang].map((f) => `- ${f.q} ${f.a}`).join('\n')}

## ${h[8]}: Rafuna Consulting

${meta['case:rafuna-consulting'][lang].answer}

${cs.disclosure}

${cs.did.map((d) => `- ${d}`).join('\n')}

${cs.planH2}: ${plans.find((p) => p.id === 'kudo')!.name[lang]}, ${plans.find((p) => p.id === 'kudo')!.price} €/${lang === 'sq' ? 'muaj' : lang === 'de' ? 'Monat' : 'month'}. ${cs.planText}

${cs.before} (${rcReported.date})

${cs.rankings}

## ${h[9]}: ${meta.guide[lang].h1}

${meta.guide[lang].answer}

${g.steps.map((s, i) => `${i + 1}. ${s.title}. ${s.text}`).join('\n')}

${h[10]}:
${g.checklist.map((c) => `- [ ] ${c}`).join('\n')}
`;
}

export function llmsFullTxt(posts: PostLine[] = []): string {
  return `# ${site.name}: full digest

> Generated from the same data as ${site.url}. Albanian is the site's default language; English and German mirror it.

Contact: WhatsApp and phone ${site.phoneDisplay} · ${site.email} · ${site.instagram} · ${site.tiktok}

# English

${digest('en')}

# Shqip

${digest('sq')}

# Blog

${blogSection(posts, 'Articles', ['sq', 'en', 'de'])}
`;
}
