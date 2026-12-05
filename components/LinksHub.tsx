"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowUpRight, GraduationCap, Globe, Instagram, Mail } from "lucide-react";
import Image from "next/image";
import { useEffect, useState, type CSSProperties, type ComponentType } from "react";
import { LogoMark } from "./Logo";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { COURSE_URL, EMAIL, INSTAGRAM, INSTAGRAM_URL, WA_MESSAGES, whatsappLink } from "@/lib/site";
import { track } from "@/lib/analytics";

/** Página de links para a bio do Instagram (no lugar do Linktree) */
const UTM = "utm_source=instagram&utm_medium=social&utm_campaign=links";

type LinkItem = { id: string; href: string; title: string; sub: string; icon: ComponentType<{ className?: string }>; primary?: boolean };

const links: LinkItem[] = [
  { id: "whatsapp", href: whatsappLink(WA_MESSAGES.instagram), title: "Diagnóstico gratuito no WhatsApp", sub: "Fale com quem desenvolve", icon: WhatsAppIcon, primary: true },
  { id: "site", href: `/?${UTM}&utm_content=site`, title: "Conheça a Mente Sintética", sub: "Sites, IA e automação para empresas", icon: Globe },
  { id: "curso", href: `${COURSE_URL}/?${UTM}&utm_content=curso`, title: "Curso: landing page com IA", sub: "Para iniciantes · crie sua primeira página", icon: GraduationCap },
  { id: "email", href: `mailto:${EMAIL}?subject=${encodeURIComponent("Contato pelo Instagram")}`, title: "Enviar um e-mail", sub: EMAIL, icon: Mail },
];

type Fly = { id: number; left: number; size: number; rise: number; delay: number; sway: number; swayDur: number; blink: number; blinkDelay: number; dim: boolean };

/**
 * Vagalumes subindo e voando pela tela. Só CSS (transform e opacidade), então roda leve no celular.
 * Gerados depois de abrir a página (sorteio diferente a cada visita); some para quem pede "reduzir movimento".
 */
function Fireflies() {
  const [flies, setFlies] = useState<Fly[]>([]);
  useEffect(() => {
    const n = window.innerWidth < 640 ? 20 : 32;
    const r = (a: number, b: number) => a + Math.random() * (b - a);
    setFlies(
      Array.from({ length: n }, (_, id) => {
        const far = Math.random() < 0.45; // os "de longe" são menores, mais lentos e mais fracos
        return {
          id,
          left: r(2, 98),
          size: far ? r(10, 15) : r(16, 26),
          rise: far ? r(22, 34) : r(13, 22),
          delay: -r(0, 34),
          sway: r(14, 46),
          swayDur: r(2.6, 6),
          blink: r(1.6, 4.2),
          blinkDelay: -r(0, 4),
          dim: far,
        };
      })
    );
  }, []);

  return (
    <div aria-hidden className="fireflies">
      {flies.map((f) => (
        <span key={f.id} className="ff-rise" style={{ left: `${f.left}%`, animationDuration: `${f.rise}s`, animationDelay: `${f.delay}s` }}>
          <span className="ff-sway" style={{ ["--sway" as string]: `${f.sway}px`, animationDuration: `${f.swayDur}s`, animationDelay: `${f.blinkDelay}s` } as CSSProperties}>
            <span
              className="ff-glow"
              style={{ width: f.size, height: f.size, animationDuration: `${f.blink}s`, animationDelay: `${f.blinkDelay}s`, ["--peak" as string]: f.dim ? "0.55" : "1" } as CSSProperties}
            />
          </span>
        </span>
      ))}
    </div>
  );
}

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } } };
const item: Variants = { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } } };

export function LinksHub() {
  return (
    <main id="conteudo" className="relative flex min-h-[100dvh] justify-center overflow-hidden px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-9 sm:pt-14">
      <div aria-hidden className="bg-grid absolute inset-0" />
      <div aria-hidden className="glow absolute left-1/2 top-[-120px] h-[520px] w-[720px] max-w-[180vw] -translate-x-1/2 [--g:.3]" />
      <Fireflies />

      <motion.div variants={container} initial="hidden" animate="show" className="relative w-full max-w-md">
        {/* perfil */}
        <motion.div variants={item} className="flex flex-col items-center text-center">
          <div className="relative">
            <div aria-hidden className="absolute -inset-[3px] rounded-full bg-[conic-gradient(from_180deg,#F5A70F,#F2D49B,#F5A70F,#141311,#F5A70F)]" />
            <div className="relative h-24 w-24 overflow-hidden rounded-full border-4 border-ink bg-graphite sm:h-28 sm:w-28">
              <Image src="/fundador.webp" alt="Fundador da Mente Sintética" width={224} height={224} priority className="h-full w-full object-cover object-top" />
            </div>
            <span className="absolute -bottom-1 -right-1 grid h-9 w-9 place-items-center rounded-full border-4 border-ink bg-graphite">
              <LogoMark size={14} />
            </span>
          </div>
          <h1 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-ice">
            Mente <span className="text-brand">Sintética</span>
          </h1>
          <p className="mt-1 font-mono text-xs text-muted">{INSTAGRAM}</p>
          <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-ice/80">Sites, assistentes de IA e automação para empresas. Diagnóstico gratuito 👇</p>
        </motion.div>

        {/* links */}
        <nav aria-label="Links da Mente Sintética" className="mt-6 sm:mt-8">
          <ul className="space-y-2.5 sm:space-y-3">
            {links.map((l) => (
              <motion.li key={l.id} variants={item}>
                <motion.a
                  href={l.href}
                  data-track={`links_${l.id}`}
                  onClick={() => track("links_click", { destino: l.id })}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className={`group relative flex items-center gap-3.5 overflow-hidden rounded-2xl border px-4 py-3.5 transition-colors sm:gap-4 sm:py-4 ${
                    l.primary
                      ? "border-brand bg-brand text-ink shadow-[0_12px_40px_-14px_rgba(245,167,15,0.8)] hover:bg-[#ffb52e]"
                      : "border-line bg-graphite/90 text-ice backdrop-blur hover:border-brand/60"
                  }`}
                >
                  {/* feixe de luz ao passar o mouse */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 group-hover:animate-shimmer group-hover:opacity-100"
                  />
                  <span className={`relative grid h-11 w-11 shrink-0 place-items-center rounded-xl ${l.primary ? "bg-ink/10" : "bg-brand/10 text-brand"}`}>
                    <l.icon className="h-5 w-5" />
                  </span>
                  <span className="relative min-w-0 flex-1">
                    <span className="block font-display text-[15px] font-bold leading-snug">{l.title}</span>
                    <span className={`mt-0.5 block break-words text-xs leading-snug ${l.primary ? "text-ink/70" : "text-muted"}`}>{l.sub}</span>
                  </span>
                  <ArrowUpRight className={`relative h-5 w-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${l.primary ? "" : "text-muted"}`} aria-hidden />
                </motion.a>
              </motion.li>
            ))}
          </ul>
        </nav>

        {/* ícones */}
        <motion.div variants={item} className="mt-6 flex justify-center gap-3 sm:mt-8">
          {[
            { href: INSTAGRAM_URL, label: "Instagram", icon: Instagram, id: "instagram" },
            { href: whatsappLink(WA_MESSAGES.instagram), label: "WhatsApp", icon: WhatsAppIcon, id: "whatsapp_icone" },
            { href: `mailto:${EMAIL}`, label: "E-mail", icon: Mail, id: "email_icone" },
          ].map((s) => (
            <a
              key={s.id}
              href={s.href}
              aria-label={s.label}
              data-track={`links_${s.id}`}
              onClick={() => track("links_click", { destino: s.id })}
              className="grid h-11 w-11 place-items-center rounded-full border border-line bg-graphite text-ice transition-colors hover:border-brand/60 hover:text-brand"
            >
              <s.icon className="h-5 w-5" />
            </a>
          ))}
        </motion.div>

        <motion.p variants={item} className="mt-5 text-center font-mono text-[11px] text-muted sm:mt-8">
          © {new Date().getFullYear()} Mente Sintética ·{" "}
          <a href="/privacidade" className="inline-block px-1 py-3 underline-offset-2 hover:text-ice hover:underline">
            Privacidade
          </a>
        </motion.p>
      </motion.div>
    </main>
  );
}
