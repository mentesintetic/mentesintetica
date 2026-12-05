/**
 * ESTUDOS DE CASO E DEPOIMENTOS
 * --------------------------------------------------------------------------
 * A seção fica OCULTA no site enquanto as listas abaixo estiverem vazias.
 * Ela aparece sozinha (com link no menu) quando houver pelo menos um item com
 * `autorizado: true`.
 *
 * Regras para manter a confiança do site:
 *  1. Só publique clientes REAIS que autorizaram a divulgação (de preferência por escrito).
 *  2. Em "resultado", use apenas números que você mediu (ex.: "tempo de resposta caiu de 2 h para 5 min
 *     em 30 dias, segundo o painel do WhatsApp"). Se não houver número, descreva o que mudou.
 *  3. Depoimentos devem ser cópia fiel do que o cliente escreveu ou falou.
 *  4. Fotos e logos só com permissão. Coloque os arquivos em /public/cases/.
 *
 * Exemplo para copiar (preencha e mude `autorizado` para true):
 *
 *  {
 *    cliente: "Nome da empresa",
 *    segmento: "Clínica odontológica",
 *    servico: "Assistentes de IA",
 *    desafio: "O que o cliente enfrentava antes.",
 *    solucao: "O que foi construído.",
 *    resultado: "O que mudou, com números medidos.",
 *    imagem: "/cases/nome-da-empresa.webp",
 *    link: "https://site-do-cliente.com.br",
 *    autorizado: true,
 *  }
 */

export type Servico = "Criação de Sites" | "Assistentes de IA" | "Automação Empresarial";

export type CaseStudy = {
  cliente: string;
  segmento: string;
  servico: Servico;
  desafio: string;
  solucao: string;
  resultado: string;
  imagem?: string;
  link?: string;
  autorizado: boolean;
};

export type Depoimento = {
  nome: string;
  cargo: string;
  empresa: string;
  texto: string;
  foto?: string;
  autorizado: boolean;
};

export const CASES: CaseStudy[] = [];

export const DEPOIMENTOS: Depoimento[] = [];

export const casosPublicados = CASES.filter((c) => c.autorizado);
export const depoimentosPublicados = DEPOIMENTOS.filter((d) => d.autorizado);
export const TEM_PROVA_SOCIAL = casosPublicados.length + depoimentosPublicados.length > 0;
