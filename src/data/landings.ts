// Landing pages publicadas. "capa" e "video" ficam em public/landing/ (proporção 16:10).
export interface Landing {
  titulo: string;
  tipo: string;
  texto: string;
  stack: string[];
  url: string;
  capa: string;
  video: string;
}

export const LANDINGS: Landing[] = [
  {
    titulo: 'Patrícia Campos Rickes',
    tipo: 'Artesã de bonecos e mascotes',
    texto:
      'Portfólio da artesã Patrícia Campos Rickes, que há 23 anos desenvolve bonecos, fantoches, mascotes e fantasias para apresentações, com encomendas para todo o Brasil. Ela também faz a decoração de formaturas escolares e eventos de igreja.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Cloudflare Pages'],
    url: 'https://patricia-rickes.pages.dev/',
    capa: '/landing/patricia-rickes.webp',
    video: '/landing/patricia-rickes.mp4',
  },
];
