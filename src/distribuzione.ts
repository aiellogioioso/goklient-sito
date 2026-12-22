// Da dove si scarica goKlient, deciso alla build. Lo leggono la pagina Scarica, la Home, i pulsanti e le domande
// frequenti, cosi' dicono tutti la stessa cosa.
//   'play'   config.googlePlay e' true e config.googlePlayUrl e' compilato: pulsante verso Google Play;
//   'apk'    il file indicato in config.apk.url c'e' davvero in public/: pulsante del file con i suoi passi;
//   'attesa' nessuno dei due: la pagina dice che l'app arrivera' su Google Play, senza date e senza pulsanti morti.
// Sta fuori da config.ts perche' usa node:fs, che nel browser non esiste.
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { config } from './config';

export type Via = 'play' | 'apk' | 'attesa';

const { googlePlay, googlePlayUrl, apk } = config as { googlePlay: boolean; googlePlayUrl: string; apk: { url: string } };

export const via: Via =
  googlePlay && googlePlayUrl ? 'play' : existsSync(join(process.cwd(), 'public', apk.url)) ? 'apk' : 'attesa';

// Finche' l'app non si puo' scaricare, i pulsanti che portano a /scarica dicono "Presto su Google Play" (Rosso,
// 22/12/2026): un "Scarica" che non scarica faceva girare in tondo. Al lancio ognuno torna alla sua scritta da solo.
export const inAttesa = via === 'attesa';
export const etichetta = (testo: string) => (inAttesa ? 'Presto su Google Play' : testo);
