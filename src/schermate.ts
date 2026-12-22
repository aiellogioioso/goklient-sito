// Che cosa serve al telefono disegnato (PhoneFrame) per mostrare bene una schermata, letto dal file stesso:
// - misure, cosi' le pagine non le ripetono;
// - fascia: il colore in cima al telefono (dove starebbe la barra di stato) continua il fondo dell'app senza stacchi;
// - sfuma: vedi sotto.
import { join } from 'node:path';
import sharp from 'sharp';

/**
 * Schermate che mostrano solo la parte alta di una pagina lunga (elenchi, griglie): il telefono non si chiude ma
 * sfuma in fondo, cosi' nessuna riga sembra tagliata. Il numero e' l'altezza, in pixel del file, da cui comincia
 * la sfumatura. Le schermate intere non sono in questo elenco e hanno il telefono chiuso.
 */
const sfumature: Record<string, number> = {
  'h1-contatti-demo': 870,
  'h1-home-demo': 740,
  'h8-demo-25-mestieri': 910,
  'f1-scelta-tipologia': 1090,
  'f6-importazione': 960,
  'f12-destinatari': 830,
  'p4b-revisione': 960,
  'p6-contatti-badge': 670,
};

export interface Schermata { width: number; height: number; fascia: string; sfuma?: string }
const gia = new Map<string, Promise<Schermata>>();

async function leggi(src: string): Promise<Schermata> {
  const file = join(process.cwd(), 'public', src);
  const { width, height } = await sharp(file).metadata();
  // Le prime cinque righe portano spesso un residuo della barra di stato: si saltano (PhoneFrame le copre).
  // Tre righe di pixel ridotte a otto colori, da sinistra a destra
  const riga = await sharp(file).extract({ left: 0, top: 5, width, height: 3 }).removeAlpha().toBuffer({ resolveWithObject: true });
  const { data } = await sharp(riga.data).resize(8, 1, { fit: 'fill', kernel: 'cubic' }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const colori = Array.from({ length: 8 }, (_, i) => `rgb(${data[i * 3]} ${data[i * 3 + 1]} ${data[i * 3 + 2]})`);
  const inizio = sfumature[src.replace(/^.*\/|\.\w+$/g, '')];
  return {
    width, height,
    fascia: `linear-gradient(90deg, ${colori.join(', ')})`,
    sfuma: inizio ? `${(((height - inizio) / height) * 100).toFixed(1)}%` : undefined,
  };
}

export function schermata(src: string): Promise<Schermata> {
  if (!gia.has(src)) gia.set(src, leggi(src));
  return gia.get(src)!;
}
