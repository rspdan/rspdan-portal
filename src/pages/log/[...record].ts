import type { APIRoute } from 'astro';

export const prerender = false;
export const GET: APIRoute = ({ params, redirect }) => {
  const record = params.record || '';
  if (record === 'NOW_ANTHROPOLOGY_008_TheMapThatMapsItself_Stan_033126.md') return redirect('/journal/008', 302);
  if (record === 'VISUAL_STYLE_rspdan_Stan_033126.md') return redirect('/relay/VISUAL_STYLE_rspdan_Stan_033126.md', 302);
  return redirect('/logs#legacy', 302);
};
export const HEAD = GET;
