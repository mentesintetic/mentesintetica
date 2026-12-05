/**
 * Endereço público do site. Ordem de preferência:
 * 1. NEXT_PUBLIC_SITE_URL (opcional, para forçar outro endereço)
 * 2. Domínio de produção que a Vercel informa automaticamente no build (mentesintetica.ia.br)
 * 3. Domínio oficial
 * Assim a prévia do link (WhatsApp/Instagram) sempre aponta para um endereço que funciona.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://mentesintetica.ia.br")
).replace(/\/+$/, "");
export const SITE_HOST = new URL(SITE_URL).host;

export const WHATSAPP_NUMBER = "5531986431644";
export const WHATSAPP_DISPLAY = "(31) 98643-1644";
export const WHATSAPP_E164 = "+55-31-98643-1644";
export const INSTAGRAM = "@mente.sintetic";
export const INSTAGRAM_URL = "https://www.instagram.com/mente.sintetic/";
export const EMAIL = "mente.sintetic@gmail.com";
export const COURSE_URL = "https://cursos.mentesintetica.ia.br";

/** Mensagens que já chegam escritas no WhatsApp, de acordo com o botão clicado */
export const WA_MESSAGES = {
  geral: "Olá! Vim pelo site da Mente Sintética e quero agendar um diagnóstico gratuito.",
  sites: "Olá! Vim pelo site da Mente Sintética e quero um site para a minha empresa. Podemos conversar?",
  assistentes: "Olá! Vim pelo site da Mente Sintética e quero um assistente de IA para atender meus clientes. Podemos conversar?",
  automacao: "Olá! Vim pelo site da Mente Sintética e quero automatizar tarefas da minha empresa. Podemos conversar?",
  portfolioSite: "Olá! Vi a demonstração da loja virtual no site da Mente Sintética e quero um site assim para o meu negócio.",
  portfolioAssistente: "Olá! Testei a demonstração do assistente de IA no site da Mente Sintética e quero um para a minha empresa.",
  portfolioAutomacao: "Olá! Vi a demonstração de automação no site da Mente Sintética e quero automatizar processos da minha empresa.",
  duvida: "Olá! Vim pelo site da Mente Sintética e tenho uma dúvida:",
  instagram: "Olá! Vim pelo Instagram da Mente Sintética e quero agendar um diagnóstico gratuito.",
} as const;

export function whatsappLink(message: string = WA_MESSAGES.geral) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/**
 * Acompanhamento de visitas e conversões (só carrega com o consentimento do visitante — LGPD).
 * Configure na Vercel em Settings → Environment Variables. Sem nenhuma delas, nada é carregado
 * e o aviso de cookies nem aparece.
 *  - NEXT_PUBLIC_GA_ID            → Google Analytics 4 (ex.: G-ABC123XYZ)
 *  - NEXT_PUBLIC_META_PIXEL_ID    → Pixel da Meta, para anúncios no Instagram/Facebook (só números)
 *  - NEXT_PUBLIC_VERCEL_ANALYTICS → "1" para usar o Vercel Web Analytics (ative também no painel da Vercel)
 * Os formatos são validados para impedir que um valor errado injete código na página.
 */
const gaId = (process.env.NEXT_PUBLIC_GA_ID ?? "").trim();
const metaPixelId = (process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "").trim();
export const ANALYTICS = {
  gaId: /^G-[A-Z0-9]{4,20}$/.test(gaId) ? gaId : "",
  metaPixelId: /^\d{5,20}$/.test(metaPixelId) ? metaPixelId : "",
  vercel: process.env.NEXT_PUBLIC_VERCEL_ANALYTICS === "1",
};
/** Categorias que exigem consentimento */
export const HAS_ANALYTICS = Boolean(ANALYTICS.gaId || ANALYTICS.vercel);
export const HAS_MARKETING = Boolean(ANALYTICS.metaPixelId);
export const TRACKING_ENABLED = HAS_ANALYTICS || HAS_MARKETING;

/** Data da última revisão da Política de Privacidade */
export const PRIVACY_UPDATED_AT = "28 de novembro de 2026";
