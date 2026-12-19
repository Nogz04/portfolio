export const EXPERIENCIA = {
  empresa: 'GestãoDS',
  cargo: 'Estagiário de Desenvolvimento Backend',
  periodo: 'abr/2026 – dez/2026',
  descricao:
    'Healthtech gaúcha de software médico (SaaS) para gestão de clínicas e consultórios, com prontuário eletrônico, agenda, financeiro e fidelização de pacientes, usado por milhares de clínicas no Brasil.',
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
