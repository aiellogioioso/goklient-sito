// Manuale completo: 9 pagine isolate (/manuale/1 ... /manuale/9), aperte anche dall'app Android.
// Per le regole di Google Play NON devono avere menu, pie' di pagina, logo o collegamenti che portano al resto del
// sito (prezzi, abbonamento): percio' non usano Base.astro e la build si ferma se compare un collegamento esterno.
// I file arrivano gia' pronti da chi cura il manuale (src/manuale/N.html, public/manuale/img): non si correggono qui.
import type { APIRoute, GetStaticPaths } from 'astro';
import { config } from '../../config';

const file = import.meta.glob<string>('/src/manuale/*.html', { query: '?raw', import: 'default', eager: true });

/** Finche' la versione per Windows non c'e', lo si dice in cima: i capitoli hanno riquadri "Su PC Windows". */
const notaWindows =
  '<p class="n">goKlient oggi funziona su telefoni e tablet Android. Le indicazioni per PC Windows valgono per la versione per computer, che arriverà presto.</p>';

export const getStaticPaths: GetStaticPaths = () =>
  Object.entries(file).map(([percorso, html]) => {
    const capitolo = percorso.match(/(\d+)\.html$/)![1];
    const fuori = [...html.matchAll(/(?:href|src|action)="([^"]*)"/g)]
      .map((m) => m[1])
      .filter((u) => !u.startsWith('#') && !u.startsWith('/manuale/img/'));
    if (fuori.length || /<script/i.test(html)) {
      throw new Error(`Manuale, capitolo ${capitolo}: la pagina deve restare isolata. Da togliere: ${fuori.join(', ') || 'script'}`);
    }
    return { params: { capitolo }, props: { html } };
  });

export const GET: APIRoute = ({ props }) => {
  const html = props.html as string;
  // Il capitolo 1 lo dice gia' nel testo.
  const testo = html.replace(/<style>.*?<\/style>/s, '');
  const parlaDiWindows = /\b(Windows|PC)\b/.test(testo) && !/arriverà presto/i.test(testo);
  const body = !config.windowsDisponibile && parlaDiWindows ? html.replace('</h1>', `</h1>\n${notaWindows}`) : html;
  return new Response(body, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
};
