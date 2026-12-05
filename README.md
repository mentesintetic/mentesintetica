# Mente Sintética — Landing Page

Next.js 15 (App Router) · Tailwind CSS 4 · Framer Motion · Lucide React

## Rodar localmente
```bash
npm install
npm run dev   # http://localhost:3000
```

Para testar exatamente como fica no ar (com os cabeçalhos de segurança): `npm run build` e depois `npm start`.

## Publicar (Vercel)
1. Suba esta pasta para um repositório no GitHub.
2. Em vercel.com → New Project → importe o repositório (detecta Next.js sozinho).
3. Em Settings → Domains, adicione `mentesintetica.com.br` e siga as instruções de DNS.
4. Quando o domínio próprio estiver ativo, crie a variável `NEXT_PUBLIC_SITE_URL=https://mentesintetica.com.br`
   (sem ela, o site usa automaticamente o endereço de produção da Vercel).

## Métricas de visitas e conversões (LGPD)
Nada é carregado sem o consentimento do visitante. Sem nenhuma das variáveis abaixo, o aviso de cookies nem aparece.
Configure em Vercel → Settings → Environment Variables e publique de novo:

| Variável | Para quê | Exemplo |
| --- | --- | --- |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 | `G-ABC123XYZ` |
| `NEXT_PUBLIC_META_PIXEL_ID` | Pixel da Meta (anúncios no Instagram/Facebook) | `123456789012345` |
| `NEXT_PUBLIC_VERCEL_ANALYTICS` | Vercel Web Analytics (ative também em Vercel → Analytics) | `1` |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Verificação no Google Search Console (opcional) | código da meta tag |

Eventos enviados (nenhum leva nome, telefone ou texto digitado):
- `whatsapp_click` (`cta_location` = qual botão) e `generate_lead` (`servico`) → **marque os dois como "evento principal" no GA4**.
  No Pixel da Meta eles viram `Contact` e `Lead`.
- `instagram_click`, `simulator_run`, `calculator_use`, `portfolio_tab`, `portfolio_chapter`, `assistant_demo`,
  `automation_demo_run`, `service_details`, `process_step`, `faq_open`.

Os links do Instagram com `utm_source`/`utm_medium` aparecem como origem do tráfego no GA4 automaticamente.

## Estudos de caso e depoimentos
A seção fica oculta até existir conteúdo real. Para publicar, preencha `lib/cases.ts` (há um modelo comentado no arquivo)
com `autorizado: true`. A seção e o link "Cases" no menu aparecem sozinhos. Só use clientes que autorizaram e números medidos.

## Onde editar
- WhatsApp, Instagram, mensagens prontas do WhatsApp e domínio: `lib/site.ts`
- Perguntas frequentes: `lib/faq.ts` (também alimentam os dados estruturados do Google)
- Estudos de caso e depoimentos: `lib/cases.ts`
- Foto do fundador: `public/fundador.webp`
- Imagem de compartilhamento (WhatsApp/Instagram): `public/og-image.jpg`
- Título, descrição e dados estruturados (SEO): `app/layout.tsx`
- Política de privacidade: `app/privacidade/page.tsx`
- Cabeçalhos de segurança: `next.config.ts`
- Seções: `components/`
- Vídeo do portfólio (loja demonstrativa NŌMA): `public/videos/noma-demo.mp4` / `.webm` / `-poster.jpg`;
  capítulos em `components/Portfolio.tsx` (`chapters`).

## Vídeo da loja NŌMA
O site mostra só o vídeo. O código da loja (para regravar o vídeo ou reaproveitar) fica fora do site, em
`../loja-noma-demo/` — o `LEIA-ME.txt` de lá explica como restaurar por um tempo, gravar e retirar de novo.
Fotos da loja: [Unsplash](https://unsplash.com/license) (uso comercial gratuito) — peças: Engin Akyurt; capa: Segun Tóriọlá;
lookbook: Kate Gliz. A marca NŌMA, os preços e as políticas da loja são fictícios.
