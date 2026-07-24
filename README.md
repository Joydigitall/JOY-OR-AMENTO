# JOY — Landing page de agência digital

Landing page premium feita com **Next.js 15 (App Router)**, TypeScript e Tailwind CSS. A experiência usa Framer Motion e Lenis para transições e rolagem suaves, com arquitetura de componentes e SEO já configurados.

## Começar

```bash
npm install
npm run dev
```

Abra `http://localhost:3000` no navegador. Para uma versão de produção, execute `npm run build` e `npm start`.

## Personalização rápida

- Coloque imagens de trabalhos em `public/projects/`. Elas entram automaticamente no portfólio.
- Atualize domínio, redes e e-mail em `app/layout.tsx`, `app/robots.ts`, `app/sitemap.ts` e `components/cta-footer.tsx`.
- Os textos de serviços, planos e depoimentos ficam centralizados em `lib/content.ts`.

## Estrutura

```text
app/             Rotas, layout, SEO e estilos globais
components/      Seções e elementos reutilizáveis da interface
lib/             Conteúdo e leitura dinâmica de projetos
public/projects/ Imagens do portfólio
```

## Recursos incluídos

- Design responsivo, acessível e compatível com preferência de movimento reduzido
- Navbar que reage ao scroll e menu móvel
- Hero cinematográfico, portfólio com modal, planos em interface de telefone e depoimentos automáticos
- Metadados, Open Graph, Twitter Card, `robots.txt`, sitemap e Schema.org
- Sem dependência de imagens externas: enquanto a pasta de projetos estiver vazia, o site mostra composições visuais próprias.
