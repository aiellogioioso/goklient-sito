// Mappa del sito per i motori di ricerca (sitemap.xml), richiamata da robots.txt quando
// config.anteprima e' spento. Elenca le pagine statiche e le pagine dei mestieri.
// Una pagina nuova in src/pages va aggiunta qui a mano; i mestieri si aggiungono da soli.
import type { APIRoute } from 'astro';
import { mestieri } from '../data/mestieri';

const pagine = [
  '/',
  '/come-funziona',
  '/mestieri',
  '/prezzi',
  '/scarica',
  '/domande-frequenti',
  '/assistenza',
  '/privacy',
  '/condizioni',
  '/elimina-account',
];

export const GET: APIRoute = ({ site }) => {
  const indirizzi = [...pagine, ...mestieri.map((m) => `/mestieri/${m.slug}`)]
    .map((p) => `  <url><loc>${new URL(p, site).href}</loc></url>`)
    .join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indirizzi}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
