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
  { nome: 'Python', rotulo: 'Py', tecla: 'q', cat: 'principal', cor: '#2f7fd8', frase: 'Minha linguagem do dia a dia: 8 meses de Django em produção.' },
  { nome: 'Django', rotulo: 'Dj', tecla: 'w', cat: 'principal', cor: '#16875a', frase: 'Baterias inclusas. O ORM faz metade do trabalho.' },
  { nome: 'Django REST Framework', rotulo: 'DRF', tecla: 'e', cat: 'principal', cor: '#d9453f', frase: 'Serializer vai, serializer vem. Endpoints no ar.' },
  { nome: 'Celery', rotulo: 'Cel', tecla: 'r', cat: 'principal', cor: '#4d9d2a', frase: 'Tarefa pesada? Joga na fila e segue a vida.' },
  { nome: 'Java', rotulo: 'Java', tecla: 't', cat: 'principal', cor: '#ef8a17', frase: 'Meu TCC é em Java: 27 testes e 87% de cobertura.' },
  { nome: 'Spring Boot', rotulo: 'Spring', tecla: 'y', cat: 'principal', cor: '#3fae49', frase: 'Sobe uma API REST em minutos. O starter faz o resto.' },
  { nome: 'Spring Security', rotulo: 'Sec', tecla: 'u', cat: 'principal', cor: '#1f2937', frase: 'Quem entra? Só quem tem token e permissão.' },
  { nome: 'JWT', rotulo: 'JWT', tecla: 'i', cat: 'principal', cor: '#d63384', frase: 'Três partes separadas por ponto e uma assinatura que importa.' },
  { nome: 'SQL (MySQL, SQL Server)', rotulo: 'SQL', tecla: 'o', cat: 'principal', cor: '#1fa2c9', frase: 'Query pesada não passa batida: otimizei várias em produção.' },
  { nome: 'Clean Architecture', rotulo: 'Clean', tecla: 'p', cat: 'arquitetura', cor: '#8b5cf6', frase: 'As dependências apontam para dentro. Sempre.' },
  { nome: 'SOLID', rotulo: 'SOLID', tecla: 'a', cat: 'arquitetura', cor: '#e8731a', frase: 'Cinco letras que salvam o código legado.' },
  { nome: 'ACL', rotulo: 'ACL', tecla: 's', cat: 'arquitetura', cor: '#0e9f9f', frase: 'Camada anticorrupção: o mundo externo não suja o meu domínio.' },
  { nome: 'Gateways', rotulo: 'Gate', tecla: 'd', cat: 'arquitetura', cor: '#5865f2', frase: 'Apps Django conversando sem import direto entre si.' },
  { nome: 'Pub/Sub', rotulo: 'P/S', tecla: 'f', cat: 'arquitetura', cor: '#d9453f', frase: 'Publica, assina e deixa a mensagem cuidar do resto.' },
  { nome: 'MVC', rotulo: 'MVC', tecla: 'g', cat: 'arquitetura', cor: '#2f7fd8', frase: 'O clássico que ainda ensina muito.' },
  { nome: 'Injeção de Dependência', rotulo: 'DI', tecla: 'h', cat: 'arquitetura', cor: '#7c3aed', frase: 'Quem precisa de algo recebe. Ninguém sai criando por aí.' },
  { nome: 'TDD', rotulo: 'TDD', tecla: 'j', cat: 'qualidade', cor: '#2e9d4f', frase: 'Red, green, refactor. Primeiro o teste, depois a coragem.' },
  { nome: 'Testes unitários e de integração', rotulo: 'Testes', tecla: 'k', cat: 'qualidade', cor: '#1fa2c9', frase: 'Dormir tranquilo depois do deploy é uma feature.' },
  { nome: 'GitLab CI/CD', rotulo: 'CI/CD', tecla: 'l', cat: 'qualidade', cor: '#e8731a', frase: 'Pipeline verde, MR aprovado, dia ganho.' },
  { nome: 'SonarQube', rotulo: 'Sonar', tecla: 'z', cat: 'qualidade', cor: '#3b82f6', frase: 'O Sonar olha cada MR. E ele sempre olha.' },
  { nome: 'pre-commit', rotulo: 'pre-c', tecla: 'x', cat: 'qualidade', cor: '#1f2937', frase: 'black, pylint e mypy antes do commit. Disciplina automática.' },
  { nome: 'Sentry', rotulo: 'Sentry', tecla: 'c', cat: 'qualidade', cor: '#8b5cf6', frase: 'Bug em produção? Eu vejo o stack trace antes do café esfriar.' },
  { nome: 'Git', rotulo: 'Git', tecla: 'v', cat: 'qualidade', cor: '#e5484d', frase: "git commit -m 'agora vai'. E foi." },
  { nome: 'Docker', rotulo: 'Dock', tecla: 'b', cat: 'qualidade', cor: '#1f8fe0', frase: 'Na minha máquina funciona. E na sua também.' },
];
