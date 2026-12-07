import type { APIRoute } from 'astro';

export const prerender = false;
export const GET: APIRoute = ({ params, redirect }) =>
  redirect(params.record === 'NOW_ANTHROPOLOGY_009_TheSystemThatCheckedItself_Joint_040126.md' ? '/journal/009' : '/logs#legacy', 302);
export const HEAD = GET;
