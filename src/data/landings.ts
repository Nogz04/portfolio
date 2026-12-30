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
      'Página de divulgação para uma artesã com 23 anos de profissão: cada tipo de trabalho tem o seu próprio cenário, as fotos abrem em tamanho grande e o pedido de orçamento já chega pronto no WhatsApp dela.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Cloudflare Pages'],
    url: 'https://patricia-rickes.pages.dev/',
    capa: '/landing/patricia-rickes.webp',
    video: '/landing/patricia-rickes.mp4',
  },
];
