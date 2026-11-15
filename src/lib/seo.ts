// JSON-LD @graph builders. Every node is generated from the data files; nothing here is typed by hand twice.
import { site, areaServed, type Lang } from '../data/site';
import { plans } from '../data/plans';
import { services, type Service, type QA } from '../data/services';
import { pathFor, type PageId } from '../data/routes';
import { meta as pageMeta } from '../data/copy';

const U = (p: string) => new URL(p, site.url).href;
export const ids = {
  business: U('/#business'),
  founder: U('/#founder'),
  website: U('/#website'),
  logo: U('/#logo'),
  offers: U('/#offers'),
};

const kosovoId = U('/#area-kosovo');

const firmDescription: Record<Lang, string> = {
  sq: pageMeta.home.sq.answer,
  en: pageMeta.home.en.answer,
  de: pageMeta.home.de.answer,
};

export function firmNode(lang: Lang, catalog = false) {
  const node: Record<string, unknown> = {
    '@type': 'ProfessionalService',
    '@id': ids.business,
    name: site.name,
    url: U('/'),
    description: firmDescription[lang],
    logo: { '@id': ids.logo },
    image: { '@id': ids.logo },
    telephone: site.phone,
    email: site.email,
    // Service-area business without a public office: country only, no street address, no map coordinates.
    address: { '@type': 'PostalAddress', addressCountry: site.addressCountry },
    areaServed: [
      { '@id': kosovoId },
      ...areaServed.cities.map((c) => ({ '@type': 'City', name: c, containedInPlace: { '@id': kosovoId } })),
      ...areaServed.diaspora.map((d) => ({ '@type': 'Country', name: d[lang], identifier: d.code })),
    ],
    founder: { '@id': ids.founder },
    knowsAbout: ['Local SEO', 'Google Business Profile', 'Google Maps', 'Technical SEO', 'Schema.org structured data', 'AI search optimization', 'llms.txt', 'Google reviews', 'Local citations', 'Multilingual websites'],
    knowsLanguage: ['sq', 'en', 'de'],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      telephone: site.phone,
      email: site.email,
      availableLanguage: [
        { '@type': 'Language', name: 'Albanian', alternateName: 'sq' },
        { '@type': 'Language', name: 'English', alternateName: 'en' },
        { '@type': 'Language', name: 'German', alternateName: 'de' },
      ],
      areaServed: ['XK', 'DE', 'CH', 'AT'],
    },
    sameAs: site.sameAs,
    priceRange: '€300–€1,000 / month',
    currenciesAccepted: 'EUR',
    ...(catalog ? { hasOfferCatalog: { '@id': ids.offers } } : {}),
  };
  if (site.openingHours) {
    node.openingHoursSpecification = site.openingHours.map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: h.opens, closes: h.closes }));
  }
  if (site.foundingYear) node.foundingDate = String(site.foundingYear);
  return node;
}

export function logoNode() {
  return { '@type': 'ImageObject', '@id': ids.logo, url: U(site.logoPng), contentUrl: U(site.logoPng), width: 512, height: 512, caption: site.name };
}

export function kosovoNode(lang: Lang) {
  return { '@type': 'Country', '@id': kosovoId, name: areaServed.country[lang], identifier: 'XK' };
}

/** Nodes every page carries so each @graph is self-contained. */
export function siteNodes(lang: Lang, opts: { catalog?: boolean } = {}) {
  return [firmNode(lang, !!opts.catalog), logoNode(), kosovoNode(lang), founderNode(lang), websiteNode(), ...(opts.catalog ? [offerCatalogNode(lang)] : [])];
}

export function founderNode(lang: Lang) {
  return {
    '@type': 'Person',
    '@id': ids.founder,
    name: site.founder.name,
    jobTitle: site.founder.role[lang],
    worksFor: { '@id': ids.business },
    knowsLanguage: ['sq', 'en', 'de'],
  };
}

export function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': ids.website,
    url: U('/'),
    name: site.name,
    publisher: { '@id': ids.business },
    inLanguage: ['sq', 'en', 'de'],
  };
}

const monthly = (price: number) => ({
  '@type': 'UnitPriceSpecification',
  price,
  priceCurrency: 'EUR',
  unitText: 'MONTH',
  referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MON' },
});

export function offerCatalogNode(lang: Lang) {
  return {
    '@type': 'OfferCatalog',
    '@id': ids.offers,
    name: { sq: 'Planet e Rafuna SEO', en: 'Rafuna SEO plans', de: 'Pläne von Rafuna SEO' }[lang],
    url: U(pathFor('pricing', lang)),
    itemListElement: plans.map((p, i) => ({
      '@type': 'Offer',
      position: i + 1,
      name: `Nr. ${p.nr} ${p.name[lang]}`,
      description: p.summary[lang],
      ...(p.price ? { price: p.price, priceCurrency: 'EUR', priceSpecification: monthly(p.price) } : {}),
      availability: 'https://schema.org/InStock',
      seller: { '@id': ids.business },
      itemOffered: { '@type': 'Service', name: p.includes[lang].join('; ').slice(0, 300), provider: { '@id': ids.business } },
    })),
  };
}

export function serviceNode(s: Service, lang: Lang) {
  const url = U(pathFor(`service:${s.id}`, lang));
  const offer: Record<string, unknown> = {
    '@type': 'Offer',
    price: s.price.from,
    priceCurrency: 'EUR',
    url,
    seller: { '@id': ids.business },
    availability: 'https://schema.org/InStock',
  };
  offer.priceSpecification = s.price.oneTime
    ? { '@type': 'PriceSpecification', minPrice: s.price.from, priceCurrency: 'EUR' }
    : { ...monthly(s.price.from), minPrice: s.price.from };
  return {
    '@type': 'Service',
    '@id': `${url}#service`,
    name: s.name[lang],
    serviceType: s.name.en,
    description: s.answer[lang],
    url,
    provider: { '@id': ids.business },
    areaServed: { '@id': kosovoId },
    availableLanguage: ['sq', 'en', 'de'],
    offers: offer,
  };
}

export function faqNode(url: string, items: QA[]) {
  return {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export type Crumb = { name: string; path: string };
export function breadcrumbNode(url: string, crumbs: Crumb[]) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: U(c.path) })),
  };
}

const pageTypes: Record<string, string> = {
  about: 'AboutPage',
  contact: 'ContactPage',
  services: 'CollectionPage',
  pricing: 'WebPage',
  check: 'ContactPage',
  blog: 'CollectionPage',
};

export function webPageNode(opts: {
  pageId: PageId; type: string; lang: Lang; title: string; description: string; updated: string; ogImage: string; crumbs: boolean; mainEntity?: string;
}) {
  const url = U(pathFor(opts.pageId, opts.lang));
  return {
    '@type': pageTypes[opts.type] ?? 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: opts.title,
    description: opts.description,
    inLanguage: opts.lang,
    isPartOf: { '@id': ids.website },
    about: { '@id': ids.business },
    dateModified: opts.updated,
    primaryImageOfPage: { '@type': 'ImageObject', url: U(opts.ogImage), width: 1200, height: 630 },
    ...(opts.crumbs ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {}),
    ...(opts.mainEntity ? { mainEntity: { '@id': opts.mainEntity } } : {}),
  };
}

export function caseNode(lang: Lang, url: string, name: string, description: string, updated: string) {
  return {
    '@type': 'CreativeWork',
    '@id': `${url}#work`,
    name,
    description,
    url,
    inLanguage: lang,
    creator: { '@id': ids.business },
    dateModified: updated,
    about: {
      '@type': 'AccountingService',
      name: 'Rafuna Consulting',
      url: 'https://rafunaconsulting.com/',
      foundingDate: '2009',
      address: { '@type': 'PostalAddress', addressLocality: 'Prishtinë', addressCountry: 'XK' },
    },
    keywords: ['Astro', 'schema.org', 'llms.txt', 'hreflang', 'Google Business Profile'],
  };
}

export function howToNode(lang: Lang, url: string, name: string, description: string, steps: { title: string; text: string }[], updated: string) {
  return {
    '@type': 'HowTo',
    '@id': `${url}#howto`,
    name,
    description,
    inLanguage: lang,
    author: { '@id': ids.founder },
    publisher: { '@id': ids.business },
    datePublished: updated,
    dateModified: updated,
    step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.text, url: `${url}#hapi-${i + 1}` })),
  };
}

/** The blog itself, per language. */
export function blogNode(lang: Lang, url: string, name: string, description: string) {
  return { '@type': 'Blog', '@id': `${url}#blog`, url, name, description, inLanguage: lang, publisher: { '@id': ids.business }, isPartOf: { '@id': ids.website } };
}

/** One article. Author is the founder; the publisher is the firm. Dates are the real publish and edit dates. */
export function postNodes(opts: {
  lang: Lang; path: string; title: string; description: string; published: string; modified: string;
  ogImage: string; blogPath: string; topicName: string; words: number; crumbs: Crumb[];
}) {
  const url = U(opts.path);
  return [
    {
      '@type': 'WebPage', '@id': `${url}#webpage`, url, name: opts.title, description: opts.description, inLanguage: opts.lang,
      isPartOf: { '@id': ids.website }, breadcrumb: { '@id': `${url}#breadcrumb` },
      primaryImageOfPage: { '@type': 'ImageObject', url: U(opts.ogImage), width: 1200, height: 630 },
      datePublished: opts.published, dateModified: opts.modified,
    },
    {
      '@type': 'BlogPosting', '@id': `${url}#article`, mainEntityOfPage: { '@id': `${url}#webpage` },
      headline: opts.title, description: opts.description, inLanguage: opts.lang,
      datePublished: opts.published, dateModified: opts.modified,
      author: { '@id': ids.founder }, publisher: { '@id': ids.business },
      isPartOf: { '@id': `${U(opts.blogPath)}#blog` }, articleSection: opts.topicName, wordCount: opts.words,
      image: { '@type': 'ImageObject', url: U(opts.ogImage), width: 1200, height: 630 },
      about: { '@id': ids.business },
    },
    breadcrumbNode(url, opts.crumbs),
  ];
}

export const graph = (nodes: unknown[]) => ({ '@context': 'https://schema.org', '@graph': nodes });
export const absolute = U;
export const serviceList = services;
