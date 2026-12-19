import { gsap } from 'gsap';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { D, aleatorio, el, esperar, observar, reduzido } from './util';

gsap.registerPlugin(MotionPathPlugin);

type Msg = { id: number; g: SVGGElement; t: SVGTextElement; r: SVGRectElement; chegou: boolean };
type Worker = { i: number; g: SVGGElement; ativo: boolean; livre: boolean; barra: SVGRectElement; st: SVGTextElement; porta: { x: number; y: number } };

// Simulação em tempo real: pedidos entram na fila e cada worker puxa um por vez.
export function initFila() {
  const raiz = document.querySelector<HTMLElement>('[data-sim="fila"]:not([data-ok])');
  if (!raiz) return;
  raiz.dataset.ok = '1';

  const svg = raiz.querySelector('svg')!;
  const camada = svg.querySelector<SVGGElement>('.camada')!;
  const status = raiz.querySelector<HTMLElement>('.sim-status')!;
  const bandeja = svg.querySelector<SVGGElement>('.bandeja')!;
  const c = (k: string) => raiz.querySelector<HTMLElement>(`[data-c="${k}"]`)!;
  const btn = (a: string) => raiz.querySelector<HTMLButtonElement>(`[data-act="${a}"]`)!;

  const PORTAS = [72, 180, 288];
  const workers: Worker[] = [...svg.querySelectorAll<SVGGElement>('.w')].map((g, i) => ({
    i, g, ativo: i < 2, livre: true,
    barra: g.querySelector<SVGRectElement>('.barra')!, st: g.querySelector<SVGTextElement>('.st')!,
    porta: { x: 575, y: PORTAS[i] },
  }));
  gsap.set(workers[2].g, { autoAlpha: 0 });

  const fila: Msg[] = [];
  let seq = 0, pub = 0, notas = 0;
  let auto = !reduzido(), visivel = false;

  const slot = (i: number) => ({ x: 480 - Math.min(i, 5) * 54, y: 180 });
  const diz = (t: string) => { status.textContent = t; gsap.fromTo(status, { opacity: 0.3, y: 4 }, { opacity: 1, y: 0, duration: 0.35 }); };
  const atualizar = () => {
    c('pub').textContent = String(pub);
    c('fila').textContent = String(fila.length);
    c('notas').textContent = String(notas);
  };
  const bump = (e: Element) => gsap.fromTo(e, { scale: 1.25 }, { scale: 1, duration: 0.4, ease: 'back.out(3)' });

  function layout() {
    fila.forEach((m, i) => {
      if (!m.chegou) return;
      const s = slot(i);
      gsap.to(m.g, { x: s.x, y: s.y, opacity: i > 5 ? 0.55 : 1, duration: D(0.55), ease: 'power3.out', overwrite: 'auto' });
    });
    c('fila').textContent = String(fila.length);
  }

  function publicar() {
    const id = ++seq;
    pub++;
    const g = el('g', { class: 'msg' }, camada);
    const r = el('rect', { x: -25, y: -17, width: 50, height: 34, rx: 10 }, g);
    const t = el('text', { y: 0 }, g);
    t.textContent = `#${id}`;
    const m: Msg = { id, g, t, r, chegou: false };
    fila.push(m);
    atualizar();
    const alvo = slot(fila.length - 1);
    gsap.set(g, { x: 150, y: 180, scale: 0.3, opacity: 0 });
    gsap.to(g, { opacity: 1, scale: 1, duration: D(0.35) });
    gsap.to(g, {
      motionPath: { path: [{ x: 150, y: 180 }, { x: 205, y: 135 }, { x: alvo.x, y: alvo.y }], curviness: 1.4 },
      duration: D(1), ease: 'power2.inOut',
      onComplete() { m.chegou = true; layout(); tentar(); },
    });
    gsap.fromTo(svg.querySelector('.loja rect'), { strokeWidth: 5 }, { strokeWidth: 2, duration: 0.5 });
    diz(`A loja publicou o pedido #${id} na fila.`);
  }

  function tentar() {
    for (const w of workers) {
      if (!w.ativo || !w.livre) continue;
      const m = fila[0];
      if (!m || !m.chegou) break;
      fila.shift();
      w.livre = false;
      layout();
      atualizar();
      processar(m, w);
    }
  }

  function processar(m: Msg, w: Worker) {
    diz(`O worker ${w.i + 1} pegou o pedido #${m.id}. Mais ninguém vai receber esse pedido.`);
    w.st.textContent = 'recebendo…';
    gsap.to(m.g, {
      x: w.porta.x, y: w.porta.y, duration: D(0.75), ease: 'power3.inOut', overwrite: 'auto',
      onComplete() {
        w.st.textContent = `gerando nota #${m.id}`;
        w.g.classList.add('busy');
        gsap.fromTo(w.barra, { attr: { width: 0 } }, {
          attr: { width: 112 }, duration: D(aleatorio(1.8, 3.4)), ease: 'none',
          onComplete: () => concluir(m, w),
        });
      },
    });
  }

  function concluir(m: Msg, w: Worker) {
    notas++;
    c('notas').textContent = String(notas);
    m.t.textContent = '✓';
    gsap.to(m.r, { fill: '#1f9d55', duration: 0.25 });
    w.st.textContent = `✓ nota #${m.id} pronta`;
    w.g.classList.remove('busy');
    diz(`Worker ${w.i + 1} terminou: nota fiscal do pedido #${m.id} gerada (uma única vez).`);
    gsap.to(m.g, {
      motionPath: { path: [{ x: w.porta.x, y: w.porta.y }, { x: 540, y: 340 }, { x: 650, y: 372 }], curviness: 1.2 },
      scale: 0.5, duration: D(0.9), ease: 'power2.in', delay: D(0.35),
      onComplete() {
        m.g.remove();
        bump(c('notas'));
        gsap.fromTo(bandeja, { opacity: 0.4 }, { opacity: 1, duration: 0.4 });
        gsap.delayedCall(D(0.25), () => {
          w.livre = true;
          gsap.to(w.barra, { attr: { width: 0 }, duration: D(0.3) });
          if (!w.ativo) gsap.to(w.g, { autoAlpha: 0, duration: 0.3 });
          w.st.textContent = w.ativo ? 'livre' : 'desligado';
          tentar();
        });
      },
    });
  }

  btn('pub').addEventListener('click', () => { if (fila.length < 9) publicar(); });
  btn('rajada').addEventListener('click', async () => {
    for (let i = 0; i < 5 && fila.length < 9; i++) { publicar(); await esperar(0.22); }
    diz('Chegaram vários pedidos de uma vez: a fila guarda todos e ninguém se perde.');
  });
  const btnW = btn('worker');
  btnW.addEventListener('click', () => {
    const w = workers[2];
    w.ativo = !w.ativo;
    btnW.textContent = w.ativo ? 'Remover worker 3' : 'Adicionar worker 3';
    btnW.setAttribute('aria-pressed', String(w.ativo));
    if (w.ativo) {
      gsap.to(w.g, { autoAlpha: 1, duration: 0.4 });
      w.st.textContent = 'livre';
      diz('Um novo worker entrou: agora o trabalho é dividido entre três.');
      tentar();
    } else if (w.livre) {
      gsap.to(w.g, { autoAlpha: 0, duration: 0.3 });
    }
  });
  const btnA = btn('auto');
  const rotuloAuto = () => { btnA.textContent = auto ? 'Pausar pedidos' : 'Pedidos automáticos'; btnA.setAttribute('aria-pressed', String(auto)); };
  btnA.addEventListener('click', () => { auto = !auto; rotuloAuto(); });
  rotuloAuto();

  observar(raiz, (v) => { visivel = v; });
  (async () => {
    let primeira = true;
    while (raiz.isConnected) {
      await esperar(primeira ? 0.6 : aleatorio(1.6, 2.8));
      if (visivel && auto && fila.length < 8) { publicar(); primeira = false; }
    }
  })();
  atualizar();
}
