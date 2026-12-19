import { gsap } from 'gsap';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { D, aleatorio, el, esperar, observar, reduzido } from './util';

gsap.registerPlugin(MotionPathPlugin);

// Simulação em tempo real: um evento publicado no tópico vira uma cópia para cada assinante ativo.
export function initPubSub() {
  const raiz = document.querySelector<HTMLElement>('[data-sim="pubsub"]:not([data-ok])');
  if (!raiz) return;
  raiz.dataset.ok = '1';

  const svg = raiz.querySelector('svg')!;
  const camada = svg.querySelector<SVGGElement>('.camada')!;
  const status = raiz.querySelector<HTMLElement>('.sim-status')!;
  const c = (k: string) => raiz.querySelector<HTMLElement>(`[data-c="${k}"]`)!;
  const btn = (a: string) => raiz.querySelector<HTMLButtonElement>(`[data-act="${a}"]`)!;

  const CENTROS = [52, 157, 262, 367];
  const NOMES = ['Nota fiscal', 'E-mail', 'Estoque', 'Auditoria'];
  const FEITO = ['✓ nota gerada', '✓ e-mail enviado', '✓ item baixado', '✓ registrado'];
  const DUR = [1.5, 0.9, 1.2, 0.7];
  const subs = [...svg.querySelectorAll<SVGGElement>('.sub')].map((g, i) => ({
    i, g, ativo: i < 3, n: 0,
    barra: g.querySelector<SVGRectElement>('.barra')!, st: g.querySelector<SVGTextElement>('.st')!,
    badge: g.querySelector<SVGTextElement>('.badge')!, linha: svg.querySelector<SVGPathElement>(`.lig[data-i="${i}"]`)!,
    chip: raiz.querySelector<HTMLButtonElement>(`[data-sub="${i}"]`)!,
  }));

  let seq = 0, pub = 0, copias = 0;
  let auto = !reduzido(), visivel = false;
  const diz = (t: string) => { status.textContent = t; gsap.fromTo(status, { opacity: 0.3, y: 4 }, { opacity: 1, y: 0, duration: 0.35 }); };
  const atualizar = () => { c('pub').textContent = String(pub); c('copias').textContent = String(copias); };

  const pintar = (s: (typeof subs)[number]) => {
    s.g.classList.toggle('off', !s.ativo);
    s.linha.classList.toggle('off', !s.ativo);
    s.chip.setAttribute('aria-pressed', String(s.ativo));
    if (!s.ativo) s.st.textContent = 'sem assinatura';
    else if (!s.g.classList.contains('busy')) s.st.textContent = 'aguardando';
  };
  subs.forEach((s) => {
    pintar(s);
    s.chip.addEventListener('click', () => {
      s.ativo = !s.ativo;
      pintar(s);
      diz(s.ativo ? `${NOMES[s.i]} assinou o tópico: a loja nem precisou saber.` : `${NOMES[s.i]} cancelou a assinatura e deixa de receber os eventos.`);
    });
  });

  function chip(tamanho: 'g' | 'p', texto: string) {
    const g = el('g', { class: 'msg copia' }, camada);
    const w = tamanho === 'g' ? 84 : 50;
    el('rect', { x: -w / 2, y: -17, width: w, height: 34, rx: 10 }, g);
    const t = el('text', { y: 0 }, g);
    t.textContent = texto;
    return g;
  }

  function onda() {
    const o = el('circle', { class: 'onda', cx: 325, cy: 200, r: 40 }, camada);
    gsap.fromTo(o, { attr: { r: 44 }, opacity: 0.9 }, { attr: { r: 92 }, opacity: 0, duration: D(0.9), ease: 'power2.out', onComplete: () => o.remove() });
    gsap.fromTo(svg.querySelector('.topico rect'), { strokeWidth: 5 }, { strokeWidth: 2, duration: 0.6 });
  }

  async function publicar() {
    const id = ++seq;
    pub++;
    atualizar();
    const ativos = subs.filter((s) => s.ativo);
    const ev = chip('g', `#${id} pago`);
    gsap.set(ev, { x: 140, y: 200, scale: 0.3, opacity: 0 });
    gsap.to(ev, { opacity: 1, scale: 1, duration: D(0.3) });
    diz(`A loja publicou o evento "pedido #${id} pago" no tópico.`);
    await new Promise<void>((res) => gsap.to(ev, { x: 325, y: 200, duration: D(0.8), ease: 'power2.inOut', onComplete: () => res() }));
    onda();
    gsap.to(ev, { scale: 0.2, opacity: 0, duration: D(0.3), onComplete: () => ev.remove() });
    if (!ativos.length) { diz('Ninguém assinou o tópico: o evento foi publicado, mas não há para quem entregar.'); return; }
    diz(`O tópico entregou uma cópia do evento #${id} para cada um dos ${ativos.length} assinantes.`);
    ativos.forEach((s, k) => {
      const cp = chip('p', `#${id}`);
      const cy = CENTROS[s.i];
      gsap.set(cp, { x: 400, y: 200, scale: 0.4, opacity: 0 });
      gsap.to(cp, { opacity: 1, scale: 1, duration: D(0.25), delay: D(0.08) * k });
      gsap.to(cp, {
        motionPath: { path: [{ x: 400, y: 200 }, { x: 480, y: (200 + cy) / 2 }, { x: 565, y: cy }], curviness: 1.3 },
        duration: D(0.85), ease: 'power2.inOut', delay: D(0.08) * k,
        onComplete() {
          copias++;
          s.n++;
          s.badge.textContent = `${s.n} recebido${s.n > 1 ? 's' : ''}`;
          atualizar();
          gsap.to(cp, { scale: 0.2, opacity: 0, duration: D(0.25), onComplete: () => cp.remove() });
          s.g.classList.add('busy');
          s.st.textContent = 'processando…';
          gsap.fromTo(s.barra, { attr: { width: 0 } }, {
            attr: { width: 112 }, duration: D(DUR[s.i] * aleatorio(0.9, 1.4)), ease: 'none',
            onComplete() {
              s.g.classList.remove('busy');
              s.st.textContent = s.ativo ? FEITO[s.i] : 'sem assinatura';
              gsap.to(s.barra, { attr: { width: 0 }, duration: D(0.4), delay: D(0.5) });
              gsap.fromTo(s.g.querySelector('rect'), { strokeWidth: 5 }, { strokeWidth: 2, duration: 0.5 });
              gsap.delayedCall(D(1.1), () => { if (s.ativo && !s.g.classList.contains('busy')) s.st.textContent = 'aguardando'; });
            },
          });
        },
      });
    });
  }

  btn('pub').addEventListener('click', () => { publicar(); });
  btn('rajada').addEventListener('click', async () => { for (let i = 0; i < 3; i++) { publicar(); await esperar(0.5); } });
  const btnA = btn('auto');
  const rotuloAuto = () => { btnA.textContent = auto ? 'Pausar eventos' : 'Eventos automáticos'; btnA.setAttribute('aria-pressed', String(auto)); };
  btnA.addEventListener('click', () => { auto = !auto; rotuloAuto(); });
  rotuloAuto();

  observar(raiz, (v) => { visivel = v; });
  (async () => {
    let primeira = true;
    while (raiz.isConnected) {
      await esperar(primeira ? 0.8 : aleatorio(3, 4.6));
      if (visivel && auto) { publicar(); primeira = false; }
    }
  })();
  atualizar();
}
