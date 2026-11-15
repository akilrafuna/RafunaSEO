import type { APIRoute } from 'astro';
import { brandTxt } from '../lib/ai-files';
export const GET: APIRoute = () => new Response(brandTxt(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
