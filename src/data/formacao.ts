export const FORMACAO = {
  curso: 'Bacharelado em Ciência da Computação',
  instituicao: 'Universidade Franciscana (UFN)',
  periodo: '2023–2026',
  idiomas: [{ nome: 'Português (nativo).' }, { nome: 'Inglês (básico: leitura técnica e conversação).' }],
  cursos: [
    { nome: 'Python (UFN Oportunidades).' },
    { nome: 'Cursos de IA aplicada, Viver de IA (2026):', detalhe: 'Engenharia de Prompt, Claude AI, Claude Cowork, ChatGPT, Gemini, GPT Agents e Conceitos de AI.' },
  ],
  complementar: 'C, HTML, CSS, Tailwind, React e MongoDB',
};

// Disciplinas e atividades acadêmicas (baseado nos repositórios do GitHub)
export const ACADEMICO = {
  curso: 'Bacharelado em Ciência da Computação',
  instituicao: 'Universidade Franciscana (UFN)',
  periodo: 'jan/2023 – dez/2026',
  destaque: 'TCC com IA e transcrição de fala para prontuários, aprovado com nota máxima.',
  grupos: [
    {
      titulo: 'Engenharia de software e backend',
      itens: ['Projeto de Software (Spring Boot)', 'Programação Orientada a Objetos (Java)', 'Laboratório de Desenvolvimento de Software', 'Estrutura de Dados', 'Pesquisa e Ordenação', 'Projeto e Implementação de Banco de Dados'],
    },
    {
      titulo: 'Sistemas e infraestrutura',
      itens: ['Sistemas Operacionais', 'Sistemas Distribuídos (chat multicast, pool de threads)', 'Redes de Computadores e Comunicação de Dados', 'Programação Paralela', 'Segurança Digital', 'Sistemas Embarcados e Digitais'],
    },
    {
      titulo: 'IA, dados e saúde',
      itens: ['Inteligência Artificial', 'Tecnologias Inteligentes Aplicadas à Saúde (TIAS)', 'Modelagem e Simulação', 'Otimização Computacional', 'Python, Pandas e IA'],
    },
    {
      titulo: 'Fundamentos e outras áreas',
      itens: ['Compiladores', 'Linguagens Formais e Autômatos', 'Lógica para Computação', 'Computação Gráfica (OpenGL)', 'Aplicativos Móveis (React Native e Flutter)', 'Experiência do Usuário', 'Inovação e Empreendedorismo'],
    },
  ],
};
