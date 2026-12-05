import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { INSTAGRAM_URL, SITE_URL, WHATSAPP_E164 } from "@/lib/site";
import { FAQS } from "@/lib/faq";
import { Providers } from "@/components/Providers";
import { Analytics } from "@/components/Analytics";
import { ConsentBanner } from "@/components/ConsentBanner";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["700", "800"], style: ["normal", "italic"], variable: "--font-jakarta", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-jetbrains", display: "swap" });

const title = "Mente Sintética | Sites, Assistentes de IA e Automação para Empresas";
const description =
  "Criação de sites, assistentes de IA no WhatsApp e automação de processos para empresas. Menos trabalho repetitivo, mais crescimento. Diagnóstico gratuito.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: "%s | Mente Sintética" },
  description,
  applicationName: "Mente Sintética",
  keywords: [
    "criação de sites",
    "site para empresas",
    "landing page",
    "assistente de IA",
    "atendimento automático no WhatsApp",
    "chatbot WhatsApp",
    "automação de processos",
    "automação empresarial",
    "inteligência artificial para empresas",
    "Mente Sintética",
  ],
  authors: [{ name: "Mente Sintética", url: SITE_URL }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: "Mente Sintética",
    title,
    description,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Mente Sintética — sites, automações e assistentes de IA para empresas" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.jpg"] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  formatDetection: { telephone: false },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } } : {}),
};

export const viewport: Viewport = { themeColor: "#0A0A09", colorScheme: "dark" };

const services = [
  { name: "Criação de Sites", description: "Sites institucionais, landing pages e lojas virtuais rápidos, adaptados ao celular e integrados ao WhatsApp." },
  { name: "Assistentes de IA", description: "Atendimento automático no WhatsApp, Instagram e site, treinado com as informações da empresa." },
  { name: "Automação Empresarial", description: "Integração entre sistemas e automação de cadastros, cobranças, relatórios e follow-ups." },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#empresa`,
      name: "Mente Sintética",
      url: SITE_URL,
      logo: `${SITE_URL}/icon.svg`,
      image: `${SITE_URL}/og-image.jpg`,
      description,
      sameAs: [INSTAGRAM_URL],
      contactPoint: { "@type": "ContactPoint", telephone: WHATSAPP_E164, contactType: "sales", availableLanguage: ["Portuguese"] },
      makesOffer: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name, description: s.description } })),
    },
    { "@type": "WebSite", "@id": `${SITE_URL}/#site`, url: SITE_URL, name: "Mente Sintética", inLanguage: "pt-BR", publisher: { "@id": `${SITE_URL}/#empresa` } },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#duvidas`,
      mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${jakarta.variable} ${inter.variable} ${jetbrains.variable}`}>
      <body className="min-h-screen overflow-x-hidden">
        <a href="#conteudo" className="skip-link">
          Pular para o conteúdo
        </a>
        <Providers>{children}</Providers>
        <ConsentBanner />
        <Analytics />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
