export type Categoria = 'principal' | 'arquitetura' | 'qualidade';

export const CATEGORIAS: Record<Categoria, string> = {
  principal: 'Principal',
  arquitetura: 'Arquitetura',
  qualidade: 'Qualidade e DevOps',
};

export interface Skill {
  nome: string;      // nome completo
  rotulo: string;    // texto curto que cabe na tecla
  tecla: string;     // tecla do teclado real que aciona esta skill
  cat: Categoria;
  cor: string;       // cor da tecla
  frase: string;     // fala exibida no terminal ao apertar a tecla
}

// Ordem = posição no teclado (layout QWERTY: 10 + 9 + 5 teclas).
export const SKILLS_TECLAS: Skill[] = [
  { nome: 'Python', rotulo: 'Py', tecla: 'q', cat: 'principal', cor: '#2f7fd8', frase: 'Linguagem de programação que uso no dia a dia no back-end, com 8 meses de Django em produção.' },
  { nome: 'Django', rotulo: 'Dj', tecla: 'w', cat: 'principal', cor: '#16875a', frase: 'Framework web em Python. Traz ORM, autenticação, painel administrativo e migrações de banco prontos.' },
  { nome: 'Django REST Framework', rotulo: 'DRF', tecla: 'e', cat: 'principal', cor: '#d9453f', frase: 'Extensão do Django para criar APIs REST: serializers, views e permissões. Uso em produção.' },
  { nome: 'Celery', rotulo: 'Cel', tecla: 'r', cat: 'principal', cor: '#4d9d2a', frase: 'Executa tarefas em segundo plano, como envio de e-mails e processamentos longos, fora da requisição HTTP.' },
  { nome: 'Java', rotulo: 'Java', tecla: 't', cat: 'principal', cor: '#ef8a17', frase: 'Linguagem orientada a objetos e fortemente tipada. Utilizei no meu TCC, em diversos projetos e na maior parte da faculdade.' },
  { nome: 'Spring Boot', rotulo: 'Spring', tecla: 'y', cat: 'principal', cor: '#3fae49', frase: 'Framework Java para criar APIs REST com configuração inicial mínima e servidor embutido.' },
  { nome: 'Spring Security', rotulo: 'Sec', tecla: 'u', cat: 'principal', cor: '#1f2937', frase: 'Módulo do Spring que cuida de autenticação (quem é você) e autorização (o que você pode acessar).' },
  { nome: 'JWT', rotulo: 'JWT', tecla: 'i', cat: 'principal', cor: '#d63384', frase: 'Token assinado com três partes (header, payload e assinatura) que identifica o usuário sem precisar de sessão no servidor.' },
  { nome: 'SQL (MySQL, SQL Server)', rotulo: 'SQL', tecla: 'o', cat: 'principal', cor: '#1fa2c9', frase: 'Linguagem de consulta a bancos relacionais. Já otimizei consultas lentas em produção.' },
  { nome: 'Clean Architecture', rotulo: 'Clean', tecla: 'p', cat: 'arquitetura', cor: '#8b5cf6', frase: 'Organização do código em camadas em que as regras de negócio não dependem de framework nem de banco de dados.' },
  { nome: 'SOLID', rotulo: 'SOLID', tecla: 'a', cat: 'arquitetura', cor: '#e8731a', frase: 'Cinco princípios de design orientado a objetos que deixam o código mais fácil de manter e de testar.' },
  { nome: 'ACL', rotulo: 'ACL', tecla: 's', cat: 'arquitetura', cor: '#0e9f9f', frase: 'Anti-Corruption Layer: camada que traduz dados de sistemas externos para o modelo do meu domínio.' },
  { nome: 'Gateways', rotulo: 'Gate', tecla: 'd', cat: 'arquitetura', cor: '#5865f2', frase: 'Interfaces que permitem que apps Django conversem entre si sem importar o código um do outro diretamente.' },
  { nome: 'Pub/Sub', rotulo: 'P/S', tecla: 'f', cat: 'arquitetura', cor: '#d9453f', frase: 'Padrão de mensageria em que quem publica um evento não conhece quem o consome. Cada assinante recebe sua cópia.' },
  { nome: 'MVC', rotulo: 'MVC', tecla: 'g', cat: 'arquitetura', cor: '#2f7fd8', frase: 'Padrão que separa o sistema em Model (dados), View (apresentação) e Controller (fluxo da requisição).' },
  { nome: 'Injeção de Dependência', rotulo: 'DI', tecla: 'h', cat: 'arquitetura', cor: '#7c3aed', frase: 'Técnica em que uma classe recebe de fora as dependências de que precisa, em vez de criá-las por conta própria.' },
  { nome: 'TDD', rotulo: 'TDD', tecla: 'j', cat: 'qualidade', cor: '#2e9d4f', frase: 'Desenvolvimento orientado a testes: escrever o teste que falha, fazer passar e depois refatorar.' },
  { nome: 'Testes unitários e de integração', rotulo: 'Testes', tecla: 'k', cat: 'qualidade', cor: '#1fa2c9', frase: 'Unitários verificam uma unidade isolada do código. Os de integração verificam várias partes funcionando juntas.' },
  { nome: 'GitLab CI/CD', rotulo: 'CI/CD', tecla: 'l', cat: 'qualidade', cor: '#e8731a', frase: 'Pipeline que roda testes e verificações automaticamente a cada merge request e prepara a entrega.' },
  { nome: 'SonarQube', rotulo: 'Sonar', tecla: 'z', cat: 'qualidade', cor: '#3b82f6', frase: 'Ferramenta de análise estática que aponta bugs, vulnerabilidades e trechos de código difíceis de manter.' },
  { nome: 'pre-commit', rotulo: 'pre-c', tecla: 'x', cat: 'qualidade', cor: '#1f2937', frase: 'Roda black, pylint e mypy automaticamente antes de cada commit para manter padrão e achar erros cedo.' },
  { nome: 'Sentry', rotulo: 'Sentry', tecla: 'c', cat: 'qualidade', cor: '#8b5cf6', frase: 'Monitora erros em produção e registra o stack trace e o contexto de cada exceção.' },
  { nome: 'Git', rotulo: 'Git', tecla: 'v', cat: 'qualidade', cor: '#e5484d', frase: 'Sistema de controle de versão: guarda o histórico do código e permite trabalhar em branches e revisar mudanças.' },
  { nome: 'Docker', rotulo: 'Dock', tecla: 'b', cat: 'qualidade', cor: '#1f8fe0', frase: 'Empacota a aplicação e suas dependências em contêineres, para rodar igual em qualquer ambiente.' },
];
