import type { APIRoute } from 'astro';
import { todasAsPaginas } from '@/data/paginas';
import { site } from '@/data/site';

/** Sitemap gerado a partir das páginas do site (home + serviços + veículos). */
export const GET: APIRoute = () => {
  const data = new Date().toISOString().slice(0, 10);
  const urls = [{ caminho: '/', prioridade: '1.0' }, ...todasAsPaginas.map((p) => ({ caminho: p.caminho, prioridade: p.tipo === 'veiculo' ? '0.6' : '0.8' }))];
  const corpo = urls
    .map(
      (u) => `  <url>
    <loc>${site.url}${u.caminho}</loc>
    <lastmod>${data}</lastmod>
    <priority>${u.prioridade}</priority>
  </url>`,
    )
    .join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${corpo}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
