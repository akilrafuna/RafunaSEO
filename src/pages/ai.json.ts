import type { APIRoute } from 'astro';
import { aiJson } from '../lib/ai-files';
import { allPosts } from '../lib/blog';
export const GET: APIRoute = async () =>
  new Response(JSON.stringify(aiJson(await allPosts()), null, 2), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
