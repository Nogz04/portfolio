export const PROJETOS = [
  {
    titulo: 'Documentação e apoio à decisão clínica com IA (TCC)',
    texto:
      'Transcrição da consulta em tempo real e estruturação do prontuário no padrão SOAP com a Gemini API, sempre com revisão e confirmação do médico. API REST com JWT, acesso restrito por clínica, auditoria, exportação em PDF e retentativas com modelo reserva; 27 testes e 87% de cobertura.',
    stack: ['Java', 'Spring Boot', 'MySQL', 'JWT'],
    destaque: 'Aprovado com nota máxima',
    telas: [
      { src: '/projetos/sistema-clinico-painel.webp', legenda: 'Tela principal, com dados fictícios' },
      { src: '/projetos/sistema-clinico.webp', legenda: 'Tela de acesso' },
    ],
    leitura: {
      texto: 'Para ler o texto do TCC, acesse o TFG Online da UFN e pesquise por:',
      passos: ['Nome: Matheus Nogueira Albuquerque', 'Curso: Ciência da Computação'],
    },
    links: [
      { label: 'Ler o TCC (TFG Online)', url: 'https://tfgonline.lapinf.ufn.edu.br/' },
      { label: 'Código do Backend', url: 'https://github.com/Nogz04/backend-sistema-clinico-TCC2' },
      { label: 'Código do Frontend', url: 'https://github.com/Nogz04/frontend-sistema-clinico-TCC2' },
    ],
  },
  {
    titulo: 'Controle financeiro: API e painel',
    texto:
      'API REST em Django REST Framework com filtros por tipo, categoria e busca textual, e um endpoint de resumo (receitas, despesas e saldo) calculado no backend. O painel em React consome a API.',
    stack: ['Python', 'Django REST Framework', 'React', 'Tailwind'],
    links: [
      { label: 'Código do Backend', url: 'https://github.com/Nogz04/backend-projeto-financeiro-djangorest' },
      { label: 'Código do Frontend', url: 'https://github.com/Nogz04/frontend-projeto-financeiro-djangorest' },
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
  {
    titulo: 'Detector de fake news com aprendizado contínuo',
    texto:
      'Classificador de notícias com processamento de linguagem natural: TF-IDF e Regressão Logística (scikit-learn), servido por uma interface web em Flask. O feedback dos usuários é registrado, revisado e usado para retreinar o modelo.',
    stack: ['Python', 'scikit-learn', 'Pandas', 'Flask'],
    links: [{ label: 'Código', url: 'https://github.com/Nogz04/Detector_FakeNews' }],
  },
  {
    titulo: 'Predição em saúde: comparação de modelos',
    texto:
      'Estudo em notebook que compara sete classificadores (Regressão Logística, KNN, SVM, Naive Bayes, Árvore de Decisão, Random Forest e Gradient Boosting) em duas bases de dados, com separação treino/teste, validação cruzada estratificada, F1 e matriz de confusão.',
    stack: ['Python', 'scikit-learn', 'Pandas', 'Jupyter'],
    links: [{ label: 'Código', url: 'https://github.com/Nogz04/tias' }],
  },
];
