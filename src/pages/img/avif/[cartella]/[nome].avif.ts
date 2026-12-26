// Scrive le versioni AVIF di schermate e lettere: vedi src/leggere.ts.
import type { APIRoute } from 'astro';
import { readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { avif, cartellaImmagini, larghezze, type Cartella } from '../../../../leggere';

// Astro scrive le pagine una per volta: nella build le conversioni partono tutte insieme, cosi' usano ogni processore.
const pronti = new Map<string, Promise<Buffer>>();
const converti = (origine: string, larghezza: number) => {
  const chiave = `${origine} ${larghezza}`;
  if (!pronti.has(chiave)) {
    const lavoro = avif(origine, larghezza);
    lavoro.catch(() => {}); // se una conversione non riesce, la build si ferma quando arriva a quel file
    pronti.set(chiave, lavoro);
  }
  return pronti.get(chiave)!;
};

export async function getStaticPaths() {
  const cartelle = Object.keys(larghezze) as Cartella[];
  const percorsi = await Promise.all(cartelle.map(async (cartella) => {
    const file = (await readdir(cartellaImmagini(cartella))).filter((f) => f.endsWith('.webp'));
    return file.flatMap((f) => larghezze[cartella].map((larghezza) => ({
      params: { cartella, nome: `${f.slice(0, -5)}-${larghezza}` },
      props: { origine: join(cartellaImmagini(cartella), f), larghezza },
    })));
  }));
  const tutti = percorsi.flat();
  if (import.meta.env.PROD) tutti.forEach(({ props }) => converti(props.origine, props.larghezza));
  return tutti;
}

export const GET: APIRoute = async ({ props }) => {
  // In sviluppo si converte ogni volta: un file sostituito si vede subito
  const file = await (import.meta.env.PROD ? converti : avif)(props.origine, props.larghezza);
  return new Response(new Uint8Array(file), { headers: { 'Content-Type': 'image/avif' } });
};
