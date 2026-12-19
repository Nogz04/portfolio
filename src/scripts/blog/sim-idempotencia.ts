import { gsap } from 'gsap';
import { el, observar, reduzido } from './util';

class Cancelado extends Error {}

// Duas demonstrações independentes (sem chave e com chave), cada uma toca uma vez e pode ser reiniciada.
export function initIdempotencia() {
  document.querySelectorAll<HTMLElement>('[data-sim="idempotencia"]:not([data-ok])').forEach(monta);
}

function monta(raiz: HTMLElement) {
  raiz.dataset.ok = '1';
  const comChave = raiz.dataset.modo === 'com';
  const svg = raiz.querySelector('svg')!;
  const camada = svg.querySelector<SVGGElement>('.camada')!;
  const status = raiz.querySelector<HTMLElement>('.sim-status')!;
  const passoEl = raiz.querySelector<HTMLElement>('.sim-passo')!;
  const q = <T extends Element>(s: string) => svg.querySelector<T>(s)!;
  const num = q<SVGTextElement>('.num');
  const app = q<SVGGElement>('.app');
  const srv = q<SVGGElement>('.srv');
  const resultado = q<SVGTextElement>('.resultado');
  const rbarra = q<SVGGElement>('.rbarra');
  const rrect = rbarra.querySelector('rect')!;
  const aviso = q<SVGTextElement>('.aviso');
  const nota = svg.querySelector<SVGGElement>('.nota');
  const guardada = svg.querySelector<SVGGElement>('.chave-guardada');
  const chaveTxt = svg.querySelector<SVGTextElement>('.chave-txt');
  const btnReiniciar = raiz.querySelector<HTMLButtonElement>('[data-act="reiniciar"]')!;
  const btnVel = raiz.querySelector<HTMLButtonElement>('[data-act="vel"]')!;
  const TOTAL = 5;

  let lento = true, token = 0, visivel = false, iniciou = false, cobrancas = 0;
  const V = () => (reduzido() ? 0.1 : lento ? 1.8 : 1);
  const dur = (s: number) => s * V();

  const ok = (t: number) => { if (t !== token) throw new Cancelado(); };
  const espera = (t: number, s: number) => new Promise<void>((res, rej) => setTimeout(() => (t === token ? res() : rej(new Cancelado())), dur(s) * 1000));
  const anima = (t: number, tw: gsap.core.Tween) => new Promise<void>((res, rej) => { tw.eventCallback('onComplete', () => (t === token ? res() : rej(new Cancelado()))); });

  const passo = (n: number, txt: string) => {
    passoEl.textContent = `Passo ${n} de ${TOTAL}`;
    status.textContent = txt;
    gsap.fromTo(status, { opacity: 0.3, y: 5 }, { opacity: 1, y: 0, duration: 0.4 });
  };
  const pulso = (g: Element) => gsap.fromTo(g.querySelector('rect'), { strokeWidth: 6 }, { strokeWidth: 2, duration: dur(0.7) });
  const contar = (para: number, ruim: boolean) => {
    const o = { v: cobrancas };
    gsap.to(o, { v: para, duration: dur(0.5), onUpdate: () => { num.textContent = String(Math.round(o.v)); } });
    cobrancas = para;
    gsap.fromTo(num, { scale: 1.4, fill: ruim ? '#e5484d' : '#1f9d55' }, { scale: 1, duration: dur(0.8), ease: 'back.out(3)', clearProps: 'transform' });
    num.style.fill = ruim ? '#e5484d' : '#1f9d55';
  };

  function pacote(tipo: 'req' | 'resp', texto: string, x: number, y: number, larg: number) {
    const g = el('g', { class: tipo === 'req' ? 'p-req' : 'p-resp' }, camada);
    el('rect', { x: -larg / 2, y: -15, width: larg, height: 30, rx: 15 }, g);
    el('text', { y: 0 }, g).textContent = texto;
    gsap.set(g, { x, y, opacity: 0, scale: 0.6 });
    gsap.to(g, { opacity: 1, scale: 1, duration: dur(0.3) });
    return g;
  }

  function limpar() {
    gsap.killTweensOf(svg.querySelectorAll('*'));
    gsap.killTweensOf([status]);
    camada.replaceChildren();
    cobrancas = 0;
    num.textContent = '0';
    num.style.fill = '';
    resultado.textContent = '';
    aviso.textContent = '';
    gsap.set([rbarra, aviso], { opacity: 0 });
    rrect.style.stroke = '';
    if (guardada) { gsap.set(guardada, { opacity: 0 }); gsap.set(guardada.querySelector('rect'), { clearProps: 'stroke,strokeWidth' }); }
    if (nota) gsap.set(nota, { opacity: 1 });
    passoEl.textContent = `Passo 0 de ${TOTAL}`;
    status.textContent = 'Clique em Reiniciar, ou aguarde: a demonstração começa quando aparecer na tela.';
  }

  async function rodar() {
    const t = ++token;
    limpar();
    btnReiniciar.textContent = 'Reiniciar';
    const chave = `abc-${Math.floor(100 + Math.random() * 900)}`;
    const rotulo = comChave ? `POST R$ 150 · ${chave}` : 'POST R$ 150';
    const larg = comChave ? 176 : 112;
    try {
      await espera(t, 0.3);
      passo(1, comChave ? `O app envia o pagamento de R$ 150 junto com uma chave única: ${chave}.` : 'O app envia o pagamento de R$ 150. Não há nenhuma chave junto com o pedido.');
      const req = pacote('req', rotulo, 250, 75, larg);
      await anima(t, gsap.to(req, { x: 470, duration: dur(1.3), ease: 'power2.inOut' }));
      req.remove();
      await espera(t, 0.4);

      passo(2, comChave ? `O servidor cobra R$ 150 e anota a chave ${chave} como "já processada", junto com a resposta.` : 'O servidor recebe o pedido e cobra R$ 150 do cliente.');
      pulso(srv);
      contar(1, false);
      if (guardada && chaveTxt) {
        chaveTxt.textContent = `${chave} → 200 OK`;
        gsap.fromTo(guardada, { opacity: 0, scale: 0.6, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: dur(0.6), ease: 'back.out(2.5)' });
      }
      await espera(t, 2);

      passo(3, 'A resposta se perde no caminho. O app só vê um timeout: não sabe se a cobrança aconteceu ou não.');
      const r1 = pacote('resp', '200 OK', 470, 135, 96);
      await anima(t, gsap.to(r1, { x: 390, duration: dur(1.1), ease: 'power1.in' }));
      gsap.to(r1.querySelector('rect'), { fill: '#e5484d', duration: 0.3 });
      gsap.to(r1, { x: '+=8', duration: 0.07, yoyo: true, repeat: 7 });
      await espera(t, 0.8);
      await anima(t, gsap.to(r1, { opacity: 0, scale: 0.4, duration: dur(0.5) }));
      r1.remove();
      aviso.textContent = '✕ timeout';
      gsap.fromTo(aviso, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: dur(0.5) });
      await espera(t, 1.8);

      passo(4, comChave ? `Sem saber o que houve, o app tenta de novo, com a MESMA chave ${chave}.` : 'Sem saber o que houve, o app tenta de novo. É o mesmo pagamento, mas o servidor não tem como saber disso.');
      gsap.to(aviso, { opacity: 0, duration: 0.4 });
      pulso(app);
      const req2 = pacote('req', rotulo, 250, 75, larg);
      await anima(t, gsap.to(req2, { x: 470, duration: dur(1.3), ease: 'power2.inOut' }));
      req2.remove();
      pulso(srv);
      await espera(t, 0.5);

      if (comChave && guardada) {
        passo(5, 'O servidor reconhece a chave: esse pagamento já foi feito. Não cobra de novo e só devolve a resposta guardada.');
        gsap.fromTo(guardada.querySelector('rect'), { stroke: '#1f9d55', strokeWidth: 7 }, { strokeWidth: 3, duration: dur(1) });
        await espera(t, 1.8);
        const r2 = pacote('resp', '200 OK (guardado)', 470, 135, 150);
        await anima(t, gsap.to(r2, { x: 280, duration: dur(1.4), ease: 'power2.inOut' }));
        r2.remove();
        resultado.textContent = '✓ cobrado 1 vez: R$ 150';
        resultado.style.fill = '#1f9d55'; rrect.style.stroke = '#1f9d55';
      } else {
        passo(5, 'Sem chave, o servidor trata a repetição como um pedido novo e cobra outra vez. O cliente pagou R$ 300 por um pedido de R$ 150.');
        await espera(t, 1.6);
        contar(2, true);
        aviso.textContent = '⚠ cobrança duplicada';
        gsap.fromTo(aviso, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: dur(0.5) });
        await espera(t, 1.4);
        const r2 = pacote('resp', '200 OK', 470, 135, 96);
        await anima(t, gsap.to(r2, { x: 280, duration: dur(1.3), ease: 'power2.inOut' }));
        r2.remove();
        resultado.textContent = '✗ cobrado 2 vezes: R$ 300';
        resultado.style.fill = '#e5484d'; rrect.style.stroke = '#e5484d';
      }
      gsap.fromTo(rbarra, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: dur(0.6), ease: 'back.out(2)' });
    } catch (e) {
      if (!(e instanceof Cancelado)) throw e;
    }
  }

  btnReiniciar.addEventListener('click', () => { iniciou = true; rodar(); });
  const rotuloVel = () => { btnVel.setAttribute('aria-checked', String(lento)); btnVel.classList.toggle('on', lento); };
  btnVel.addEventListener('click', () => { lento = !lento; rotuloVel(); });
  rotuloVel();
  limpar();
  observar(raiz, (v) => { visivel = v; if (v && !iniciou) { iniciou = true; rodar(); } });
}
