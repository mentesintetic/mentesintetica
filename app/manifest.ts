import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Mente Sintética — Sites, Assistentes de IA e Automação",
    short_name: "Mente Sintética",
    description: "Criação de sites, assistentes de IA e automação de processos para empresas.",
    start_url: "/",
    display: "browser",
    background_color: "#0A0A09",
    theme_color: "#0A0A09",
    lang: "pt-BR",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
