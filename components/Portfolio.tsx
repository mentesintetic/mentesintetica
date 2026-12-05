"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Bot, Clapperboard, Filter, Layers, LayoutTemplate, MousePointerClick, Pause, Play, ShoppingBag, Smartphone, Sparkles, Workflow } from "lucide-react";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { GlowButton } from "./GlowButton";
import { Heading, Reveal, SectionTag } from "./Reveal";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { WA_MESSAGES, whatsappLink } from "@/lib/site";
import { track } from "@/lib/analytics";

// As demonstrações interativas carregam à parte, para não pesar a abertura do site
const AssistantDemo = dynamic(() => import("./AssistantDemo").then((m) => m.AssistantDemo), {
  ssr: false,
  loading: () => <div className="h-[520px] rounded-3xl border border-line bg-ink" />,
});
const AutomationDemo = dynamic(() => import("./AutomationDemo").then((m) => m.AutomationDemo), {
  ssr: false,
  loading: () => <div className="h-[420px] rounded-3xl border border-line bg-ink" />,
});

const tabs = [
  { id: "site", label: "Criação de site", sub: "Loja virtual", icon: LayoutTemplate },
  { id: "assistente", label: "Assistente de IA", sub: "Atendimento", icon: Bot },
  { id: "automacao", label: "Automação", sub: "Fluxo de pedidos", icon: Workflow },
] as const;
type TabId = (typeof tabs)[number]["id"];

/** Moldura de navegador usada nas demonstrações */
export function BrowserFrame({ url, label, children }: { url: string; label: string; children: ReactNode }) {
  return (
    <div className="relative">
      <div aria-hidden className="glow absolute -inset-x-10 -inset-y-16 [--g:.22]" />
      <div className="relative overflow-hidden rounded-[1.6rem] border border-white/10 bg-graphite shadow-[0_40px_100px_-30px_rgba(0,0,0,0.9)]">
        <div className="flex items-center gap-2 border-b border-line bg-ink/80 px-4 py-3">
          <span aria-hidden className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span aria-hidden className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span aria-hidden className="h-3 w-3 rounded-full bg-[#28c840]" />
          <div className="mx-auto flex max-w-xs flex-1 items-center justify-center gap-2 truncate rounded-lg bg-white/5 px-3 py-1.5 font-mono text-[11px] text-muted">
            <span aria-hidden className="text-emerald-400">●</span> {url}
          </div>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-brand sm:block">{label}</span>
        </div>
        {children}
      </div>
    </div>
  );
}

/** Inovações mostradas no vídeo (segundo em que cada uma começa) */
const chapters = [
  { t: 0, label: "Abertura cinematográfica", icon: Clapperboard },
  { t: 9.2, label: "Compra rápida", icon: MousePointerClick },
  { t: 13.8, label: "Sacola inteligente", icon: ShoppingBag },
  { t: 23.4, label: "Filtros instantâneos", icon: Filter },
  { t: 29.4, label: "Provador com IA", icon: Sparkles },
  { t: 45.5, label: "Lookbook com profundidade", icon: Layers },
  { t: 50.8, label: "100% responsivo", icon: Smartphone },
];

const fmt = (t: number) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;

function SiteDemo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [chapter, setChapter] = useState(0);

  // Só carrega/reproduz o vídeo quando ele aparece na tela (abertura do site mais leve)
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !userPaused) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.35 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [userPaused]);

  function toggle() {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      setUserPaused(false);
      v.play().catch(() => {});
    } else {
      setUserPaused(true);
      v.pause();
    }
  }

  function seek(i: number) {
    const v = ref.current;
    if (!v) return;
    const go = () => {
      v.currentTime = chapters[i].t;
      v.play().catch(() => {});
    };
    setUserPaused(false);
    setChapter(i);
    track("portfolio_chapter", { capitulo: chapters[i].label });
    if (v.readyState >= 1) go();
    else {
      v.addEventListener("loadedmetadata", go, { once: true });
      v.load();
    }
  }

  function onTime() {
    const v = ref.current;
    if (!v || !v.duration) return;
    setProgress(v.currentTime / v.duration);
    let c = 0;
    chapters.forEach((ch, i) => v.currentTime >= ch.t && (c = i));
    setChapter(c);
  }

  return (
    <>
      <div className="mb-6 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/30 bg-brand/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-brand-soft">
          <span aria-hidden className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand" /> projeto demonstrativo
        </span>
        <p className="mx-auto mt-3 max-w-2xl text-muted">
          <strong className="font-semibold text-ice">NŌMA</strong>, loja de moda criada pela Mente Sintética. Assista à navegação e veja os recursos que vão além de uma loja comum — use os capítulos
          abaixo para pular direto para cada um.
        </p>
      </div>

      <BrowserFrame url="NŌMA · loja de moda" label="projeto demonstrativo">
        <div className="relative aspect-video bg-[#F6F3EE]">
          <video
            ref={ref}
            className="h-full w-full object-cover"
            poster="/videos/noma-demo-poster.jpg"
            muted
            loop
            playsInline
            preload="none"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onTimeUpdate={onTime}
            aria-label="Vídeo: navegação pela loja NŌMA mostrando abertura animada, compra rápida, sacola com frete grátis, filtros, provador com IA, lookbook e versão para celular"
          >
            <source src="/videos/noma-demo.webm" type="video/webm" />
            <source src="/videos/noma-demo.mp4" type="video/mp4" />
          </video>
          <motion.button
            onClick={toggle}
            whileTap={{ scale: 0.9 }}
            aria-label={playing ? "Pausar vídeo" : "Reproduzir vídeo"}
            className="absolute bottom-4 right-4 grid h-11 w-11 place-items-center rounded-full bg-ink/80 text-ice backdrop-blur transition-colors hover:bg-brand hover:text-ink"
          >
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </motion.button>
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-1 bg-ink/20">
            <div className="h-full bg-brand transition-[width] duration-200" style={{ width: `${progress * 100}%` }} />
          </div>
        </div>
      </BrowserFrame>

      <div className="mt-5" role="group" aria-label="Inovações mostradas no vídeo (clique para pular até cada uma)">
        <p className="mb-3 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Inovações deste site · clique para ver</p>
        <div className="flex flex-wrap justify-center gap-2">
          {chapters.map((c, i) => (
            <motion.button
              key={c.label}
              onClick={() => seek(i)}
              whileTap={{ scale: 0.94 }}
              whileHover={{ y: -2 }}
              aria-pressed={chapter === i}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                chapter === i ? "border-brand/60 bg-brand/10 text-ice" : "border-line bg-graphite text-muted hover:text-ice"
              }`}
            >
              <c.icon className="h-4 w-4 text-brand" aria-hidden />
              {c.label}
              <span className="font-mono text-[11px] text-brand/80">{fmt(c.t)}</span>
            </motion.button>
          ))}
        </div>
      </div>

      <div className="mt-8 flex justify-center">
        <GlowButton size="lg" href={whatsappLink(WA_MESSAGES.portfolioSite)} track="portfolio_site">
          <WhatsAppIcon /> Quero um site assim
        </GlowButton>
      </div>
    </>
  );
}

export function Portfolio() {
  const [tab, setTab] = useState<TabId>("site");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function select(id: TabId) {
    setTab(id);
    track("portfolio_tab", { aba: id });
  }

  // Setas do teclado trocam de aba (padrão de acessibilidade para abas)
  function onKey(e: KeyboardEvent, i: number) {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const n = (i + dir + tabs.length) % tabs.length;
    tabRefs.current[n]?.focus();
    select(tabs[n].id);
  }

  return (
    <section id="portfolio" aria-labelledby="portfolio-titulo" className="px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-3xl text-center">
          <SectionTag>Portfólio</SectionTag>
          <Heading id="portfolio-titulo" className="mt-5 text-4xl sm:text-5xl" text="Demonstrações que você pode *testar agora*" />
          <p className="mt-5 text-lg text-muted">
            Projetos demonstrativos criados pela Mente Sintética para mostrar, na prática, o padrão de cada serviço. Escolha uma aba e interaja.
          </p>
        </Reveal>

        <Reveal className="mt-10">
          <div role="tablist" aria-label="Demonstrações por serviço" className="mx-auto grid max-w-3xl grid-cols-3 gap-1.5 rounded-2xl border border-line bg-graphite p-1.5">
            {tabs.map((t, i) => {
              const on = tab === t.id;
              return (
                <button
                  key={t.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  id={`aba-${t.id}`}
                  role="tab"
                  aria-selected={on}
                  aria-controls={`painel-${t.id}`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => select(t.id)}
                  onKeyDown={(e) => onKey(e, i)}
                  className={`relative flex flex-col items-center gap-1 rounded-xl px-2 py-3 text-center transition-colors sm:flex-row sm:justify-center sm:gap-3 sm:px-4 ${on ? "text-ink" : "text-muted hover:text-ice"}`}
                >
                  {on && <motion.span layoutId="portfolio-tab" className="absolute inset-0 rounded-xl bg-brand shadow-[0_0_24px_rgba(245,167,15,0.45)]" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                  <t.icon className="relative h-5 w-5 shrink-0" aria-hidden />
                  <span className="relative leading-tight">
                    <span className="block text-xs font-bold sm:text-sm">{t.label}</span>
                    <span className={`block font-mono text-[10px] uppercase tracking-wider ${on ? "text-ink/70" : "text-muted"}`}>{t.sub}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              id={`painel-${tab}`}
              role="tabpanel"
              aria-labelledby={`aba-${tab}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {tab === "site" && <SiteDemo />}
              {tab === "assistente" && <AssistantDemo />}
              {tab === "automacao" && <AutomationDemo />}
            </motion.div>
          </AnimatePresence>
        </div>

        <p className="mx-auto mt-10 max-w-2xl text-center font-mono text-xs leading-relaxed text-muted">
          As demonstrações usam marcas, preços e dados fictícios. Fotos da loja: Unsplash. Cases de clientes reais serão publicados aqui, com autorização de cada um.
        </p>
      </div>
    </section>
  );
}
