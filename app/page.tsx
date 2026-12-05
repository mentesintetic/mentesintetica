import { PageTransition } from "@/components/PageTransition";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { BeforeAfter } from "@/components/BeforeAfter";
import { Solutions } from "@/components/Solutions";
import { Portfolio } from "@/components/Portfolio";
import { Simulator } from "@/components/Simulator";
import { Calculator } from "@/components/Calculator";
import { HowItWorks } from "@/components/HowItWorks";
import { CaseStudies } from "@/components/CaseStudies";
import { Founder } from "@/components/Founder";
import { FAQ } from "@/components/FAQ";
import { FinalCTA, Footer } from "@/components/FinalCTA";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

/**
 * Ordem pensada para conversão:
 * problema → serviços → demonstrações → simulador/calculadora → como contratar →
 * cases (ocultos até haver conteúdo real) → quem está por trás → dúvidas → contato
 */
export default function Home() {
  return (
    <>
      <PageTransition />
      <Navbar />
      <main id="conteudo" tabIndex={-1} className="outline-none">
        <Hero />
        <Marquee />
        <BeforeAfter />
        <Solutions />
        <Portfolio />
        <Simulator />
        <Calculator />
        <HowItWorks />
        <CaseStudies />
        <Founder />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
