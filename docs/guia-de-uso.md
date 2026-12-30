# Guia de uso (para mim)

## Rodar no computador
```bash
npm install
npm run dev     # http://localhost:4321/portfolio/
npm run build   # gera a pasta dist/
```

## Escrever um post
Crie um arquivo em `src/content/blog/`, por exemplo `select-related.md`:

```md
---
titulo: "select_related vs prefetch_related"
resumo: "Como evitar o problema do N+1 no Django."
data: 2026-12-20
tags: ["django", "banco-de-dados"]
rascunho: false   # true esconde o post enquanto escrevo
---

Texto em Markdown aqui...
```

Depois: `git add . && git commit -m "novo post" && git push`. O deploy é automático.
O nome do arquivo vira o endereço (`/blog/select-related`). Para linkar outro post, use link relativo: `[texto](../select-related/)`.

## Publicar (GitHub Pages)
1. Repositório público `Nogz04/portfolio`, branch `main`. O site fica em https://nogz04.github.io/portfolio/
2. Settings → Pages → Build and deployment → Source: **GitHub Actions**.
3. O workflow `.github/workflows/deploy.yml` publica a cada push.

Para domínio próprio: Settings → Pages → Custom domain; em `astro.config.mjs`, trocar `site` pelo domínio e apagar a linha `base`.

## Ativar comentários (giscus)
1. Settings → General → Features → habilitar **Discussions**.
2. Em Discussions, criar a categoria `Comentários` do tipo **Announcement**.
3. Instalar o app https://github.com/apps/giscus no repositório.
4. Em https://giscus.app, escolher o repositório e a categoria, e copiar `repoId` e `categoryId`.
5. Colar os dois em `src/data/giscus.ts` e fazer push.

Enquanto os IDs estiverem vazios, nenhuma área de comentários aparece nos posts.

## Onde editar o conteúdo
- `src/data/`: nome e links (`site.ts`), experiência, projetos, landing pages (`landings.ts`), habilidades e formação.
- `src/content/blog/`: posts.
- `src/components/ui/Typing.tsx`: frases animadas do início.
- `public/foto.jpg` e `public/curriculo-matheus-nogueira.pdf`: foto e currículo.
- `src/styles/global.css`: cores e fontes (`@theme`).
