import type { gsap } from 'gsap';

// Utilitários compartilhados pelas simulações dos posts (SVG, tempo e visibilidade).
export const NS = 'http://www.w3.org/2000/svg';

export function el<K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number> = {}, pai?: Element) {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
  pai?.appendChild(e);
  return e;
}

export const reduzido = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
/** duração em segundos; encurta quando o usuário pede menos movimento */
export const D = (s: number) => (reduzido() ? Math.min(s, 0.12) : s);
export const aleatorio = (a: number, b: number) => a + Math.random() * (b - a);
export const esperar = (s: number) => new Promise<void>((r) => setTimeout(r, s * 1000));

/** chama cb(true/false) conforme o elemento entra ou sai da tela */
export function observar(raiz: Element, cb: (visivel: boolean) => void) {
  new IntersectionObserver(([e]) => cb(e.isIntersecting), { threshold: 0.3 }).observe(raiz);
}

/** converte o fim de um tween do GSAP em uma Promise */
export function fim(tw: gsap.core.Animation) {
  return new Promise<void>((res) => tw.eventCallback('onComplete', () => res()));
}
