"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Cookie, X } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { HAS_ANALYTICS, HAS_MARKETING, TRACKING_ENABLED } from "@/lib/site";
import { OPEN_CONSENT_EVENT, getConsent, setConsent } from "@/lib/analytics";

/**
 * Aviso de cookies (LGPD): aparece só se alguma ferramenta de métricas estiver configurada.
 * "Aceitar" e "Recusar" têm o mesmo destaque, e o visitante pode escolher por categoria.
 * Reabre pelo link "Preferências de cookies" no rodapé.
 */
export function ConsentBanner() {
  const [open, setOpen] = useState(false);
  const [custom, setCustom] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const [marketing, setMarketing] = useState(false);
  const titleId = useId();

  useEffect(() => {
    if (!TRACKING_ENABLED) return;
    const current = getConsent();
    if (!current) setOpen(true);
    const reopen = () => {
      const c = getConsent();
      setAnalytics(c?.analytics ?? true);
      setMarketing(c?.marketing ?? false);
      setCustom(true);
      setOpen(true);
    };
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  if (!TRACKING_ENABLED) return null;

  function decide(choice: { analytics: boolean; marketing: boolean }) {
    setOpen(false);
    setConsent({ analytics: HAS_ANALYTICS && choice.analytics, marketing: HAS_MARKETING && choice.marketing });
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.section
          role="dialog"
          aria-modal="false"
          aria-labelledby={titleId}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-2xl rounded-2xl border border-white/10 bg-ink/95 p-5 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:inset-x-4 sm:bottom-4 sm:p-6"
        >
          <div className="flex items-start gap-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand/15 text-brand">
              <Cookie className="h-[18px] w-[18px]" aria-hidden />
            </span>
            <div className="flex-1">
              <h2 id={titleId} className="font-display text-base font-bold text-ice">
                Sua privacidade
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                Com a sua permissão, usamos cookies para medir visitas e cliques e entender o que melhorar no site. Nenhum dado é usado sem o seu consentimento, e você pode mudar de ideia quando quiser.{" "}
                <a href="/privacidade" className="text-electric underline underline-offset-2 hover:text-ice">
                  Política de privacidade
                </a>
              </p>
            </div>
            {custom && (
              <button onClick={() => setOpen(false)} aria-label="Fechar sem alterar" className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-muted hover:bg-white/5 hover:text-ice">
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {custom && (
            <fieldset className="mt-4 space-y-2">
              <legend className="sr-only">Categorias de cookies</legend>
              <Toggle label="Necessários" desc="Guardam a sua escolha sobre cookies. Sempre ativos." checked disabled onChange={() => {}} />
              {HAS_ANALYTICS && <Toggle label="Métricas" desc="Contam visitas e cliques de forma agregada para melhorar o site." checked={analytics} onChange={setAnalytics} />}
              {HAS_MARKETING && <Toggle label="Marketing" desc="Medem os resultados dos anúncios no Instagram e no Facebook (Meta)." checked={marketing} onChange={setMarketing} />}
            </fieldset>
          )}

          <div className="mt-4 flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-end">
            {!custom ? (
              <button onClick={() => setCustom(true)} className="rounded-full px-4 py-2.5 text-sm font-semibold text-muted underline-offset-2 hover:text-ice hover:underline sm:mr-auto">
                Personalizar
              </button>
            ) : (
              <button onClick={() => decide({ analytics, marketing })} className="rounded-full border border-line px-5 py-2.5 text-sm font-bold text-ice hover:border-brand/60 sm:mr-auto">
                Salvar escolhas
              </button>
            )}
            <button onClick={() => decide({ analytics: false, marketing: false })} className="rounded-full border border-line bg-white/[0.04] px-5 py-2.5 text-sm font-bold text-ice hover:border-white/30">
              Recusar
            </button>
            <button onClick={() => decide({ analytics: true, marketing: true })} className="rounded-full border border-brand bg-brand px-5 py-2.5 text-sm font-bold text-ink hover:bg-[#ffb52e]">
              Aceitar
            </button>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}

function Toggle({ label, desc, checked, disabled, onChange }: { label: string; desc: string; checked: boolean; disabled?: boolean; onChange: (v: boolean) => void }) {
  const id = useId();
  return (
    <label htmlFor={id} className={`flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3 ${disabled ? "opacity-70" : "cursor-pointer hover:border-white/15"}`}>
      <input id={id} type="checkbox" className="peer sr-only" checked={checked} disabled={disabled} onChange={(e) => onChange(e.target.checked)} />
      <span aria-hidden className={`mt-0.5 flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-electric ${checked ? "bg-brand" : "bg-white/15"}`}>
        <span className={`h-4 w-4 rounded-full bg-white transition-transform ${checked ? "translate-x-4" : ""}`} />
      </span>
      <span>
        <span className="block text-sm font-semibold text-ice">{label}</span>
        <span className="block text-xs text-muted">{desc}</span>
      </span>
    </label>
  );
}
