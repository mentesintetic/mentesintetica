import { ArrowUpRight, Quote } from "lucide-react";
import Image from "next/image";
import { Heading, Reveal, SectionTag } from "./Reveal";
import { TEM_PROVA_SOCIAL, casosPublicados, depoimentosPublicados } from "@/lib/cases";

/**
 * Estudos de caso e depoimentos reais.
 * Fica oculta (não renderiza nada) até existir conteúdo autorizado em lib/cases.ts.
 */
export function CaseStudies() {
  if (!TEM_PROVA_SOCIAL) return null;

  return (
    <section id="cases" aria-labelledby="cases-titulo" className="px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-3xl text-center">
          <SectionTag>Cases</SectionTag>
          <Heading id="cases-titulo" className="mt-5 text-4xl sm:text-5xl" text="Resultados de *clientes reais*" />
          <p className="mt-5 text-lg text-muted">Projetos publicados com autorização de cada cliente.</p>
        </Reveal>

        {casosPublicados.length > 0 && (
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {casosPublicados.map((c, i) => (
              <Reveal key={c.cliente} delay={i * 0.08}>
                <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-graphite">
                  {c.imagem && (
                    <div className="relative aspect-video bg-ink">
                      <Image src={c.imagem} alt={`Projeto da ${c.cliente}`} fill sizes="(max-width: 768px) 100vw, 560px" className="object-cover" />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-7">
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand">
                      {c.servico} · {c.segmento}
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-bold text-ice">{c.cliente}</h3>
                    <dl className="mt-5 space-y-4 text-sm">
                      <div>
                        <dt className="font-semibold text-ice">Desafio</dt>
                        <dd className="mt-1 text-muted">{c.desafio}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-ice">Solução</dt>
                        <dd className="mt-1 text-muted">{c.solucao}</dd>
                      </div>
                      <div className="rounded-2xl border border-brand/30 bg-brand/[0.06] p-4">
                        <dt className="font-semibold text-brand-soft">Resultado</dt>
                        <dd className="mt-1 text-ice">{c.resultado}</dd>
                      </div>
                    </dl>
                    {c.link && (
                      <a href={c.link} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-electric hover:text-ice">
                        Ver projeto <ArrowUpRight className="h-4 w-4" aria-hidden />
                        <span className="sr-only"> (abre em nova aba)</span>
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}

        {depoimentosPublicados.length > 0 && (
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {depoimentosPublicados.map((d, i) => (
              <Reveal key={`${d.nome}-${d.empresa}`} delay={i * 0.08}>
                <figure className="flex h-full flex-col rounded-3xl border border-line bg-graphite p-7">
                  <Quote className="h-6 w-6 text-brand" aria-hidden />
                  <blockquote className="mt-4 flex-1 text-ice/90">“{d.texto}”</blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    {d.foto && <Image src={d.foto} alt="" width={44} height={44} className="h-11 w-11 rounded-full object-cover" />}
                    <span>
                      <span className="block font-semibold text-ice">{d.nome}</span>
                      <span className="block text-sm text-muted">
                        {d.cargo} · {d.empresa}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
