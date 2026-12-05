"use client";

/**
 * Consentimento (LGPD) e envio de eventos.
 * Nada é enviado a ferramentas de terceiros sem o "sim" do visitante.
 * Eventos usados no site (marque os dois primeiros como "evento principal/conversão" no GA4):
 *  - whatsapp_click  { cta_location }  → clique em qualquer botão de WhatsApp
 *  - generate_lead   { servico }       → envio do formulário de contato (abre o WhatsApp)
 *  - instagram_click, simulator_run, calculator_use, portfolio_tab, portfolio_chapter,
 *    assistant_demo, automation_demo_run, service_details, process_step, faq_open
 * Nenhum evento leva nome, telefone ou texto digitado pelo visitante.
 */

export type ConsentState = { analytics: boolean; marketing: boolean; ts: number };

const KEY = "ms-consent-v1";
export const CONSENT_EVENT = "ms:consent";
export const OPEN_CONSENT_EVENT = "ms:open-consent";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export function getConsent(): ConsentState | null {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const v = JSON.parse(raw) as Partial<ConsentState>;
    if (typeof v.analytics !== "boolean" || typeof v.marketing !== "boolean") return null;
    return { analytics: v.analytics, marketing: v.marketing, ts: Number(v.ts) || 0 };
  } catch {
    return null;
  }
}

export function setConsent(choice: { analytics: boolean; marketing: boolean }) {
  const prev = getConsent();
  const next: ConsentState = { ...choice, ts: Date.now() };
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* navegação privada: vale só para esta visita */
  }
  window.dispatchEvent(new CustomEvent<ConsentState>(CONSENT_EVENT, { detail: next }));

  // Revogou algo que estava permitido: avisa as ferramentas, apaga os cookies delas e recarrega
  const revoked = (prev?.analytics && !next.analytics) || (prev?.marketing && !next.marketing);
  if (revoked) {
    window.gtag?.("consent", "update", { analytics_storage: next.analytics ? "granted" : "denied" });
    if (!next.marketing) window.fbq?.("consent", "revoke");
    clearTrackingCookies();
    window.location.reload();
  }
}

export function openConsentPreferences() {
  window.dispatchEvent(new Event(OPEN_CONSENT_EVENT));
}

function clearTrackingCookies() {
  const names = document.cookie.split(";").map((c) => c.split("=")[0].trim());
  const host = window.location.hostname;
  const domains = ["", host, `.${host}`, `.${host.split(".").slice(-2).join(".")}`];
  for (const n of names) {
    if (!/^(_ga|_gid|_gat|_fbp|_fbc)/.test(n)) continue;
    for (const d of domains) document.cookie = `${n}=; Max-Age=0; path=/${d ? `; domain=${d}` : ""}`;
  }
}

type Params = Record<string, string | number | boolean | undefined>;

const META_EVENTS: Record<string, string> = { whatsapp_click: "Contact", generate_lead: "Lead" };

export function track(event: string, params: Params = {}) {
  if (typeof window === "undefined") return;
  const c = getConsent();
  if (!c) return;
  if (c.analytics) window.gtag?.("event", event, params);
  if (c.marketing && META_EVENTS[event]) window.fbq?.("track", META_EVENTS[event], params);
}
