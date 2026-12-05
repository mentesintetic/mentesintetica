import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/FinalCTA";
import { CookiePreferencesLink } from "@/components/CookiePreferencesLink";
import { ANALYTICS, INSTAGRAM, INSTAGRAM_URL, PRIVACY_UPDATED_AT, SITE_HOST, TRACKING_ENABLED, WHATSAPP_DISPLAY, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: "Como a Mente Sintética trata os dados de quem visita o site, em conformidade com a LGPD.",
  alternates: { canonical: "/privacidade" },
};

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="font-display text-2xl font-bold text-ice">{title}</h2>
      <div className="mt-3 space-y-3 leading-relaxed text-muted [&_strong]:text-ice">{children}</div>
    </section>
  );
}

export default function Privacidade() {
  const tools = [
    ANALYTICS.gaId && "Google Analytics 4 (Google) — contagem de visitas, páginas vistas e cliques, de forma agregada;",
    ANALYTICS.vercel && "Vercel Web Analytics (Vercel) — contagem de visitas sem cookies;",
    ANALYTICS.metaPixelId && "Pixel da Meta (Facebook/Instagram) — medição dos resultados de anúncios;",
  ].filter(Boolean) as string[];

  const wa = (
    <a href={whatsappLink("Olá! Quero falar sobre meus dados pessoais (LGPD).")} target="_blank" rel="noopener noreferrer" className="text-electric underline underline-offset-2">
      WhatsApp {WHATSAPP_DISPLAY}
    </a>
  );

  return (
    <>
      <Navbar />
      <main id="conteudo" tabIndex={-1} className="px-4 pb-24 pt-36 outline-none sm:pt-40">
        <article className="mx-auto max-w-3xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand">LGPD · Lei nº 13.709/2018</span>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-ice sm:text-5xl">
            Política de <em className="italic text-brand">Privacidade</em>
          </h1>
          <p className="mt-4 text-muted">Última atualização: {PRIVACY_UPDATED_AT}.</p>
          <p className="mt-6 text-lg leading-relaxed text-ice/85">
            Esta página explica, em linguagem simples, quais dados o site {SITE_HOST} trata, para quê e quais são os seus direitos. Resumo: o site não pede cadastro, não guarda o que você digita no
            formulário e só usa ferramentas de métricas se você permitir.
          </p>

          <Section title="1. Quem é o responsável">
            <p>
              A <strong>Mente Sintética</strong> é a responsável (controladora) pelos dados tratados neste site. Para qualquer assunto sobre privacidade, fale com a gente pelo {wa} ou pelo Instagram{" "}
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="text-electric underline underline-offset-2">
                {INSTAGRAM}
              </a>
              .
            </p>
          </Section>

          <Section title="2. Formulário de contato e botões de WhatsApp">
            <p>
              O formulário e os botões apenas montam uma mensagem e abrem o <strong>seu</strong> WhatsApp. <strong>Nada do que você digita é enviado ou armazenado por este site.</strong> Você revisa a
              mensagem e decide se quer enviá-la.
            </p>
            <p>
              Se você enviar, recebemos pelo WhatsApp o seu número, o nome do seu perfil e o conteúdo da conversa. Usamos esses dados somente para responder, fazer o diagnóstico e preparar uma proposta, a seu
              pedido (procedimentos preliminares a um contrato — art. 7º, V, da LGPD). O WhatsApp é um serviço da Meta e segue a política de privacidade dela.
            </p>
          </Section>

          <Section title="3. Métricas de visitas e cookies">
            {TRACKING_ENABLED ? (
              <>
                <p>Somente com o seu consentimento (art. 7º, I, da LGPD), usamos:</p>
                <ul className="list-disc space-y-1 pl-5">
                  {tools.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <p>
                  Essas ferramentas ajudam a entender quais seções e botões funcionam melhor. Os eventos registrados <strong>não incluem seu nome, telefone ou o texto que você digita</strong>. Você pode
                  aceitar, recusar ou escolher por categoria, e mudar de ideia a qualquer momento em <CookiePreferencesLink className="text-electric underline underline-offset-2" />.
                </p>
              </>
            ) : (
              <p>No momento, este site não usa cookies de métricas ou de publicidade. Se isso mudar, pediremos o seu consentimento antes e atualizaremos esta página.</p>
            )}
            <p>
              O site guarda no seu navegador (armazenamento local) apenas a sua escolha sobre cookies, para não perguntar de novo a cada visita.
            </p>
          </Section>

          <Section title="4. Hospedagem e segurança">
            <p>
              O site é hospedado pela <strong>Vercel</strong>, que registra dados técnicos de acesso (como endereço IP, navegador e horário) para manter o serviço funcionando e protegido contra abusos (legítimo
              interesse — art. 7º, IX, da LGPD). A conexão é sempre criptografada (HTTPS).
            </p>
          </Section>

          <Section title="5. Compartilhamento e transferência internacional">
            <p>
              Não vendemos nem alugamos dados pessoais. Os dados são tratados apenas pelos fornecedores citados acima (Vercel, Meta/WhatsApp e, se você permitir, as ferramentas de métricas), alguns com
              servidores fora do Brasil, sempre dentro das hipóteses previstas na LGPD.
            </p>
          </Section>

          <Section title="6. Por quanto tempo guardamos">
            <p>
              Conversas de WhatsApp são mantidas enquanto forem necessárias para o atendimento e a relação comercial, ou pelo prazo exigido por lei. Dados de métricas seguem o prazo de retenção configurado em cada
              ferramenta. Você pode pedir a exclusão a qualquer momento.
            </p>
          </Section>

          <Section title="7. Seus direitos">
            <p>Pela LGPD (art. 18), você pode pedir a qualquer momento:</p>
            <ul className="list-disc space-y-1 pl-5">
              <li>confirmação de que tratamos seus dados e acesso a eles;</li>
              <li>correção de dados incompletos ou desatualizados;</li>
              <li>anonimização, bloqueio ou eliminação de dados desnecessários;</li>
              <li>informação sobre com quem compartilhamos seus dados;</li>
              <li>revogação do consentimento, sem prejuízo do que foi feito antes.</li>
            </ul>
            <p>Para exercer seus direitos, fale com a gente pelo {wa}. Você também pode recorrer à Autoridade Nacional de Proteção de Dados (ANPD).</p>
          </Section>

          <Section title="8. Mudanças nesta política">
            <p>Se mudarmos a forma de tratar dados, esta página será atualizada e a data no topo será alterada.</p>
          </Section>

          <p className="mt-12">
            <a href="/" className="font-semibold text-electric hover:text-ice">
              ← Voltar para o site
            </a>
          </p>
        </article>
      </main>
      <Footer />
    </>
  );
}
