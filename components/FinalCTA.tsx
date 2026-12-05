import { ArrowRight, Instagram } from "lucide-react";
import { GlowButton } from "./GlowButton";
import { Logo } from "./Logo";
import { Heading, Reveal } from "./Reveal";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { ContactForm } from "./ContactForm";
import { CookiePreferencesLink } from "./CookiePreferencesLink";
import { INSTAGRAM, INSTAGRAM_URL, SITE_HOST, TRACKING_ENABLED, WHATSAPP_DISPLAY, whatsappLink } from "@/lib/site";

export function FinalCTA() {
  return (
    <section id="contato" aria-labelledby="contato-titulo" className="px-4 pb-24 sm:pb-32">
      <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-brand/40 bg-gradient-to-br from-brand/25 via-graphite to-ink px-5 py-14 sm:px-12 sm:py-20">
        <div aria-hidden className="bg-grid absolute inset-0 opacity-60" />
        <div aria-hidden className="absolute left-1/2 top-0 h-64 w-[600px] -translate-x-1/2 glow [--g:.4]" />
        <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
          <div className="text-center lg:text-left">
            <Heading id="contato-titulo" className="text-4xl sm:text-5xl lg:text-[3.4rem] lg:leading-[1.05]" text="Sua equipe merece trabalhar no que *importa.*" />
            <p className="mx-auto mt-6 max-w-xl text-lg text-ice/80 lg:mx-0">
              Agende seu diagnóstico gratuito. Em uma conversa, mostramos o que dá para melhorar na sua empresa com um site, um assistente de IA ou uma automação — e você decide se quer seguir.
            </p>
            <ul className="mx-auto mt-6 max-w-md space-y-2 text-left text-sm text-ice/85 lg:mx-0">
              {["Diagnóstico gratuito e sem compromisso", "Proposta por escrito antes de começar", "Atendimento direto com quem desenvolve"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand/20 text-[11px] text-brand" aria-hidden>
                    ✓
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col items-center gap-3 lg:items-start">
              <GlowButton size="lg" track="cta_final">
                <WhatsAppIcon /> Chamar no WhatsApp <ArrowRight className="h-5 w-5" aria-hidden />
              </GlowButton>
              <p className="font-mono text-xs text-muted">{WHATSAPP_DISPLAY} · sem compromisso</p>
            </div>
          </div>
          <ContactForm />
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line px-4 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 text-sm text-muted md:flex-row">
        <Logo size={22} />
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" data-track="rodape" className="flex items-center gap-1.5 hover:text-ice">
            <WhatsAppIcon className="h-4 w-4" /> {WHATSAPP_DISPLAY}
            <span className="sr-only"> (WhatsApp, abre em nova aba)</span>
          </a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" data-track="rodape" className="flex items-center gap-1.5 hover:text-ice">
            <Instagram className="h-4 w-4" aria-hidden /> {INSTAGRAM}
            <span className="sr-only"> (Instagram, abre em nova aba)</span>
          </a>
          <a href="/privacidade" className="hover:text-ice">
            Política de privacidade
          </a>
          {TRACKING_ENABLED && <CookiePreferencesLink />}
        </div>
        <p className="text-center">
          © {year} Mente Sintética — {SITE_HOST}
        </p>
      </div>
    </footer>
  );
}
