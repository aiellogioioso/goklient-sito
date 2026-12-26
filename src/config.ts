// Interruttori del sito: si cambiano qui, senza riscrivere le pagine.
// Ogni pagina legge questi valori per decidere cosa mostrare.

export const config = {
  /** Anteprima: true = nessuna pagina indicizzata da Google (noindex + robots.txt che blocca tutto).
   *  Da mettere a false SOLO al lancio vero su goklient.app. */
  anteprima: true,

  /** La versione Windows e' distribuita? Finche' e' false: "Arrivera' presto anche la versione per Windows". */
  windowsDisponibile: false,

  /** L'app e' su Google Play? false = pulsante del file APK con i passi; true = badge di Google Play. */
  googlePlay: false,
  googlePlayUrl: '', // [da inserire quando l'app sara' su Google Play]

  /** File di installazione per Android (strada attuale). */
  apk: {
    url: '/scarica/goklient.apk', // [da confermare con Eugenio]
    versione: '', // es. "4.4.12" [da inserire]
    data: '', // es. "09/11/2026" [da inserire]
    sha256: '', // impronta del file [da inserire]
  },

  /** Casella di assistenza: assistenza@goklient.app e' ancora da aprire, fino ad allora info@. */
  emailAssistenza: 'info@goklient.app',
  emailInfo: 'info@goklient.app',

  /** Il manuale si pubblica solo quando il PDF e' stato ripulito (note interne, email, Windows). */
  manualePubblicato: false,
  manualeUrl: '/goKlient_Manuale_d_uso.pdf',

  /** Video: arriveranno nel tempo. */
  videoDisponibili: false,

  /** Testimonianze: Eugenio ne sta raccogliendo due, con liberatoria. Compaiono in Home e, se `chiave` e' quella di
   *  un mestiere (es. 'vino', 'impianti': vedi src/data/mestieri.ts), anche nella pagina di quel mestiere. */
  testimonianze: [] as { nome: string; mestiere: string; zona: string; frase: string; anteprima?: boolean; chiave?: string }[],

  /** Motto: brief "Vicino ai miei clienti", schermata di avvio "Vicino ai tuoi clienti" [da decidere con Eugenio]. */
  motto: 'Vicino ai miei clienti',

  /** Acquisto e area cliente (/abbonati, /account). Dati dell'applicazione "goKlient Sito" in Entra (nota 96
   *  della sessione dell'app, 09/12/2026): nessuno e' un segreto. L'indirizzo di ritorno e' la pagina stessa. */
  accesso: {
    clientId: '1cc87b0c-e9a8-46bf-9ab7-0dfc7a7d32b5',
    authority: 'https://goklient.ciamlogin.com/ed6e624c-d28e-4597-a8d7-65dac7c4650e/v2.0',
    knownAuthorities: ['goklient.ciamlogin.com'],
    scope: 'api://0cc06c00-8bb5-464b-a656-238ca4bdcb38/sync.access',
    api: 'https://func-goklient-sync.azurewebsites.net/api/abbonamento',
  },

  /** Prezzi (decisione del 27/10/2026). L'annuale e' da ricontrollare: 10 x 9,75 = 97,50, non 98,28. */
  prezzi: {
    mensile: { imponibile: '9,75', ivato: '11,90' },
    annuale: { imponibile: '98,28', ivato: '119,90' },
    giorniProva: 30,
    apparecchi: 4, // decisione del 10/11/2026: fino a 4 apparecchi, sostituibili dall'app
  },

  /** Dati della societa' (visura del Registro delle Imprese della Venezia Giulia del 17/11/2026; nome scritto
   *  "goKlient S.R.L." su indicazione di Eugenio). Il capitale va indicato come versato (art. 2250 c.c.).
   *  null = mostra il segnaposto. */
  societa: {
    ragioneSociale: 'goKlient S.R.L.',
    sede: 'Via Borgo Nuovo 3, 34070 Capriva del Friuli (GO)',
    partitaIva: '01294300312',
    codiceFiscale: '01294300312',
    rea: 'GO\u2011218723', // trattino che non va a capo
    capitale: '€\u00a010.000,00 (versato €\u00a02.500,00)',
    pec: 'goklientsrl@pec.it',
    // Numero della societa' (nota 129 dell'app, 19/12/2026): dato della societa', non canale di assistenza.
    telefono: '+39 375 8710992',
  } as null | {
    ragioneSociale: string;
    sede: string;
    partitaIva: string;
    codiceFiscale: string;
    rea: string;
    capitale: string;
    pec: string;
    telefono: string;
  },
} as const;

export const testoWindows = config.windowsDisponibile
  ? 'Disponibile anche per computer Windows, con lo stesso abbonamento.'
  : 'Arriverà presto anche la versione per Windows, compresa nello stesso abbonamento.';

export const rigaRequisiti = `Telefono e tablet Android 11 o successivo. ${testoWindows}`;

/** Menu principale: 5 voci + pulsante Scarica. */
export const menu = [
  { href: '/come-funziona', label: 'Come funziona' },
  { href: '/mestieri', label: 'Per il tuo mestiere' },
  { href: '/prezzi', label: 'Prezzi' },
  { href: '/domande-frequenti', label: 'Domande frequenti' },
  { href: '/assistenza', label: 'Assistenza' },
];
