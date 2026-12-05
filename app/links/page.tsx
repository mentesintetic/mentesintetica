import type { Metadata } from "next";
import { LinksHub } from "@/components/LinksHub";

export const metadata: Metadata = {
  title: "Links",
  description: "Diagnóstico gratuito no WhatsApp, site da Mente Sintética, curso de landing page com IA e e-mail.",
  alternates: { canonical: "/links" },
  robots: { index: false, follow: true },
  openGraph: {
    title: "Mente Sintética — links",
    description: "WhatsApp, site, curso e e-mail da Mente Sintética.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
};

export default function LinksPage() {
  return <LinksHub />;
}
