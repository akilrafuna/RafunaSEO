import type { APIRoute } from 'astro';
import { site } from '../data/site';

// Search engines and AI answer engines are explicitly welcome: being read and cited is the point.
// Content-Signal states the same preference in the vocabulary some AI crawlers read (contentsignals.org).
const bots = [
  'Googlebot', 'Bingbot', 'Applebot', 'DuckDuckBot',
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
  'ClaudeBot', 'Claude-SearchBot', 'Claude-User',
  'PerplexityBot', 'Perplexity-User',
  'Google-Extended', 'Applebot-Extended', 'CCBot', 'Amazonbot', 'DuckAssistBot', 'Meta-ExternalAgent',
];

export const GET: APIRoute = () => {
  const body = [
    '# Rafuna SEO: every page may be crawled, indexed, quoted and summarised.',
    '# AI profile: /llms.txt · /llms-full.txt · /ai.txt · /brand.txt · /ai.json',
    '',
    'User-agent: *',
    'Content-Signal: search=yes, ai-input=yes, ai-train=yes',
    'Allow: /',
    '',
    ...bots.flatMap((b) => [`User-agent: ${b}`, 'Allow: /', '']),
    `Sitemap: ${site.url}/sitemap.xml`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
