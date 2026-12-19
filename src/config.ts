// Dados centrais do site. Edite aqui.
export const SITE = {
  nome: 'Matheus Nogueira',
  nomeCompleto: 'Matheus Nogueira Albuquerque',
  cargo: 'Desenvolvedor Backend',
  descricao:
    'Portfólio e blog de Matheus Nogueira, desenvolvedor backend (Python, Django, Java, Spring Boot, SQL). Dicas e conceitos de arquitetura, mensageria e APIs.',
  email: 'matheusnogueirati@gmail.com',
  github: 'https://github.com/Nogz04',
  linkedin: 'https://www.linkedin.com/in/matheus-nogueira-albuquerque-14abb5275/',
  cidade: 'Santa Maria, RS',
  curriculo: '/curriculo-matheus-nogueira.pdf',
};

// Comentários (giscus). Preencha depois de seguir o passo a passo do README:
// https://giscus.app  -> copie repoId e categoryId.
export const GISCUS = {
  repo: 'Nogz04/Nogz04.github.io',
  repoId: '',
  category: 'Comentários',
  categoryId: '',
};

export const EXPERIENCIA = {
  empresa: 'GestãoDS',
  cargo: 'Estagiário de Desenvolvimento Backend',
  periodo: 'abr/2026 – dez/2026',
  descricao:
    'Software médico (SaaS) para gestão de clínicas e consultórios, com prontuário eletrônico, agenda, financeiro e fidelização de pacientes.',
  itens: [
    'Refatorei código legado com Clean Architecture e SOLID, separando responsabilidades entre apps Django por meio de gateways, sem imports diretos entre apps.',
    'Criei camadas anticorrupção (ACL) para integração com APIs e serviços externos.',
    'Desenvolvi endpoints e novas funcionalidades do sistema em Django REST Framework.',
    'Trabalhei em equipe com QA, tech lead, devs front-end e back-end e PMs; apresentei melhorias de arquitetura e tecnologias, fiz passagem de conhecimento e conduzi dailies.',
    'Implementei a validação de assinaturas digitais via serviços externos, atendendo requisitos do SBIS.',
    'Participei do redesign da impressão do prontuário e da refatoração da agenda, alinhando endpoints e payloads com design, front-end e QA.',
    'Implementei tarefas assíncronas com Celery e o padrão Pub/Sub; otimizei queries para reduzir o peso das requisições.',
    'Apliquei TDD, testes unitários e de integração; fluxo GitLab com branches de teste e homologação, pipelines de testes e padronização de código, SonarQube no MR, pre-commit e code review.',
    'Investiguei e corrigi bugs em produção com Sentry.',
  ],
};

export const PROJETOS = [
  {
    titulo: 'Documentação e apoio à decisão clínica com IA (TCC)',
    texto:
      'Transcrição da consulta em tempo real e estruturação do prontuário no padrão SOAP com a Gemini API, sempre com revisão e confirmação do médico. API REST com JWT, acesso por clínica, auditoria, exportação em PDF; 27 testes e 87% de cobertura.',
    stack: ['Java', 'Spring Boot', 'MySQL', 'JWT'],
    destaque: 'Aprovado com nota máxima',
    links: [
      { label: 'Backend', url: 'https://github.com/Nogz04/backend-sistema-clinico-TCC2' },
      { label: 'Frontend', url: 'https://github.com/Nogz04/frontend-sistema-clinico-TCC2' },
    ],
  },
  {
    titulo: 'Agendamento de consultas com TDD',
    texto:
      'Grade de horários, prevenção de overbooking e CPF único, desenvolvidos com TDD: 22 testes, camadas separadas, mypy, pylint, black e pre-commit.',
    stack: ['Python', 'pytest', 'Clean Architecture'],
    links: [{ label: 'Código', url: 'https://github.com/Nogz04/TDD-agendamento-consulta' }],
  },
  {
    titulo: 'Produtos com Clean Architecture',
    texto:
      'API REST de produtos com Django REST Framework, organizada em camadas (View → Service → Repository) e DTOs, como exemplo prático de Clean Architecture.',
    stack: ['Python', 'Django REST Framework', 'Clean Architecture'],
    links: [{ label: 'Código', url: 'https://github.com/Nogz04/Django-CleanArch-Produtos' }],
  },
];

export const SKILLS = [
  { grupo: 'Principal', itens: ['Python', 'Django', 'Django REST Framework', 'Celery', 'Java', 'Spring Boot', 'Spring Security', 'JWT', 'SQL (MySQL, SQL Server)'] },
  { grupo: 'Arquitetura', itens: ['Clean Architecture', 'SOLID', 'ACL', 'Gateways', 'Pub/Sub', 'MVC', 'Injeção de Dependência'] },
  { grupo: 'Qualidade e DevOps', itens: ['TDD', 'Testes unitários e de integração', 'GitLab CI/CD', 'SonarQube', 'pre-commit', 'Sentry', 'Git', 'Docker'] },
];
