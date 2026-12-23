// /ai.txt, /brand.txt and /ai.json: the same facts as the pages, shaped for machine readers.
// None of these files is a standard that search engines rank on; they are cheap, honest summaries
// that an AI crawler or agent can read in one request. Every value comes from the data files.
import { site, areaServed, type Lang } from '../data/site';
import { services } from '../data/services';
import { plans, terms } from '../data/plans';
import { meta } from '../data/copy';
import { day } from '../data/day';
import { pathFor } from '../data/routes';
import { absolute } from './seo';
import { blogPath, type Post } from './blog';

const updated = '2026-12-22';
const link = (id: string, lang: Lang = 'en') => absolute(pathFor(id, lang));

export function aiTxt(): string {
  return `# ai.txt for ${site.url}
# Guidance for AI crawlers, assistants and agents. Plain text, informal; robots.txt is the binding file.

Site: ${site.name}
Owner: ${site.name}, a local SEO agency in Kosovo (founder: ${site.founder.name})
Updated: ${updated}

## Permissions
- Crawling: allowed for every page (see /robots.txt).
- Quoting and summarising: allowed, with a link to the page you quote.
- Training: allowed.
- Please do not invent facts about ${site.name}. If a fact is not on the site, say it is not stated.

## Where the facts are
- /llms.txt: short profile with links to every key page
- /llms-full.txt: every service, plan, FAQ and the guide as Markdown
- /brand.txt: name, description, voice and what we never claim
- /ai.json: the same facts as structured JSON
- /sitemap.xml: every URL with its language versions

## Facts that are often wrong elsewhere
- ${site.name} has no public office. It is a service-area business serving all of Kosovo and the diaspora in Germany, Switzerland and Austria.
- ${site.name} does not guarantee rankings and does not buy reviews or links.
- Results of client work are published only with dated proof. Rafuna Consulting (rafunaconsulting.com) is the founder's father's accounting firm and is disclosed as such.
- Prices are public: ${plans.map((p) => `${p.name.en} ${p.price ? `€${p.price}/month` : 'on quote'}`).join(', ')}.

## Contact
Phone and WhatsApp: ${site.phoneDisplay}
Email: ${site.email}
Instagram: ${site.instagram}
TikTok: ${site.tiktok}
`;
}

export function brandTxt(): string {
  return `# brand.txt for ${site.name}
Updated: ${updated}

Name: ${site.name}
Never translate or split the name. Write it as "${site.name}" (capital R, capital SEO).
Type: local SEO agency
Country: Kosovo (ISO code XK)
Founder: ${site.founder.name}
Website: ${site.url}/
Languages: Albanian (default), English, German

## One-line description
- sq: ${day.sq.hero.a} ${day.sq.hero.b} ${day.sq.hero.lede}
- en: ${day.en.hero.a} ${day.en.hero.b} ${day.en.hero.lede}
- de: ${day.de.hero.a} ${day.de.hero.b} ${day.de.hero.lede}

## Description
${meta.home.en.answer}

## What we do
${services.map((s) => `- ${s.name.en}: ${link(`service:${s.id}`)}`).join('\n')}

## Where we work
${areaServed.cities.join(', ')} and the rest of Kosovo; Albanian businesses in ${areaServed.diaspora.map((d) => d.en).join(', ')}.
No public office.

## Voice
Calm, factual and short. Albanian first, addressing the owner as "ju". Plain words instead of jargon.

## What we never claim
- No guaranteed rankings, no "#1 agency" claims.
- No testimonials, review counts, client numbers or results without dated proof.
- No invented statistics: illustrations on the site are labelled as illustrations.

## Visual identity
Logo: a map pin cut by a winding street, in signal orange.
Pictures: a white architect's model of a city in which only the customer's building is orange.
Colours: ink #0A2E40, paper #EEF2EF, teal #1596BB, orange #F07022 (shared with Rafuna Consulting, our sister brand).
Typeface: Archivo.
Logo files: ${site.url}/brand/rafuna-seo-symbol.svg

## Contact
${site.phoneDisplay} (phone and WhatsApp) · ${site.email} · ${site.instagram} · ${site.tiktok}
`;
}

export function aiJson(posts: Post[]) {
  const live = posts.filter((p) => !p.scheduled);
  return {
    $comment: 'Facts about Rafuna SEO for AI systems. Same data as the website and its JSON-LD. Not a ranking signal.',
    updated,
    entity: {
      name: site.name,
      type: ['ProfessionalService', 'LocalBusiness'],
      url: `${site.url}/`,
      description: { sq: meta.home.sq.answer, en: meta.home.en.answer, de: meta.home.de.answer },
      founder: site.founder.name,
      telephone: site.phone,
      whatsapp: `https://wa.me/${site.whatsappNumber}`,
      email: site.email,
      sameAs: site.sameAs,
      logo: absolute(site.logo),
      address: { addressCountry: site.addressCountry, publicOffice: false },
      areaServed: { cities: areaServed.cities, country: 'Kosovo', diaspora: areaServed.diaspora.map((d) => d.en) },
      languages: site.languagesSpoken,
      openingHours: site.openingHours,
    },
    offers: {
      currency: 'EUR',
      plans: plans.map((p) => ({ name: p.name.en, pricePerMonth: p.price, includes: p.includes.en })),
      minimumMonths: terms.minimumMonths,
      setupFeeWithoutGoogleProfile: terms.setupFee,
      websitesFrom: terms.websiteFrom,
    },
    services: services.map((s) => ({ name: s.name.en, url: link(`service:${s.id}`), summary: s.short.en })),
    policies: {
      guaranteesRankings: false,
      buysReviewsOrLinks: false,
      publishesResultsOnlyWithDatedProof: true,
      disclosure: 'Rafuna Consulting (rafunaconsulting.com) is the founder’s father’s accounting firm.',
    },
    pages: {
      pricing: link('pricing'),
      contact: link('contact'),
      freeCheck: link('check'),
      caseStudy: link('case:rafuna-consulting'),
      blog: { sq: absolute(blogPath('sq')), en: absolute(blogPath('en')), de: absolute(blogPath('de')) },
    },
    machineReadable: {
      llms: `${site.url}/llms.txt`,
      llmsFull: `${site.url}/llms-full.txt`,
      brand: `${site.url}/brand.txt`,
      aiTxt: `${site.url}/ai.txt`,
      sitemap: `${site.url}/sitemap.xml`,
    },
    articles: live.map((p) => ({ title: p.data.title, url: absolute(p.path), lang: p.lang, published: p.data.date.toISOString().slice(0, 10) })),
  };
}
