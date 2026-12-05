import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/FinalCTA";
import { GlowButton } from "@/components/GlowButton";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export const metadata: Metadata = { title: "Página não encontrada", robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="conteudo" className="relative flex min-h-[80vh] items-center justify-center overflow-hidden px-4 pb-20 pt-36 text-center">
        <div aria-hidden className="bg-grid absolute inset-0" />
        <div aria-hidden className="absolute left-1/2 top-0 h-[480px] w-[800px] max-w-[160vw] -translate-x-1/2 glow [--g:.22]" />
        <div className="relative">
          <p className="font-mono text-sm text-brand">erro 404</p>
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-ice sm:text-6xl">
            Esta página <em className="italic text-brand">não existe.</em>
          </h1>
          <p className="mx-auto mt-5 max-w-md text-lg text-muted">O link pode estar errado ou a página mudou de lugar. Volte para o início ou fale direto com a gente.</p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <GlowButton href="/" external={false} variant="ghost" size="lg">
              Voltar ao início
            </GlowButton>
            <GlowButton size="lg" track="pagina_404">
              <WhatsAppIcon /> Falar no WhatsApp
            </GlowButton>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
