import { gsap } from 'gsap';
import { el, observar, reduzido } from './util';

// Base das simulações "passo a passo" (Reiniciar + Câmera lenta, toca ao aparecer na tela).
export class Cancelado extends Error {}

export interface Ctx {
  svg: SVGSVGElement;
  camada: SVGGElement;
  q: <T extends Element>(s: string) => T;
  dur: (s: number) => number;
  espera: (s: number) => Promise<void>;
  anima: (tw: gsap.core.Tween) => Promise<void>;
  passo: (n: number, txt: string) => void;
  pulso: (g: Element, cor?: string) => void;
  pacote: (tipo: 'req' | 'resp', texto: string, x: number, y: number, larg: number, cor?: string) => SVGGElement;
  contar: (txt: SVGTextElement, de: number, para: number, cor: string, fmt?: (n: number) => string) => void;
  resultado: (txt: string, bom: boolean) => void;
  aviso: (txt: string) => void;
  semAviso: () => void;
}

export const VERDE = '#1f9d55';
export const VERMELHO = '#e5484d';

export function montaSim(raiz: HTMLElement, cfg: { limpar: () => void; rodar: (c: Ctx) => Promise<void> }) {
  if (raiz.dataset.ok) return;
  raiz.dataset.ok = '1';
  const total = Number(raiz.dataset.total || 5);
  const svg = raiz.querySelector('svg')! as SVGSVGElement;
  const camada = svg.querySelector<SVGGElement>('.camada')!;
  const status = raiz.querySelector<HTMLElement>('.sim-status')!;
  const passoEl = raiz.querySelector<HTMLElement>('.sim-passo')!;
  const q = <T extends Element>(s: string) => svg.querySelector<T>(s)!;
  const resultadoEl = q<SVGTextElement>('.resultado');
  const rbarra = q<SVGGElement>('.rbarra');
  const rrect = rbarra.querySelector('rect')!;
  const avisoEl = q<SVGTextElement>('.aviso');
  const btnReiniciar = raiz.querySelector<HTMLButtonElement>('[data-act="reiniciar"]')!;
  const btnVel = raiz.querySelector<HTMLButtonElement>('[data-act="vel"]')!;

  let lento = true, token = 0, iniciou = false;
  const V = () => (reduzido() ? 0.1 : lento ? 1.8 : 1);
  const dur = (s: number) => s * V();

  function ctxPara(t: number): Ctx {
    const espera = (s: number) => new Promise<void>((res, rej) => setTimeout(() => (t === token ? res() : rej(new Cancelado())), dur(s) * 1000));
    const anima = (tw: gsap.core.Tween) => new Promise<void>((res, rej) => { tw.eventCallback('onComplete', () => (t === token ? res() : rej(new Cancelado()))); });
    const passo = (n: number, txt: string) => {
      passoEl.textContent = `Passo ${n} de ${total}`;
      status.textContent = txt;
      gsap.fromTo(status, { opacity: 0.3, y: 5 }, { opacity: 1, y: 0, duration: 0.4 });
    };
    const pulso = (g: Element, cor?: string) => {
      const r = g.querySelector('rect')!;
      if (cor) r.style.stroke = cor;
      gsap.fromTo(r, { strokeWidth: 6 }, { strokeWidth: 2, duration: dur(0.7), onComplete: () => { if (cor) r.style.stroke = ''; } });
    };
    const pacote = (tipo: 'req' | 'resp', texto: string, x: number, y: number, larg: number, cor?: string) => {
      const g = el('g', { class: tipo === 'req' ? 'p-req' : 'p-resp' }, camada) as SVGGElement;
      const r = el('rect', { x: -larg / 2, y: -15, width: larg, height: 30, rx: 15 }, g);
      if (cor) { (r as SVGElement).style.fill = cor; }
      const tx = el('text', { y: 0 }, g);
      tx.textContent = texto;
      if (cor) (tx as SVGElement).style.fill = '#fff';
      gsap.set(g, { x, y, opacity: 0, scale: 0.6 });
      gsap.to(g, { opacity: 1, scale: 1, duration: dur(0.3) });
      return g;
    };
    const contar = (txt: SVGTextElement, de: number, para: number, cor: string, fmt: (n: number) => string = (n) => String(Math.round(n))) => {
      const o = { v: de };
      gsap.to(o, { v: para, duration: dur(0.6), onUpdate: () => { txt.textContent = fmt(o.v); } });
      txt.style.fill = cor;
      gsap.fromTo(txt, { scale: 1.35 }, { scale: 1, duration: dur(0.8), ease: 'back.out(3)', clearProps: 'transform' });
    };
    const resultado = (txt: string, bom: boolean) => {
      resultadoEl.textContent = txt;
      resultadoEl.style.fill = bom ? VERDE : VERMELHO;
      rrect.style.stroke = bom ? VERDE : VERMELHO;
      gsap.fromTo(rbarra, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: dur(0.6), ease: 'back.out(2)' });
    };
    const aviso = (txt: string) => {
      avisoEl.textContent = txt;
      gsap.fromTo(avisoEl, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: dur(0.5) });
    };
    const semAviso = () => { gsap.to(avisoEl, { opacity: 0, duration: 0.4 }); };
    return { svg, camada, q, dur, espera, anima, passo, pulso, pacote, contar, resultado, aviso, semAviso };
  }

  function limpar() {
    gsap.killTweensOf(svg.querySelectorAll('*'));
    gsap.killTweensOf([status]);
    camada.replaceChildren();
    resultadoEl.textContent = '';
    avisoEl.textContent = '';
    gsap.set([rbarra, avisoEl], { opacity: 0 });
    rrect.style.stroke = '';
    passoEl.textContent = `Passo 0 de ${total}`;
    status.textContent = 'Clique em Reiniciar, ou aguarde: a demonstração começa quando aparecer na tela.';
    cfg.limpar();
  }

  async function rodar() {
    const t = ++token;
    limpar();
    try { await cfg.rodar(ctxPara(t)); } catch (e) { if (!(e instanceof Cancelado)) throw e; }
  }

  btnReiniciar.addEventListener('click', () => { iniciou = true; rodar(); });
  const rotuloVel = () => { btnVel.setAttribute('aria-checked', String(lento)); btnVel.classList.toggle('on', lento); };
  btnVel.addEventListener('click', () => { lento = !lento; rotuloVel(); });
  rotuloVel();
  limpar();
  observar(raiz, (v) => { if (v && !iniciou) { iniciou = true; rodar(); } });
}
