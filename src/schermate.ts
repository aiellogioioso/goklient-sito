// Che cosa serve al telefono disegnato (PhoneFrame) per mostrare bene una schermata, letto dal file stesso:
// - misure, cosi' le pagine non le ripetono;
// - fascia: il colore in cima al telefono (dove starebbe la barra di stato) continua il fondo dell'app senza stacchi;
// - src con l'impronta del file: quando una schermata cambia, il browser non mostra quella vecchia che ha in memoria.
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';

/** Formato unico delle schermate dentro un telefono: cosi' i telefoni del sito sono tutti uguali. */
export const formato = { width: 700, height: 1330 };

export interface Schermata { src: string; width: number; height: number; fascia: string }
const gia = new Map<string, Promise<Schermata>>();

/** `n` colori presi da una striscia della schermata, da sinistra a destra. */
async function colori(file: Buffer, zona: { left: number; top: number; width: number; height: number }, n: number) {
  const { data: striscia } = await sharp(file).extract(zona).removeAlpha().toBuffer({ resolveWithObject: true });
  const { data } = await sharp(striscia).resize(n, 1, { fit: 'fill', kernel: 'cubic' }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  return Array.from({ length: n }, (_, i) => `rgb(${data[i * 3]} ${data[i * 3 + 1]} ${data[i * 3 + 2]})`);
}

async function leggi(src: string): Promise<Schermata> {
  const file = await readFile(join(process.cwd(), 'public', src));
  const { width, height } = await sharp(file).metadata();
  const cima = await colori(file, { left: 0, top: 1, width, height: 3 }, 8);
  const impronta = createHash('sha1').update(file).digest('hex').slice(0, 8);
  return { src: `${src}?v=${impronta}`, width, height, fascia: `linear-gradient(90deg, ${cima.join(', ')})` };
}

export function schermata(src: string): Promise<Schermata> {
  if (!gia.has(src)) gia.set(src, leggi(src));
  return gia.get(src)!;
}
