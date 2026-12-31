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
  testimonianze: [
    {
      nome: 'Marco',
      mestiere: 'vinificatore indipendente',
      zona: 'Faedis (UD)',
      chiave: 'vino',
      frase: "Uso goKlient ogni giorno in cantina e nella nostra frasca, e lo porto anche alle fiere a cui partecipiamo. È utilissimo per salvare in un unico luogo i nuovi contatti e costruire un database da cui mandare facilmente email per ricontattarli o newsletter, in cui informiamo i nostri clienti sulle nostre attività o su iniziative promozionali, con buoni risultati. Molte funzioni dell'app sono nate da quello che mi serviva nel lavoro, e in particolare per mantenere un contatto diretto e continuo con le persone che hanno apprezzato i nostri vini.",
      legame: "Marco è il genero del fondatore di goKlient e collabora allo sviluppo dell'app fin dalla prima versione.",
      foto: {
        src: '/img/testimonianze/vigneti-marco.webp', w: 1000, h: 750,
        alt: "I vigneti di Marco a Faedis in autunno: filari con le foglie gialle, un albero rosso e una collina a terrazze.",
        didascalia: 'I vigneti di Marco, a Faedis.',
      },
      storia: [
        { testo: "Marco produce vino nella cantina Blanc & Ben di Cecchini Marco, a Faedis (UD), e lo vende in Italia e all'estero, a privati, ristoranti ed enoteche." },
        { testo: "goKlient è nato anche grazie a lui. Marco lo usa da quando l'app era ancora in sviluppo e ne ha seguito la crescita con lo sguardo di chi lavora e si relaziona ogni giorno con le persone. Ha individuato che cosa serviva in cantina o in fiera per raccogliere velocemente i dati dei visitatori, che cosa andava migliorato e che cosa mancava. Molte delle funzioni di oggi sono nate dalle sue proposte." },
        { titolo: 'In cantina.', testo: "Marco tiene in goKlient la scheda di ogni cliente, con le note e le scadenze: per esempio chi richiamare per il riordino, le consegne da fissare, le annate da proporre. Anche il listino prezzi sta nell'app, insieme alle offerte commerciali, che si compongono nell'app e si salvano per riutilizzarle in occasioni successive." },
        { titolo: 'In fiera.', testo: "Registra i contatti nuovi, anche fotografando il biglietto da visita. Dopo la fiera manda a ciascuno un'email, che può preparare prima, per ringraziare della visita o ricordare i propri prodotti. A questa può affiancare una newsletter diretta a tutta la clientela." },
        { testo: "Mentre l'app cresce, Marco la usa ogni giorno sul lavoro, in azienda e alle fiere. È il collaudo più severo che si possa avere: se una cosa non va, lui lo dice subito." },
      ],
    },
  ] as {
    nome: string; mestiere: string; zona: string; frase: string; anteprima?: boolean; chiave?: string;
    /** Legame con goKlient (parentela, collaborazione): si mostra sempre, anche in Home. */
    legame?: string;
    /** Racconto lungo: solo nella pagina del mestiere; in Home c'e' il collegamento. */
    /** Foto: solo nella pagina del mestiere. */
    foto?: { src: string; w: number; h: number; alt: string; didascalia: string };
    storia?: { titolo?: string; testo: string }[];
  }[],

  /** Motto: brief "Vicino ai miei clienti", schermata di avvio "Vicino ai tuoi clienti" [da decidere con Eugenio]. */
  motto: 'Vicino ai miei clienti',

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
