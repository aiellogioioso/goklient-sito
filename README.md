# Sito goKlient – prototipo

Sito statico fatto con [Astro](https://astro.build). I testi vengono dal brief di Eugenio
(`../goKlient_Brief_Sito_Giovanni.docx`, versione del 02/11/2026).

## Come si usa

```bash
npm install        # la prima volta
npm run dev        # anteprima su http://localhost:4321
npm run build      # sito finito nella cartella dist/
```

La cartella è su iCloud: `node_modules`, `dist` e `.astro` sono esclusi dalla sincronizzazione con un attributo
di sistema (il trucco del collegamento `.nosync` non ha retto: iCloud lo ha sostituito con una cartella vera).
Su un altro Mac, prima di `npm install`:

```bash
for d in node_modules dist .astro; do mkdir -p $d && xattr -w 'com.apple.fileprovider.ignore#P' 1 $d; done
```

## Dove sono le cose

| Che cosa | Dove |
| --- | --- |
| Interruttori (Windows, Google Play, manuale, dati società, prezzi, motto, email) | `src/config.ts` |
| Colori, caratteri, classi comuni | `src/styles/global.css` |
| Intestazione, piè di pagina, blocco "Hai una domanda?" | `src/components/`, `src/layouts/Base.astro` |
| I 25 mestieri (testi, esempi dall'app, titoli per Google) | `src/data/mestieri.ts` |
| Le domande frequenti | `src/data/faq.ts` |
| Pagine | `src/pages/` (una pagina modello `mestieri/[slug].astro` genera le 25 pagine di settore) |
| Immagini | `public/img/` |

Indirizzi fissi già dati a Google Play, da non cambiare: `/privacy`, `/elimina-account`, `/condizioni`.

## Anteprima e lancio

- A volte Netlify costruisce l'anteprima di una PR dal commit precedente e la dà per riuscita: dopo un push apri una pagina
  e controlla che la modifica ci sia davvero.
- Finché `config.anteprima` è `true` nessuna pagina va su Google: meta robots `noindex` in ogni pagina, `robots.txt`
  che blocca tutto e, scritto dalla build, il file `dist/_headers` con `X-Robots-Tag: noindex, nofollow`
  (vedi `astro.config.mjs`). Sulle anteprime delle PR Netlify aggiunge anche un suo `noindex`.
- **Al lancio su goklient.app** basta mettere `anteprima: false` in `src/config.ts`: spariscono il `noindex` e il file
  `_headers`, e `robots.txt` indica la mappa del sito `sitemap.xml` (generata da `src/pages/sitemap.xml.ts`).
  Poi, lo stesso giorno:
  1. `curl -I https://www.goklient.app/` non deve mostrare `X-Robots-Tag`, e `/robots.txt` deve dire `Allow: /`
     (vale anche per i motori con l'intelligenza artificiale, come ChatGPT: non serve altro, nemmeno `llms.txt`);
  2. Google Search Console: aggiungere la proprietà "Dominio" `goklient.app` (si conferma con un record TXT nei DNS),
     inviare `https://www.goklient.app/sitemap.xml` e chiedere l'indicizzazione della Home e di `/mestieri`;
  3. Bing Webmaster Tools: importare il sito da Search Console.
- La pagina Scarica, i pulsanti e la domanda "Come installo goKlient" cambiano da soli (`src/distribuzione.ts`):
  con `config.googlePlay: true` **e** `config.googlePlayUrl` compilato mandano a Google Play; altrimenti, se il file di
  `config.apk.url` esiste in `public/`, propongono il file; altrimenti dicono che l'app arriverà su Google Play.
- Cache (`netlify.toml`): `/_astro/*` per un anno, perché i nomi hanno l'impronta; `/img/*` per un giorno. Chi
  sostituisce un'immagine tenendo lo stesso nome la vede aggiornata entro un giorno: per vederla subito, cambiare nome.
- `public/og.png` è l'immagine che compare quando si condivide un link (WhatsApp, Facebook): 1200×630.

## Regole dei testi (dal brief)

- I testi del brief si possono **accorciare**, ma non si aggiungono funzioni, numeri o promesse che non ci sono.
- La parola **"errore"** non si usa mai. La parola **"CRM"** solo nel `title` e nella `description` delle pagine.
- I concorrenti non si nominano. Nessun numero di utenti, nessuna recensione inventata.
- Windows: sempre "Arriverà presto anche la versione per Windows", senza data. Usare `config.windowsDisponibile`
  e `testoWindows` / `rigaRequisiti` da `src/config.ts`, mai il testo scritto a mano.
- Cloud: **non** scrivere che i dati sono "cifrati con la tua chiave" o "cifrati sull'apparecchio prima dell'invio".
- Telefono prima di tutto: in alto il testo "Breve", sotto i dettagli ("Completo"). Caratteri grandi, pulsanti larghi.
- Un'azione principale per pagina: **Scarica goKlient** (porta a `/scarica`).
  Finché l'app non si può scaricare, `etichetta()` in `src/distribuzione.ts` fa dire a questi pulsanti "Presto su Google Play":
  un pulsante nuovo verso `/scarica` deve usarla, senza scrivere "Scarica" a mano.
- Le parti tra parentesi quadre del brief ([...]) sono segnaposto: si mostrano con la classe `.placeholder`.

## Componenti

- `Base.astro` – layout: `<Base title="..." description="...">`. Aggiunge da solo intestazione, blocco finale e piè di pagina.
- `PhoneFrame.astro` – cornice neutra per una schermata: `<PhoneFrame src="/img/schermate/p2-evento-preventivo.webp" alt="..." />`: misure e colori li legge dal file, e aggiunge `?v=` così il browser non mostra una versione vecchia (`src/schermate.ts`).
  I telefoni del sito sono **tutti uguali**: stessa cornice, stessa larghezza (`--telefono` in `global.css`), schermata sempre
  700×1330 (la build si ferma se il formato è un altro). Un ritaglio più corto si mostra senza telefono attorno
  (`cornice: false` nelle domande frequenti). Prima di mettere una schermata nel repo: via la barra dei pulsanti di Android,
  le righe a metà, le strisce chiare e i doppi contorni ai lati e sotto la barra verde; niente schermate mezze vuote.
- `PhoneStack.astro` – telefono fermo con più schermate (Home, "Cinque cose", solo da computer). Stessa cornice di
  `PhoneFrame.astro`: se cambia una, cambia l'altra.
- `DownloadButtons.astro` – pulsante Scarica (APK oggi, Google Play domani) + riga dei requisiti. Prop `secondary={{href, label}}`.
  Un solo pulsante pieno nel contenuto di ogni pagina: dal secondo in poi `pieno={false}` (solo contorno).
- `Icon.astro` – icone a linea: clienti, scadenze, ordini, preventivi, email, offline, sync, lucchetto, copia, telefono,
  tablet, computer, scarica, aiuto, testo, mestiere, demo, freccia, spunta, libro, video, persona, cestino.
- `Logo.astro` – logo orizzontale provvisorio (icona + scritta).

Classi CSS comuni (in `global.css`): `container`, `container--narrow`, `section`, `section--tight`, `section--alt`,
`section--brand`, `section-head`, `section-head--center`, `eyebrow`, `lead`, `muted`, `small`, `grid grid-2|grid-3|grid-4`,
`split`, `split--reverse`, `stack`, `card`, `icon-dot`, `note`, `badge`, `checks`, `crosses`, `btn btn--primary|btn--ghost|btn--small`,
`btn-row`, `faq` (con `<details><summary>…</summary><div>…</div></details>`), `table-wrap`, `placeholder`.

## Stile (allineato all'app "Liquid Glass", 22/12/2026)

- Colori, raggi, ombre, pesi e luce di fondo sono variabili in cima a `global.css`: nelle pagine si usano quelle, mai
  un colore o un `font-weight: 800` scritto a mano. Un solo accento, il turchese; il resto è neutro.
- Titoli e pulsanti in Manrope (`--font-title`, come nell'app), testi nel carattere di sistema (`--font`).
- `--surface` e `--surface-2` sono **traslucidi**: dove sotto passa del testo serve `--surface-solid`.
- `--glow` ha già dentro una grana leggerissima (`img/grana-*.png`): senza, le sfumature mostrano anelli concentrici.
  Se un riquadro con `--glow` ha un bordo traslucido, aggiungi `background-origin: border-box`.
- Lo spazio sotto l'intestazione per ancore e tasto Tab è `scroll-padding-top` su `html`: niente `scroll-margin-top`.
- Soglie delle griglie in `em`, non in px: coi caratteri ingranditi dal browser le colonne diminuiscono e i testi restano interi.
- Astro toglie lo spazio fra un a capo e un tag (`testo` a capo `<a>`): si scrive `{' '}` a fine riga.
- `backdrop-filter` solo nella barra in alto. Le schede stanno su una sfumatura: la sfocatura non si vedrebbe.

## Movimento (26/12/2026)

- Solo in risposta a un gesto, sotto i 0,45 secondi. Niente apertura animata, testi che compaiono scorrendo, parallasse o librerie.
- Ogni movimento nuovo sta dentro `@media (prefers-reduced-motion: no-preference)`: la regola `reduce` di `global.css` non
  ferma `::view-transition` né `::details-content`.
- Passaggio fra le pagine, altezze animate e rimpicciolimenti solo con `(hover: hover) and (pointer: fine)`: su un Android vero
  (Honor di Eugenio) andavano a scatti. Al tocco restano solo dissolvenze corte.
- Il passaggio fra le pagine si accende in linea in `Base.astro`: solo nel CSS esterno a volte il browser lo salta.
  `view-transition-name` va su `.site-header__bar`, mai su `.site-header`, che perderebbe la sfocatura.
- Lo stemma vola da `.tile` e `.tessera` all'immagine `#stemma` della pagina del mestiere.

## Immagini disponibili (`public/img/`)

Nel sito si mettono solo i WebP: dalle cartelle `schermate/` e `lettere/` la build ricava da sola le versioni AVIF, più leggere
e in due larghezze (`src/leggere.ts`), e il browser sceglie. Il WebP resta la riserva per i browser vecchi.

Schermate (`schermate/`, 700×1330 quelle dentro un telefono, barra di stato e pulsanti di Android già tolti; gli originali interi sono nella storia di git prima del 22/12/2026):

| File | Altezza | Che cosa mostra | Stato |
| --- | --- | --- | --- |
| `p1-mia-azienda.webp` | 1407 | Altro > La mia azienda (parte bassa: IVA, frase, condizioni) | definitiva |
| `p2-evento-preventivo.webp` | 1330 | Evento con 2 prodotti, pulsanti "Prodotto +" e "Preventivo" | definitiva |
| `p3-foglio-bozza.webp` | 1330 | Preventivo in bozza con intestazione dell'azienda inventata | definitiva |
| `p4-preventivo-numerato.webp` | 1330 | Preventivo numerato 2026/021 | definitiva |
| `p4b-revisione.webp` | 1330 | Revisione con la lettera (2026/017a) | definitiva |
| `p5-elenco-preventivi.webp` | 1065 | Altro > Preventivi | definitiva |
| `p6-contatti-badge.webp` | 1330 | Lista contatti con le "P" | definitiva |
| `f16-esportazione.webp` | 1330 | Gestione archivi > Esportazione | definitiva |
| `f16b-avviso-copia.webp` | 1330 | Avviso "portala anche fuori" | definitiva |
| `e1-elimina-account.webp` | 485 | Comando "Elimina account goKlient" (solo la scheda, senza cornice) | definitiva |
| `h1-home-provvisoria.webp` | 1488 | Home chiara | PROVVISORIA (versione con R, numeri di prova) |
| `h1-home-demo.webp` | 1330 | Home chiara dai contatori in giù, archivio della dimostrazione | PROVVISORIA |
| `h1-contatti-demo.webp` | 1330 | Lista contatti della dimostrazione, filtri interi | definitiva (beta 4.4.31) |
| `h13-home-scura-provvisoria.webp` | 1488 | Home scura | PROVVISORIA |
| `f1-scelta-tipologia.webp` | 1330 | "Scegli i tuoi tipi" | definitiva (beta 4.4.32) |
| `f1-scelta-mestieri.webp` | 1488 | Scelta del mestiere | non usarla: elenco a metà scorrimento |
| `f12-destinatari.webp` | 790 | Email, passo 1: i quattro modi di scegliere i destinatari | provvisoria pulita |
| `f6-importazione.webp` | 1330 | Importazione (rubrica, Excel, biglietto) | definitiva (beta 4.4.31) |
| `f20-aspetto.webp` | 1330 | Menu dell'aspetto (tre tinte) | definitiva (beta 4.4.31) |
| `azzera-archivi.webp` | 1330 | Azzera archivi | definitiva (beta 4.4.31) |
| `f4-citta-estera.webp` | 1336 | Città estera compilata da sola | provvisoria pulita |
| `h8-demo-mestieri.webp` | 1330 | Dimostrazione: griglia dei mestieri, categoria "Negozi e laboratori" aperta | definitiva (beta 4.4.32, 28 mestieri) |
| `h12-demo-due-mestieri.webp` | 1488 | Dimostrazione: due mestieri scelti | non usarla: prima fila di tessere tagliata |

**Schermate composte** (22/12/2026, decisione di Giovanni): completate con parti vere di altre schermate dell'app, in attesa delle
catture nuove a tutto schermo. Vanno sostituite appena arrivano. Restano composte, in attesa di
una PR a parte con le catture nuove:

- `p6-contatti-badge`: ultime due righe, comandi e barra in basso da `h1-contatti-demo`.
- `p4b-revisione`: tolta la riga di testo a metà; tabella da `p2-evento-preventivo`, col totale della revisione.
- `h1-home-demo`: scheda "Le tue email" e barra in basso da `h1-home-provvisoria`.

Mestieri: `mestieri/<chiave>.svg` (stemma del mestiere, 25, per le tessere) e, come immagine di apertura di ogni
pagina di mestiere, la lettera vera della demo `lettere/<chiave>.webp` (1000×1395, 25, con la foto del mestiere
dentro; decisione di Eugenio del 19/11/2026). Le lettere le prepara la sessione dell'app (repository dell'app,
`_docs/_img_settori/lettere_sito/`, script `_docs/gen_lettere_sito.py`). Da rigenerare: in quasi tutte
lo stemma è allargato in modo diverso (molto in sport, estetica, vivai e stampa; giusto in casa). Crediti delle foto in
[CREDITI_FOTO.md](CREDITI_FOTO.md). I disegni `scene/<chiave>.svg` restano come ripiego. Chiavi: agente, aceto, agri, auto, birra,
caffe, ceramica, conserve, distilleria, dolci, elettricisti, erbe, fiori, formaggi, impianti, legno, miele, olio, pesca,
salumi, sport, stampa, verde, vino, vivai.

Foto e loghi della cantina Cecchini (`../goKlient_immagini_per_Giovanni/1_marchio/`): autorizzati (Marco Cecchini è
di famiglia), ma sono piccoli e tutti sul vino: semmai solo nella pagina del vino o come futura testimonianza.

**Non usare**: foto senza una riga in [CREDITI_FOTO.md](CREDITI_FOTO.md) con il link alla fonte aperto e la licenza gratuita verificata (non Unsplash+); le schermate con email o dati che sembrano veri.

## Ancora da fare prima della pubblicazione

Vedi il documento "Sito goKlient: domande per Eugenio": pagine legali, dati della società, prezzo annuale,
schermate da rifare (Home, contatti, scadenziario, passi di installazione), logo definitivo, immagine di condivisione.
