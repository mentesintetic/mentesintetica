"use client";

import { motion } from "framer-motion";
import { ArrowRight, BellRing, Check, FileSpreadsheet, Loader2, MessageCircle, Play, RotateCcw, ShoppingCart } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { GlowButton } from "./GlowButton";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { WA_MESSAGES, whatsappLink } from "@/lib/site";
import { track } from "@/lib/analytics";

/** Demonstração visual de um fluxo de automação (dados fictícios) */
const nodes = [
  { icon: ShoppingCart, title: "Pedido recebido", text: "O cliente finaliza a compra no site." },
  { icon: FileSpreadsheet, title: "Planilha atualizada", text: "Pedido e estoque registrados, sem digitação." },
  { icon: MessageCircle, title: "Cliente avisado", text: "Confirmação enviada no WhatsApp do cliente." },
  { icon: BellRing, title: "Equipe alertada", text: "Tarefa de separação criada para o time." },
];

export function AutomationDemo() {
  const [done, setDone] = useState(0);
  const [phase, setPhase] = useState<"idle" | "running" | "done">("idle");
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clear = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(() => clear, []);

  function run() {
    clear();
    setDone(0);
    setPhase("running");
    track("automation_demo_run");
    nodes.forEach((_, i) => timers.current.push(setTimeout(() => setDone(i + 1), 800 * (i + 1))));
    timers.current.push(setTimeout(() => setPhase("done"), 800 * nodes.length + 300));
  }

  return (
    <>
      <div className="overflow-hidden rounded-3xl border border-line bg-ink shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]">
        <div className="flex flex-wrap items-center gap-3 border-b border-line px-5 py-4">
          <div>
            <p className="font-display text-lg font-bold text-ice">Fluxo: novo pedido na loja</p>
            <p className="text-sm text-muted">Quatro tarefas que normalmente alguém faria à mão.</p>
          </div>
          <motion.button
            onClick={run}
            disabled={phase === "running"}
            whileTap={{ scale: 0.96 }}
            className="ml-auto inline-flex items-center gap-2 rounded-full border border-electric/50 bg-electric/10 px-5 py-2 text-sm font-bold text-electric transition-colors hover:bg-electric/20 disabled:opacity-60"
          >
            {phase === "running" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : phase === "done" ? <RotateCcw className="h-4 w-4" aria-hidden /> : <Play className="h-4 w-4" aria-hidden />}
            {phase === "running" ? "Executando..." : phase === "done" ? "Rodar de novo" : "Disparar automação"}
          </motion.button>
        </div>

        <ol className="grid gap-3 p-5 sm:p-6 md:grid-cols-4 md:gap-0">
          {nodes.map((n, i) => {
            const ok = i < done;
            const current = phase === "running" && i === done;
            return (
              <li key={n.title} className="relative flex md:flex-col md:items-center md:px-3 md:text-center">
                {/* conector */}
                {i > 0 && (
                  <span aria-hidden className="absolute -top-3 left-11 h-3 w-px bg-line md:left-0 md:top-7 md:h-px md:w-1/2">
                    <motion.span className="block h-full w-full origin-top bg-brand md:origin-left" initial={false} animate={{ scale: ok || current ? 1 : 0 }} transition={{ duration: 0.4 }} />
                  </span>
                )}
                {i < nodes.length - 1 && (
                  <span aria-hidden className="absolute right-0 top-7 hidden h-px w-1/2 bg-line md:block">
                    <motion.span className="block h-full w-full origin-left bg-brand" initial={false} animate={{ scaleX: ok ? 1 : 0 }} transition={{ duration: 0.4 }} />
                  </span>
                )}
                <div className={`flex w-full items-center gap-4 rounded-2xl border p-4 transition-colors md:flex-col md:border-0 md:bg-transparent md:p-0 ${ok ? "border-emerald-500/30 bg-emerald-500/[0.05]" : "border-white/[0.06] bg-white/[0.02]"}`}>
                  <motion.span
                    animate={current ? { scale: [1, 1.08, 1] } : { scale: 1 }}
                    transition={current ? { repeat: Infinity, duration: 0.9 } : {}}
                    className={`relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-2xl border transition-colors ${
                      ok ? "border-brand bg-brand text-ink shadow-[0_0_25px_rgba(245,167,15,0.55)]" : current ? "border-electric/60 bg-electric/10 text-electric" : "border-line bg-graphite text-muted"
                    }`}
                  >
                    {ok ? <Check className="h-6 w-6" strokeWidth={3} aria-hidden /> : <n.icon className="h-6 w-6" aria-hidden />}
                  </motion.span>
                  <div className="md:mt-4">
                    <p className={`font-display font-bold ${ok || current ? "text-ice" : "text-ice/70"}`}>
                      {n.title}
                      {ok && <span className="sr-only"> — concluído</span>}
                    </p>
                    <p className="mt-1 text-sm text-muted">{n.text}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="flex flex-col gap-3 border-t border-line px-5 py-4 sm:flex-row sm:items-center" aria-live="polite">
          <p className="text-sm text-muted">
            {phase === "done" ? (
              <span className="font-semibold text-emerald-300">Pronto: 4 tarefas concluídas sem ninguém digitar nada.</span>
            ) : (
              "Clique em “Disparar automação” e acompanhe cada etapa."
            )}
          </p>
          <a href="#simulador" className="inline-flex items-center gap-1.5 text-sm font-semibold text-electric hover:text-ice sm:ml-auto">
            Ver mais cenários no simulador <ArrowRight className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </div>

      <p className="mt-4 text-center text-xs text-muted">Exemplo ilustrativo. Cada automação é desenhada a partir das ferramentas que a sua empresa já usa.</p>

      <div className="mt-8 flex justify-center">
        <GlowButton size="lg" href={whatsappLink(WA_MESSAGES.portfolioAutomacao)} track="portfolio_automacao">
          <WhatsAppIcon /> Quero automatizar assim
        </GlowButton>
      </div>
    </>
  );
}
