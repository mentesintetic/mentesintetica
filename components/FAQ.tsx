"use client";

import { AnimatePresence, motion } from "framer-motion";
import { MessageCircleQuestion, Plus } from "lucide-react";
import { useState } from "react";
import { GlowButton } from "./GlowButton";
import { Heading, Reveal, SectionTag } from "./Reveal";
import { FAQS } from "@/lib/faq";
import { WA_MESSAGES, whatsappLink } from "@/lib/site";
import { track } from "@/lib/analytics";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="duvidas" aria-labelledby="duvidas-titulo" className="px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl">
        <Reveal className="text-center">
          <SectionTag>Dúvidas</SectionTag>
          <Heading id="duvidas-titulo" className="mt-5 text-4xl sm:text-5xl" text="Perguntas *frequentes*" />
          <p className="mt-5 text-lg text-muted">O que os empresários mais perguntam antes de começar.</p>
        </Reveal>
        <div className="mt-12 space-y-3">
          {FAQS.map((f, i) => {
            const on = open === i;
            const panelId = `resposta-${i}`;
            const btnId = `pergunta-${i}`;
            return (
              <Reveal key={f.q} delay={Math.min(i, 5) * 0.05}>
                <div className={`overflow-hidden rounded-2xl border transition-colors ${on ? "border-brand/50 bg-brand/[0.05]" : "border-line bg-graphite hover:border-white/20"}`}>
                  <h3>
                    <button
                      id={btnId}
                      onClick={() => {
                        if (!on) track("faq_open", { pergunta: i + 1 });
                        setOpen(on ? null : i);
                      }}
                      aria-expanded={on}
                      aria-controls={panelId}
                      className="flex w-full items-center gap-4 px-5 py-5 text-left sm:px-6"
                    >
                      <span className="font-mono text-xs text-muted" aria-hidden>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="flex-1 font-display text-base font-bold text-ice sm:text-lg">{f.q}</span>
                      <motion.span
                        aria-hidden
                        animate={{ rotate: on ? 45 : 0 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${on ? "bg-brand text-ink" : "bg-white/5 text-ice"}`}
                      >
                        <Plus className="h-4 w-4" />
                      </motion.span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={btnId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p className="px-5 pb-6 pl-14 text-muted sm:px-6 sm:pl-[3.75rem]">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-10 flex flex-col items-center gap-4 rounded-3xl border border-line bg-graphite p-6 text-center sm:flex-row sm:text-left">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-electric/10 text-electric">
            <MessageCircleQuestion className="h-6 w-6" aria-hidden />
          </span>
          <div className="flex-1">
            <p className="font-display text-lg font-bold text-ice">Ficou alguma dúvida?</p>
            <p className="text-sm text-muted">Pergunte direto pelo WhatsApp. Quem responde é quem desenvolve.</p>
          </div>
          <GlowButton variant="ghost" href={whatsappLink(WA_MESSAGES.duvida)} track="duvidas">
            Perguntar no WhatsApp
          </GlowButton>
        </Reveal>
      </div>
    </section>
  );
}
