import type { APIRoute } from 'astro';
import { llmsFullTxt } from '../lib/llms';
import { allPosts } from '../lib/blog';

export const GET: APIRoute = async () => {
  const posts = (await allPosts()).filter((p) => !p.scheduled).map((p) => ({ lang: p.lang, path: p.path, title: p.data.title, description: p.data.description }));
  return new Response(llmsFullTxt(posts), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
