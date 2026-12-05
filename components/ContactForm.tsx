"use client";

import { motion } from "framer-motion";
import { Lock, Send } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { whatsappLink } from "@/lib/site";
import { track } from "@/lib/analytics";

const SERVICES = [
  { id: "sites", label: "Criação de site" },
  { id: "assistentes", label: "Assistente de IA" },
  { id: "automacao", label: "Automação" },
  { id: "nao-sei", label: "Ainda não sei" },
] as const;
type ServiceId = (typeof SERVICES)[number]["id"];

const LIMITS = { nome: 60, negocio: 80, mensagem: 400 };

/** Remove caracteres de controle, junta espaços repetidos e corta no limite */
function clean(v: string, max: number, keepLines = false) {
  const noCtrl = v.replace(keepLines ? /[\u0000-\u0009\u000B-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g, " ");
  const tidy = keepLines ? noCtrl.replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n") : noCtrl.replace(/\s+/g, " ");
  return tidy.trim().slice(0, max);
}

/**
 * Formulário que monta a mensagem e abre o WhatsApp.
 * Nada do que é digitado é enviado ou guardado pelo site: o texto vai só para o WhatsApp do visitante.
 */
export function ContactForm() {
  const uid = useId();
  const [service, setService] = useState<ServiceId>("nao-sei");
  const [nome, setNome] = useState("");
  const [negocio, setNegocio] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const n = clean(nome, LIMITS.nome);
    const b = clean(negocio, LIMITS.negocio);
    const m = clean(mensagem, LIMITS.mensagem, true);
    const label = SERVICES.find((s) => s.id === service)?.label ?? "Ainda não sei";

    const lines = [
      `Olá! Vim pelo site da Mente Sintética${n ? ` e meu nome é ${n}` : ""}.`,
      `Tenho interesse em: ${label}.`,
      b && `Meu negócio: ${b}.`,
      m && `Sobre o que preciso: ${m}`,
      "Quero agendar o diagnóstico gratuito.",
    ].filter(Boolean);
    const url = whatsappLink(lines.join("\n"));

    // Métrica de conversão sem dados pessoais (só o serviço escolhido)
    track("generate_lead", { servico: service });
    // (com "noopener" o navegador sempre devolve null, então a proteção é feita zerando o opener)
    const win = window.open(url, "_blank");
    if (win) win.opener = null;
    else window.location.href = url; // bloqueador de pop-up: abre na mesma aba
    setSent(true);
  }

  const field =
    "mt-1.5 w-full rounded-xl border border-line bg-ink/80 px-4 py-3 text-sm text-ice placeholder:text-muted/70 transition-colors focus:border-brand/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/40";

  return (
    <form onSubmit={onSubmit} method="post" noValidate className="rounded-3xl border border-white/10 bg-ink/70 p-5 text-left backdrop-blur sm:p-7" aria-describedby={`${uid}-privacidade`}>
      <p className="font-display text-lg font-bold text-ice">Conte rapidinho o que você precisa</p>
      <p className="mt-1 text-sm text-muted">A conversa abre no seu WhatsApp com a mensagem pronta. Leva menos de 1 minuto.</p>

      <fieldset className="mt-5">
        <legend className="text-sm font-semibold text-ice">Tenho interesse em</legend>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {SERVICES.map((s) => {
            const on = service === s.id;
            return (
              <label
                key={s.id}
                className={`relative flex cursor-pointer items-center justify-center rounded-xl border px-3 py-2.5 text-center text-sm font-semibold transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-electric ${
                  on ? "border-brand bg-brand/15 text-ice" : "border-line text-muted hover:border-white/25 hover:text-ice"
                }`}
              >
                <input type="radio" name="servico" value={s.id} checked={on} onChange={() => setService(s.id)} className="sr-only" />
                {s.label}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-nome`} className="text-sm font-semibold text-ice">
            Seu nome <span className="font-normal text-muted">(opcional)</span>
          </label>
          <input id={`${uid}-nome`} name="nome" type="text" autoComplete="given-name" maxLength={LIMITS.nome} value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Como prefere ser chamado" className={field} />
        </div>
        <div>
          <label htmlFor={`${uid}-negocio`} className="text-sm font-semibold text-ice">
            Seu negócio <span className="font-normal text-muted">(opcional)</span>
          </label>
          <input id={`${uid}-negocio`} name="negocio" type="text" autoComplete="organization" maxLength={LIMITS.negocio} value={negocio} onChange={(e) => setNegocio(e.target.value)} placeholder="Ex.: clínica, loja, escritório" className={field} />
        </div>
      </div>

      <div className="mt-4">
        <div className="flex items-baseline justify-between">
          <label htmlFor={`${uid}-msg`} className="text-sm font-semibold text-ice">
            O que você precisa? <span className="font-normal text-muted">(opcional)</span>
          </label>
          <span className="font-mono text-[11px] text-muted" aria-hidden>
            {mensagem.length}/{LIMITS.mensagem}
          </span>
        </div>
        <textarea
          id={`${uid}-msg`}
          name="mensagem"
          rows={3}
          maxLength={LIMITS.mensagem}
          value={mensagem}
          onChange={(e) => setMensagem(e.target.value)}
          placeholder="Ex.: recebo muitas mensagens no WhatsApp e não consigo responder todo mundo"
          className={`${field} resize-y`}
        />
      </div>

      <motion.button
        type="submit"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 font-display text-base font-bold text-ink shadow-[0_10px_30px_-10px_rgba(37,211,102,0.7)] transition-colors hover:bg-[#2ee676] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
      >
        <WhatsAppIcon className="h-5 w-5" /> Enviar pelo WhatsApp <Send className="h-4 w-4" aria-hidden />
        <span className="sr-only"> (abre em nova aba)</span>
      </motion.button>

      <p id={`${uid}-privacidade`} className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-muted">
        <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
        <span>
          Nada do que você digitar fica salvo neste site: o texto vai direto para o seu WhatsApp, e você revisa antes de enviar.{" "}
          <a href="/privacidade" className="underline underline-offset-2 hover:text-ice">
            Privacidade
          </a>
        </span>
      </p>
      <p role="status" className="sr-only">
        {sent ? "Abrimos o WhatsApp com a sua mensagem em uma nova aba." : ""}
      </p>
      {sent && <p className="mt-3 rounded-xl bg-emerald-500/10 px-4 py-2.5 text-sm text-emerald-300">Pronto! O WhatsApp abriu com a sua mensagem. É só enviar por lá.</p>}
    </form>
  );
}
