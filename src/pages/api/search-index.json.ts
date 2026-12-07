import type { APIRoute } from 'astro';

export const prerender = false;
export const GET: APIRoute = () => new Response(JSON.stringify({
  error: 'The raw index is not public. Authorized search is available through /api/search.',
}), {
  status: 410,
  headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
});
export const HEAD: APIRoute = () => new Response(null, {
  status: 410,
  headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
});
