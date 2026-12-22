// Colore della fascia in cima ai telefoni (dove starebbe la barra di stato): si legge dai pixel in cima alla
// schermata, cosi' la fascia continua il fondo dell'app senza stacchi, anche quando le schermate cambiano.
import { join } from 'node:path';
import sharp from 'sharp';

const gia = new Map<string, Promise<string>>();

async function leggi(src: string): Promise<string> {
  const file = join(process.cwd(), 'public', src);
  const { width = 720 } = await sharp(file).metadata();
  // Le prime cinque righe portano spesso un residuo della barra di stato: si saltano (PhoneFrame le copre).
  // Tre righe di pixel ridotte a otto colori, da sinistra a destra
  const riga = await sharp(file).extract({ left: 0, top: 5, width, height: 3 }).removeAlpha().toBuffer({ resolveWithObject: true });
  const { data } = await sharp(riga.data).resize(8, 1, { fit: 'fill', kernel: 'cubic' }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const colori = Array.from({ length: 8 }, (_, i) => `rgb(${data[i * 3]} ${data[i * 3 + 1]} ${data[i * 3 + 2]})`);
  return `linear-gradient(90deg, ${colori.join(', ')})`;
}

export function fasciaSchermata(src: string): Promise<string> {
  if (!gia.has(src)) gia.set(src, leggi(src));
  return gia.get(src)!;
}
