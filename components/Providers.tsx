"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/** Respeita a configuração "reduzir movimento" do aparelho do visitante em todas as animações */
export function Providers({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
