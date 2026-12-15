# Entre Fatos

Portal editorial responsivo feito com Astro e conteúdo em Markdown.

## Começar

```sh
npm install
npm run dev
```

Abra o endereço local mostrado pelo Astro (normalmente `http://localhost:4321`). Para gerar a versão estática, use `npm run build`.

## Publicar um artigo

Crie um arquivo `.md` dentro de `src/content/posts/` e preencha o frontmatter:

```md
---
title: "Título do artigo"
publishedAt: 2026-05-01
category: Direito
summary: "Um resumo curto para a página inicial."
author: "Nome da autora"
readingTime: "5 min de leitura"
featured: false
---

Texto do artigo em Markdown.
```

Categorias aceitas: `Direito`, `Notícias` e `Curiosidades`. Marque `featured: true` para escolher o artigo em destaque na página inicial.
