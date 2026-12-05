"use client";

import { motion } from "framer-motion";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { whatsappLink } from "@/lib/site";

export function WhatsAppFloat() {
  return (
    <motion.a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      data-track="botao_flutuante"
      aria-label="Diagnóstico gratuito pelo WhatsApp (abre em nova aba)"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.6, type: "spring", stiffness: 260, damping: 18 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92, boxShadow: "0 0 25px rgba(245,167,15,0.7)" }}
      className="group fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-5px_rgba(37,211,102,0.6)]"
    >
      <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/50 [animation-duration:2s]" />
      <span aria-hidden className="absolute -inset-1.5 animate-ping rounded-full border-2 border-brand/60 [animation-delay:1s] [animation-duration:2s]" />
      <WhatsAppIcon className="relative h-7 w-7" />
      {/* rótulo que aparece ao passar o mouse ou focar pelo teclado (telas maiores) */}
      <span
        aria-hidden
        className="pointer-events-none absolute right-[calc(100%+12px)] hidden translate-x-2 whitespace-nowrap rounded-full border border-white/10 bg-ink/95 px-4 py-2 font-display text-sm font-bold text-ice opacity-0 shadow-xl transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 md:block"
      >
        Diagnóstico gratuito <span className="text-[#25D366]">●</span>
      </span>
    </motion.a>
  );
}
