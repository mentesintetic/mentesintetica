"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Bot, Check, RotateCcw, User } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { GlowButton } from "./GlowButton";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { WA_MESSAGES, whatsappLink } from "@/lib/site";
import { track } from "@/lib/analytics";

/**
 * Demonstração de assistente de atendimento com respostas programadas (empresa e dados fictícios).
 * Não usa IA de verdade nem envia nada para lugar nenhum.
 */
type OptId = "horarios" | "valores" | "agendar" | "slot1" | "slot2" | "humano" | "reiniciar";
type Step = { label: string; reply: string; next: OptId[]; log: string[] };

const confirm = (when: string) =>
  `Prontinho! ✅ Sua avaliação ficou para ${when}. Vou te mandar um lembrete no dia anterior. Posso ajudar em mais alguma coisa?`;

const STEPS: Record<Exclude<OptId, "reiniciar">, Step> = {
  horarios: {
    label: "Quais os horários?",
    reply: "Atendemos de segunda a sexta, das 8h às 19h, e aos sábados, das 8h às 12h. Quer que eu veja um horário livre para você?",
    next: ["agendar", "valores", "humano"],
    log: ["Pergunta identificada: horário de atendimento", "Resposta montada com as informações da clínica"],
  },
  valores: {
    label: "Quanto custa a consulta?",
    reply: "A consulta de avaliação custa R$ 150, com pagamento no Pix ou no cartão. Posso agendar para você?",
    next: ["agendar", "horarios", "humano"],
    log: ["Pergunta identificada: preço", "Valor consultado na tabela da clínica"],
  },
  agendar: {
    label: "Quero agendar",
    reply: "Ótimo! Estes são os próximos horários livres. Qual fica melhor para você?",
    next: ["slot1", "slot2", "humano"],
    log: ["Pedido de agendamento identificado", "Agenda consultada em tempo real"],
  },
  slot1: {
    label: "Quinta, 10h",
    reply: confirm("quinta-feira às 10h"),
    next: ["valores", "humano", "reiniciar"],
    log: ["Horário reservado na agenda", "Lembrete automático programado", "Contato salvo no CRM da clínica"],
  },
  slot2: {
    label: "Sexta, 15h30",
    reply: confirm("sexta-feira às 15h30"),
    next: ["valores", "humano", "reiniciar"],
    log: ["Horário reservado na agenda", "Lembrete automático programado", "Contato salvo no CRM da clínica"],
  },
  humano: {
    label: "Falar com uma pessoa",
    reply: "Claro! Já chamei a equipe: a Júlia vai continuar seu atendimento por aqui e já recebeu o resumo da nossa conversa.",
    next: ["reiniciar"],
    log: ["Pedido de atendimento humano", "Conversa transferida para a equipe com resumo"],
  },
};

const START: OptId[] = ["horarios", "valores", "agendar", "humano"];
const GREETING = "Olá! 👋 Sou a assistente virtual da Clínica Exemplo. Como posso ajudar?";
type Msg = { from: "bot" | "user"; text: string };

export function AssistantDemo() {
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "bot", text: GREETING }]);
  const [log, setLog] = useState<string[]>([]);
  const [opts, setOpts] = useState<OptId[]>(START);
  const [typing, setTyping] = useState(false);
  const chatRef = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => void (timer.current && clearTimeout(timer.current)), []);

  // Rola só a conversa (não a página) a cada nova mensagem
  useEffect(() => {
    const el = chatRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [msgs, typing]);

  function choose(id: OptId) {
    if (timer.current) clearTimeout(timer.current);
    if (id === "reiniciar") {
      setMsgs([{ from: "bot", text: GREETING }]);
      setLog([]);
      setOpts(START);
      setTyping(false);
      return;
    }
    const step = STEPS[id];
    track("assistant_demo", { opcao: id });
    setMsgs((m) => [...m, { from: "user", text: step.label }]);
    setOpts([]);
    setTyping(true);
    timer.current = setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, { from: "bot", text: step.reply }]);
      setLog((l) => [...l, ...step.log]);
      setOpts(step.next);
    }, 900);
  }

  return (
    <>
      <div className="overflow-hidden rounded-3xl border border-line bg-ink shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]">
        <div className="grid md:grid-cols-[1.25fr_1fr]">
          {/* conversa */}
          <div className="flex flex-col border-b border-line md:border-b-0 md:border-r">
            <div className="flex items-center gap-3 border-b border-line bg-graphite px-5 py-3">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-brand/15 text-brand">
                <Bot className="h-[18px] w-[18px]" aria-hidden />
              </span>
              <div>
                <p className="text-sm font-bold text-ice">Clínica Exemplo</p>
                <p className="flex items-center gap-1.5 font-mono text-[11px] text-emerald-400">
                  <span aria-hidden className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" /> assistente virtual · online
                </p>
              </div>
              <span className="ml-auto rounded-full border border-brand/30 bg-brand/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-brand-soft">demonstração</span>
            </div>

            <div ref={chatRef} className="h-[340px] space-y-3 overflow-y-auto p-5" aria-live="polite" aria-label="Conversa de demonstração">
              {msgs.map((m, i) =>
                m.from === "bot" ? (
                  <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex items-end gap-2">
                    <span aria-hidden className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand/20 text-brand">
                      <Bot className="h-3.5 w-3.5" />
                    </span>
                    <p className="max-w-[85%] rounded-2xl rounded-bl-sm bg-white/[0.07] px-4 py-2.5 text-sm text-ice">
                      <span className="sr-only">Assistente: </span>
                      {m.text}
                    </p>
                  </motion.div>
                ) : (
                  <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex items-end justify-end gap-2">
                    <p className="max-w-[85%] rounded-2xl rounded-br-sm bg-brand px-4 py-2.5 text-sm font-medium text-ink">
                      <span className="sr-only">Você: </span>
                      {m.text}
                    </p>
                    <span aria-hidden className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/10 text-ice">
                      <User className="h-3.5 w-3.5" />
                    </span>
                  </motion.div>
                )
              )}
              {typing && (
                <div className="flex items-end gap-2" aria-label="Assistente digitando">
                  <span aria-hidden className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand/20 text-brand">
                    <Bot className="h-3.5 w-3.5" />
                  </span>
                  <span className="flex gap-1 rounded-2xl bg-white/[0.07] px-4 py-3">
                    {[0, 1, 2].map((d) => (
                      <motion.span key={d} className="h-2 w-2 rounded-full bg-brand" animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: d * 0.15 }} />
                    ))}
                  </span>
                </div>
              )}
            </div>

            <div className="min-h-[76px] border-t border-line p-4">
              <p className="sr-only" id="opcoes-assistente">
                Escolha uma mensagem para enviar
              </p>
              <div className="flex flex-wrap gap-2" role="group" aria-labelledby="opcoes-assistente">
                <AnimatePresence>
                  {opts.map((o) => (
                    <motion.button
                      key={o}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      whileTap={{ scale: 0.94 }}
                      onClick={() => choose(o)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                        o === "reiniciar" ? "border-line text-muted hover:text-ice" : "border-brand/40 bg-brand/10 text-ice hover:bg-brand/20"
                      }`}
                    >
                      {o === "reiniciar" ? (
                        <>
                          <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Recomeçar
                        </>
                      ) : (
                        STEPS[o].label
                      )}
                    </motion.button>
                  ))}
                </AnimatePresence>
                {opts.length === 0 && <span className="py-2 text-sm text-muted">A assistente está respondendo…</span>}
              </div>
            </div>
          </div>

          {/* bastidores */}
          <div className="p-5 sm:p-6">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">o que acontece nos bastidores</span>
            {log.length === 0 ? (
              <p className="mt-6 text-sm leading-relaxed text-muted">
                Toque em uma das mensagens ao lado para conversar. Aqui você vê o que o assistente faz por trás de cada resposta.
              </p>
            ) : (
              <ol className="mt-5 space-y-2.5">
                {log.map((l, i) => (
                  <motion.li
                    key={`${i}-${l}`}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/[0.06] px-3.5 py-2.5 text-sm text-ice"
                  >
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-500 text-ink">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
                    </span>
                    {l}
                  </motion.li>
                ))}
              </ol>
            )}
            <p className="mt-6 border-t border-white/10 pt-4 text-xs leading-relaxed text-muted">
              Demonstração com respostas programadas. No projeto real, o assistente usa IA treinada com as informações, os preços e as regras da sua empresa.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8 flex justify-center">
        <GlowButton size="lg" href={whatsappLink(WA_MESSAGES.portfolioAssistente)} track="portfolio_assistente">
          <WhatsAppIcon /> Quero um assistente assim
        </GlowButton>
      </div>
    </>
  );
}
