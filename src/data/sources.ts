// External sources behind claims on the site. Every one was opened and checked on `checked`.
// Shown as provenance tickets next to the claim they support.
export type Source = { id: string; publisher: string; title: string; url: string; checked: string };

export const sources: Record<string, Source> = {
  googleLocalRanking: {
    id: 'googleLocalRanking',
    publisher: 'Google Business Profile Help',
    title: 'Tips to improve your local ranking on Google',
    url: 'https://support.google.com/business/answer/7091',
    checked: '2026-11-02',
  },
  googleGuidelines: {
    id: 'googleGuidelines',
    publisher: 'Google Business Profile Help',
    title: 'Guidelines for representing your business on Google',
    url: 'https://support.google.com/business/answer/3038177',
    checked: '2026-11-02',
  },
  googleFakeEngagement: {
    id: 'googleFakeEngagement',
    publisher: 'Google Maps User Contributed Content Policy',
    title: 'Fake engagement',
    url: 'https://support.google.com/contributionpolicy/answer/7400114',
    checked: '2026-11-02',
  },
  googleSpamPolicies: {
    id: 'googleSpamPolicies',
    publisher: 'Google Search Central',
    title: 'Spam policies for Google web search (link spam)',
    url: 'https://developers.google.com/search/docs/essentials/spam-policies',
    checked: '2026-11-02',
  },
  googleAiFeatures: {
    id: 'googleAiFeatures',
    publisher: 'Google Search Central',
    title: 'AI features and your website',
    url: 'https://developers.google.com/search/docs/appearance/ai-features',
    checked: '2026-11-02',
  },
  googleLocalBusinessSchema: {
    id: 'googleLocalBusinessSchema',
    publisher: 'Google Search Central',
    title: 'Local business (LocalBusiness) structured data',
    url: 'https://developers.google.com/search/docs/appearance/structured-data/local-business',
    checked: '2026-11-02',
  },
  llmstxt: {
    id: 'llmstxt',
    publisher: 'llmstxt.org',
    title: 'The /llms.txt file (proposal)',
    url: 'https://llmstxt.org/',
    checked: '2026-11-02',
  },
  bingPlaces: { id: 'bingPlaces', publisher: 'Microsoft', title: 'Bing Places for Business', url: 'https://www.bingplaces.com/', checked: '2026-11-02' },
  appleBusinessConnect: { id: 'appleBusinessConnect', publisher: 'Apple', title: 'Apple Business Connect', url: 'https://businessconnect.apple.com/', checked: '2026-11-02' },
  googleBusiness: { id: 'googleBusiness', publisher: 'Google', title: 'Google Business Profile', url: 'https://www.google.com/business/', checked: '2026-11-02' },
  pagespeed: { id: 'pagespeed', publisher: 'Google', title: 'PageSpeed Insights', url: 'https://pagespeed.web.dev/', checked: '2026-11-02' },
};
