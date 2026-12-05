"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { Bot, ChevronDown, LayoutTemplate, Target, Workflow } from "lucide-react";
import { useRef, useState, type MouseEvent } from "react";
import { GlowButton } from "./GlowButton";
import { Heading, Reveal, SectionTag } from "./Reveal";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { WA_MESSAGES, whatsappLink } from "@/lib/site";
import { track } from "@/lib/analytics";

const solutions = [
  {
    id: "sites",
    icon: LayoutTemplate,
    tag: "criacao_de_sites",
    title: "Criação de Sites",
    text: "Seu cliente pesquisa antes de comprar. Um site rápido e profissional transmite confiança e transforma visitas em conversas no seu WhatsApp.",
    ideal: "Quem precisa ser encontrado no Google, divulgar no Instagram ou lançar um produto.",
    bullets: [
      "Site institucional, landing page ou loja virtual",
      "Design exclusivo, rápido e pensado para o celular",
      "Botões de WhatsApp e formulários que geram contatos",
      "Estrutura otimizada para aparecer nas buscas",
      "Pronto para se conectar às suas automações",
    ],
    cta: "Quero um site",
    message: WA_MESSAGES.sites,
    color: "brand",
  },
  {
    id: "assistentes",
    icon: Bot,
    tag: "assistentes_de_ia",
    title: "Assistentes de IA",
    text: "Responda seus clientes na hora — inclusive à noite e nos fins de semana — sem deixar ninguém esperando e sem aumentar a equipe.",
    ideal: "Quem recebe muitas mensagens repetidas no WhatsApp, Instagram ou site.",
    bullets: [
      "Atendimento no WhatsApp, Instagram ou no seu site",
      "Treinado com seus produtos, preços e regras",
      "Tira dúvidas, qualifica o cliente e agenda horários",
      "Passa a conversa para uma pessoa na hora certa",
      "Funciona 24h, inclusive fins de semana",
    ],
    cta: "Quero um assistente",
    message: WA_MESSAGES.assistentes,
    color: "electric",
  },
  {
    id: "automacao",
    icon: Workflow,
    tag: "automacao_empresarial",
    title: "Automação Empresarial",
    text: "Cadastros, cobranças, relatórios e follow-ups que hoje tomam horas da sua equipe passam a acontecer sozinhos, sem copia-e-cola.",
    ideal: "Quem perde tempo com planilhas, retrabalho e tarefas manuais.",
    bullets: [
      "Integração entre WhatsApp, planilhas, CRM, ERP e e-mail",
      "Cobranças, lembretes e follow-ups automáticos",
      "Relatórios e alertas enviados no momento certo",
      "Menos erros de digitação e retrabalho",
      "Fluxos que acompanham o crescimento do negócio",
    ],
    cta: "Quero automatizar",
    message: WA_MESSAGES.automacao,
    color: "brand",
  },
];

function MagneticCard({ s, i }: { s: (typeof solutions)[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });
  const accent = s.color === "brand" ? "text-brand bg-brand/10" : "text-electric bg-electric/10";
  const listId = `inclui-${s.id}`;

  function onMove(e: MouseEvent) {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    x.set((e.clientX - r.left - r.width / 2) * 0.06);
    y.set((e.clientY - r.top - r.height / 2) * 0.06);
  }

  return (
    <Reveal delay={i * 0.1} className="h-full">
      <motion.article
        ref={ref}
        style={{ x, y }}
        onMouseMove={onMove}
        onMouseLeave={() => {
          x.set(0);
          y.set(0);
        }}
        className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border bg-graphite p-7 transition-colors ${open ? "border-brand/50" : "border-line hover:border-white/20"}`}
      >
        <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 glow [--g:.25] opacity-0 transition-opacity group-hover:opacity-100" />
        <div className="flex items-center justify-between">
          <span className={`grid h-12 w-12 place-items-center rounded-2xl ${accent}`}>
            <s.icon className="h-6 w-6" aria-hidden />
          </span>
          <span className="font-mono text-xs text-muted">0{i + 1}</span>
        </div>
        <span className="mt-6 block font-mono text-[11px] uppercase tracking-[0.18em] text-muted">// {s.tag}</span>
        <h3 className="mt-2 font-display text-2xl font-bold text-ice">{s.title}</h3>
        <p className="mt-3 text-muted">{s.text}</p>
        <p className="mt-4 flex items-start gap-2 rounded-2xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-3 text-sm text-ice/90">
          <Target className="mt-0.5 h-4 w-4 shrink-0 text-electric" aria-hidden />
          <span>
            <strong className="font-semibold text-ice">Ideal para:</strong> {s.ideal}
          </span>
        </p>
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            if (!open) track("service_details", { servico: s.id });
            setOpen((o) => !o);
          }}
          aria-expanded={open}
          aria-controls={listId}
          className="mt-6 inline-flex items-center gap-1.5 self-start rounded-full border border-line px-4 py-2 text-sm font-semibold text-ice hover:border-brand/60"
        >
          {open ? "Fechar" : "Ver o que inclui"}
          <motion.span animate={{ rotate: open ? 180 : 0 }} aria-hidden>
            <ChevronDown className="h-4 w-4" />
          </motion.span>
        </motion.button>
        <motion.ul id={listId} initial={false} animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }} className="overflow-hidden" aria-hidden={!open}>
          {s.bullets.map((b, k) => (
            <motion.li key={b} initial={false} animate={{ x: open ? 0 : -10 }} transition={{ delay: open ? k * 0.06 : 0 }} className="flex items-start gap-2 pt-3 text-sm text-ice/90">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" /> {b}
            </motion.li>
          ))}
        </motion.ul>
        <div className="mt-auto pt-7">
          <GlowButton href={whatsappLink(s.message)} track={`servico_${s.id}`} variant={i === 1 ? "primary" : "ghost"} className="w-full">
            <WhatsAppIcon className="h-4 w-4" /> {s.cta}
          </GlowButton>
        </div>
      </motion.article>
    </Reveal>
  );
}

export function Solutions() {
  return (
    <section id="solucoes" aria-labelledby="solucoes-titulo" className="px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-3xl text-center">
          <SectionTag>Serviços</SectionTag>
          <Heading id="solucoes-titulo" className="mt-5 text-4xl sm:text-5xl" text="Três frentes para sua empresa *vender mais e trabalhar menos*" />
          <p className="mt-5 text-lg text-muted">
            Comece por uma delas ou combine as três: <strong className="font-semibold text-ice">o site atrai, o assistente atende e a automação organiza.</strong>
          </p>
        </Reveal>
        <div className="mx-auto mt-14 grid max-w-2xl gap-5 lg:max-w-none lg:grid-cols-3">
          {solutions.map((s, i) => (
            <MagneticCard key={s.id} s={s} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
