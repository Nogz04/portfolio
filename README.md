# Matheus Nogueira · Portfólio

Este é o repositório do meu site pessoal: [nogz04.github.io/portfolio](https://nogz04.github.io/portfolio/).

## Sobre mim

Sou **Matheus Nogueira Albuquerque**, desenvolvedor backend, bacharel em Ciência da Computação pela Universidade Franciscana (UFN), em Santa Maria, RS.

Trabalho com **Python/Django** e **Java/Spring Boot**, e tenho experiência com **Clean Architecture, SOLID, TDD, Pub/Sub e Celery**, além de pipelines de qualidade com GitLab CI e SonarQube. Atuei como estagiário de desenvolvimento backend na GestãoDS, em um software médico (SaaS) em produção.

Meu TCC, um sistema de documentação e apoio à decisão clínica com IA, foi **aprovado com nota máxima**.

- GitHub: [github.com/Nogz04](https://github.com/Nogz04)
- LinkedIn: [linkedin.com/in/matheus-nogueira-albuquerque-14abb5275](https://www.linkedin.com/in/matheus-nogueira-albuquerque-14abb5275/)
- E-mail: matheusnogueirati@gmail.com

## Sobre o site

O site reúne meu currículo, minha experiência, meus projetos e um blog onde escrevo sobre conceitos e dicas de backend, como mensageria, idempotência e arquitetura, sempre com exemplos simples.

- **Início:** apresentação, experiência, habilidades, projetos e contato.
- **Blog:** textos curtos e didáticos, com filtro por tema e feed RSS.
- **Currículo:** disponível para baixar em PDF.
- **Visual:** tema escuro, responsivo, pensado para celular e computador.

Foi construído com Astro, React, TypeScript e Tailwind CSS, e publicado no GitHub Pages.

## Estrutura do projeto

```
src/
├── pages/          rotas do site (só montam as páginas)
├── layouts/        estrutura comum a todas as páginas
├── components/
│   ├── layout/     cabeçalho e rodapé
│   ├── sections/   seções da página inicial
│   ├── blog/       cartão de post, filtro de temas, comentários
│   └── ui/         peças reutilizáveis (ex.: texto animado)
├── data/           conteúdo do site (experiência, projetos, habilidades...)
├── lib/            regras de apoio (posts, datas)
├── content/blog/   os posts, em Markdown
└── styles/         estilos globais e tema
```
