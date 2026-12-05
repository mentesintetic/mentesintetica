"use client";

import { motion } from "framer-motion";
import { Code2, FileText, Rocket, ScanSearch } from "lucide-react";
import { useState } from "react";
import { GlowButton } from "./GlowButton";
import { Heading, Reveal, SectionTag } from "./Reveal";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { track } from "@/lib/analytics";

/** Etapas da contratação */
const steps = [
  {
    icon: ScanSearch,
    n: "01",
    title: "Diagnóstico",
    badge: "gratuito",
    text: "Uma conversa pelo WhatsApp ou videochamada para entender sua empresa, seus objetivos e onde a equipe perde tempo.",
    detail: "Sem custo e sem compromisso. Você sai sabendo o que faz sentido construir ou automatizar primeiro.",
  },
  {
    icon: FileText,
    n: "02",
    title: "Proposta",
    text: "Você recebe uma proposta por escrito com escopo, prazo, investimento e tudo o que será entregue.",
    detail: "Tudo combinado antes de começar, sem surpresas no meio do caminho. O projeto só começa com a sua aprovação.",
  },
  {
    icon: Code2,
    n: "03",
    title: "Desenvolvimento",
    text: "Criamos o site, o assistente ou a automação com a linguagem, as regras e as ferramentas do seu negócio.",
    detail: "Você acompanha o andamento, testa as entregas e pede ajustes antes de qualquer coisa ir para o ar.",
  },
  {
    icon: Rocket,
    n: "04",
    title: "Implementação",
    text: "Colocamos tudo no ar, integrado ao que você já usa, e mostramos para a sua equipe como funciona.",
    detail: "Depois da entrega, o suporte é direto com quem desenvolveu, para ajustes e novas melhorias.",
  },
];

export function HowItWorks() {
  const [active, setActive] = useState(0);
  return (
    <section id="como-contratar" aria-labelledby="como-contratar-titulo" className="px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-3xl text-center">
          <SectionTag>Como contratar</SectionTag>
          <Heading id="como-contratar-titulo" className="mt-5 text-4xl sm:text-5xl" text="Do primeiro contato à solução *funcionando*" />
          <p className="mt-5 text-lg text-muted">Quatro etapas claras, sem letras miúdas. Toque em cada uma para ver os detalhes.</p>
        </Reveal>

        <div className="relative mt-14">
          {/* linha que liga as etapas (telas grandes) */}
          <div aria-hidden className="absolute left-[12%] right-[12%] top-[3.25rem] hidden h-px bg-line lg:block">
            <motion.div className="h-full origin-left bg-gradient-to-r from-brand to-electric" animate={{ scaleX: active / (steps.length - 1) }} transition={{ duration: 0.5, ease: "easeOut" }} />
          </div>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => {
              const on = active === i;
              const reached = i <= active;
              return (
                <li key={s.n} className="h-full">
                  <Reveal delay={i * 0.08} className="h-full">
                    <motion.button
                      onClick={() => {
                        setActive(i);
                        track("process_step", { etapa: s.title });
                      }}
                      whileHover={{ y: -4 }}
                      whileTap={{ scale: 0.98 }}
                      aria-pressed={on}
                      className={`relative flex h-full w-full flex-col overflow-hidden rounded-3xl border p-6 text-left transition-colors ${
                        on ? "border-brand/60 bg-gradient-to-b from-brand/[0.12] to-graphite" : "border-line bg-graphite hover:border-white/20"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`relative z-10 grid h-12 w-12 place-items-center rounded-2xl transition-colors ${
                            on ? "bg-brand text-ink shadow-[0_0_25px_rgba(245,167,15,0.6)]" : reached ? "bg-brand/15 text-brand" : "bg-white/5 text-ice"
                          }`}
                        >
                          <s.icon className="h-6 w-6" aria-hidden />
                        </span>
                        <span className="font-mono text-sm text-muted">
                          <span className="sr-only">Etapa </span>
                          {s.n}
                        </span>
                      </div>
                      <h3 className="mt-6 flex flex-wrap items-center gap-2 font-display text-xl font-bold text-ice">
                        {s.title}
                        {s.badge && <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-emerald-300">{s.badge}</span>}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">{s.text}</p>
                      <motion.div initial={false} animate={{ height: on ? "auto" : 0, opacity: on ? 1 : 0 }} className="overflow-hidden">
                        <p className="mt-4 border-t border-white/10 pt-4 text-sm text-ice/90">{s.detail}</p>
                      </motion.div>
                    </motion.button>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>

        <Reveal className="mt-10 flex flex-col items-center gap-3 text-center">
          <GlowButton size="lg" track="como_contratar">
            <WhatsAppIcon /> Começar pelo diagnóstico gratuito
          </GlowButton>
          <p className="font-mono text-xs text-muted">sem custo · sem compromisso</p>
        </Reveal>
      </div>
    </section>
  );
}
