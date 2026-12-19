export const PROJETOS = [
  {
    titulo: 'Documentação e apoio à decisão clínica com IA (TCC)',
    texto:
      'Transcrição da consulta em tempo real e estruturação do prontuário no padrão SOAP com a Gemini API, sempre com revisão e confirmação do médico. API REST com JWT, acesso restrito por clínica, auditoria, exportação em PDF e retentativas com modelo reserva; 27 testes e 87% de cobertura.',
    stack: ['Java', 'Spring Boot', 'MySQL', 'JWT'],
    destaque: 'Aprovado com nota máxima',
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
