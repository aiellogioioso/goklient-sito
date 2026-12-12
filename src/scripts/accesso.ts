// Accesso goKlient dal browser e chiamate a /api/abbonamento (note 93, 96 e 97 della sessione dell'app).
// L'accesso usa il reindirizzamento (non la finestra a parte), che funziona anche sul telefono.
import { PublicClientApplication, InteractionRequiredAuthError, type AccountInfo } from '@azure/msal-browser';

export interface ConfigAccesso {
  clientId: string;
  authority: string;
  knownAuthorities: string[];
  scope: string;
  api: string;
}

export interface Risposta {
  http: number;
  status?: string;
  code?: string;
  messaggio?: string;
  campo?: string;
  url?: string;
  [k: string]: unknown;
}

export class Accesso {
  private app: PublicClientApplication;
  private cfg: ConfigAccesso;
  account: AccountInfo | null = null;

  constructor(cfg: ConfigAccesso) {
    this.cfg = cfg;
    // L'indirizzo di ritorno registrato in Entra e' la pagina stessa, senza barra finale e senza parametri.
    const ritorno = window.location.origin + window.location.pathname.replace(/\/$/, '').replace(/\.html$/, '');
    this.app = new PublicClientApplication({
      auth: {
        clientId: cfg.clientId,
        authority: cfg.authority,
        knownAuthorities: cfg.knownAuthorities,
        redirectUri: ritorno,
        postLogoutRedirectUri: ritorno,
      },
      cache: { cacheLocation: 'sessionStorage' },
    });
  }

  /** Da chiamare all'apertura della pagina: chiude un accesso appena tornato da Entra. */
  async avvia(): Promise<AccountInfo | null> {
    await this.app.initialize();
    const ritorno = await this.app.handleRedirectPromise();
    this.account = ritorno?.account ?? this.app.getAllAccounts()[0] ?? null;
    if (this.account) this.app.setActiveAccount(this.account);
    return this.account;
  }

  entra(): Promise<void> {
    return this.app.loginRedirect({ scopes: [this.cfg.scope], prompt: 'select_account' });
  }

  esci(): Promise<void> {
    return this.app.logoutRedirect({ account: this.account ?? undefined });
  }

  private async token(): Promise<string> {
    if (!this.account) throw new Error('nessun accesso');
    try {
      const r = await this.app.acquireTokenSilent({ scopes: [this.cfg.scope], account: this.account });
      return r.accessToken;
    } catch (e) {
      if (e instanceof InteractionRequiredAuthError) {
        await this.app.acquireTokenRedirect({ scopes: [this.cfg.scope], account: this.account });
      }
      throw e;
    }
  }

  /** POST a /api/abbonamento. Non lancia mai: torna sempre una Risposta con il codice HTTP. */
  async chiama(corpo: Record<string, unknown>): Promise<Risposta> {
    let tk: string;
    try {
      tk = await this.token();
    } catch {
      return { http: 401 };
    }
    try {
      const r = await fetch(this.cfg.api, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${tk}` },
        body: JSON.stringify(corpo),
      });
      let dati: Record<string, unknown> = {};
      try { dati = await r.json(); } catch { /* corpo vuoto (404) */ }
      return { http: r.status, ...dati };
    } catch {
      return { http: 0 };
    }
  }
}

/** Messaggio da mostrare per le risposte che il server non accompagna con un testo pronto. */
export function messaggioPer(r: Risposta): string {
  if (r.messaggio) return r.messaggio;
  if (r.http === 401) return 'Il tuo accesso è scaduto: entra di nuovo con il tuo account goKlient.';
  if (r.http === 410) return "Questo account è in eliminazione: per riattivarlo usa l'app o scrivi all'assistenza.";
  if (r.http === 0) return 'Non riusciamo a raggiungere goKlient. Controlla il collegamento e riprova.';
  if (r.http === 404) return "L'acquisto per ora non è attivo. Riprova più tardi o scrivi all'assistenza.";
  return 'Il servizio non risponde in questo momento. Riprova fra qualche minuto.';
}
