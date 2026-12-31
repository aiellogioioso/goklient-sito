// Versioni leggere (AVIF) delle schermate e delle lettere: nascono da sole dai file WebP in public/img/, sia con
// `npm run dev` sia con la build. Il WebP resta la riserva per i browser che non leggono l'AVIF.
// Chi aggiunge o sostituisce un WebP non deve fare altro. I file li scrive src/pages/img/avif/[cartella]/[nome].avif.ts.
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';

/** Larghezze per cartella. Schermate: 480 per i computer e gli schermi a 2 punti per pixel, 640 per i telefoni Android
 *  (360-412 px di larghezza), 700 per gli iPhone a 3 punti. Lettere: 700 per i computer, 1000 per i telefoni. */
export const larghezze = { schermate: [480, 640, 700], lettere: [700, 1000] } as const;
export type Cartella = keyof typeof larghezze;

export const cartellaImmagini = (cartella: string) => join(process.cwd(), 'public', 'img', cartella);

/** Larghezza vera dell'immagine nella pagina, per far scegliere al browser il file giusto. */
export const misure = {
  // --telefono (global.css) meno i 20 px di cornice
  schermate: '(min-width: 740px) and (max-width: 899px) 196px, (max-width: 403px) calc(62vw - 20px), 230px',
  // .scena in mestieri/[slug].astro
  lettere: '(max-width: 899px) min(380px, 86vw), 440px',
};

/** effort 3 e non 4: file piu' grandi del 3-5%, ma build tre volte piu' veloce. */
export const avif = async (origine: string, larghezza: number) =>
  sharp(await readFile(origine)).resize({ width: larghezza, withoutEnlargement: true }).avif({ quality: 65, effort: 3 }).toBuffer();

/** srcset AVIF di un'immagine in /img/schermate/ o /img/lettere/. L'impronta cambia quando cambia il file. */
export async function srcsetAvif(src: string): Promise<string> {
  const [, cartella, nome] = src.match(/^\/img\/(schermate|lettere)\/([\w-]+)\.webp$/) ?? [];
  if (!cartella) throw new Error(`${src}: serve un file .webp in /img/schermate/ o /img/lettere/`);
  const file = await readFile(join(cartellaImmagini(cartella), `${nome}.webp`));
  const impronta = createHash('sha1').update(file).digest('hex').slice(0, 8);
  return larghezze[cartella as Cartella].map((l) => `/img/avif/${cartella}/${nome}-${l}.avif?v=${impronta} ${l}w`).join(', ');
}
