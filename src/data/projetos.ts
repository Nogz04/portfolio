export const PROJETOS: {
  titulo: string; texto: string; stack: string[]; destaque?: string; nota?: string; links: { label: string; url: string }[];
}[] = [
  {
    titulo: 'Documentação e apoio à decisão clínica com IA (TCC)',
    texto:
      'Transcrição da consulta em tempo real e estruturação do prontuário no padrão SOAP com a Gemini API, sempre com revisão e confirmação do médico. API REST com JWT, acesso por clínica, auditoria, exportação em PDF; 27 testes e 87% de cobertura.',
    stack: ['Java', 'Spring Boot', 'MySQL', 'JWT'],
    destaque: 'Aprovado com nota máxima',
    nota: 'Artigo completo no TFG Online da UFN: busque pelo meu nome (Matheus Nogueira Albuquerque) ou pelo orientador (Ricardo Frohlich da Silva) e selecione o curso Ciência da Computação.',
    links: [
      { label: 'Backend', url: 'https://github.com/Nogz04/backend-sistema-clinico-TCC2' },
      { label: 'Frontend', url: 'https://github.com/Nogz04/frontend-sistema-clinico-TCC2' },
      { label: 'Artigo (TFG Online UFN)', url: 'https://tfgonline.lapinf.ufn.edu.br/' },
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
