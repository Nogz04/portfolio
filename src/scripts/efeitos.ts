// Efeitos globais do site: revelar ao rolar, barra de progresso, foco de luz, tilt 3D,
// botões magnéticos, contagem de números e destaque do menu conforme a seção.
const reduzido = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const mouseFino = () => matchMedia('(hover: hover) and (pointer: fine)').matches;

let globaisProntos = false;

function revelar() {
  const els = document.querySelectorAll<HTMLElement>('.reveal:not(.in), .stagger:not(.in)');
  if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
  const io = new IntersectionObserver((es) => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  els.forEach(e => io.observe(e));
}

/* Listeners de janela: registrados uma única vez, mesmo com a navegação do ClientRouter. */
function globais() {
  if (globaisProntos) return;
  globaisProntos = true;
  const raiz = document.documentElement;

  let rolando = false;
  const atualizarProgresso = () => {
    rolando = false;
    const barra = document.getElementById('progresso');
    if (!barra) return;
    const max = raiz.scrollHeight - innerHeight;
    barra.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
  };
  addEventListener('scroll', () => { if (!rolando) { rolando = true; requestAnimationFrame(atualizarProgresso); } }, { passive: true });
  addEventListener('resize', atualizarProgresso);

  if (mouseFino() && !reduzido()) {
    let quadro = 0;
    addEventListener('pointermove', (e) => {
      cancelAnimationFrame(quadro);
      quadro = requestAnimationFrame(() => {
        raiz.style.setProperty('--cx', `${e.clientX}px`);
        raiz.style.setProperty('--cy', `${e.clientY}px`);
      });
    }, { passive: true });
  }
}

/* Inclina cartões em 3D e acende um brilho onde o mouse está. */
function tilt() {
  if (!mouseFino() || reduzido()) return;
  document.querySelectorAll<HTMLElement>('[data-tilt]:not([data-tilt-ok])').forEach((el) => {
    el.dataset.tiltOk = '1';
    el.style.setProperty('--tilt-glow', '0');
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * 7}deg) rotateY(${(px - 0.5) * 9}deg) translateY(-4px)`;
      el.style.setProperty('--gx', `${px * 100}%`);
      el.style.setProperty('--gy', `${py * 100}%`);
      el.style.setProperty('--tilt-glow', '1');
    });
    el.addEventListener('pointerleave', () => {
      el.style.transform = '';
      el.style.setProperty('--tilt-glow', '0');
    });
  });
}

/* Botões que "puxam" em direção ao cursor. */
function magneticos() {
  if (!mouseFino() || reduzido()) return;
  document.querySelectorAll<HTMLElement>('[data-magnetic]:not([data-mag-ok])').forEach((el) => {
    el.dataset.magOk = '1';
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      el.style.transform = `translate(${dx * 0.22}px, ${dy * 0.3}px)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });
}

/* Números que contam de 0 até o valor quando entram na tela. */
function contadores() {
  const els = document.querySelectorAll<HTMLElement>('[data-count]:not([data-count-ok])');
  if (!els.length) return;
  const final = (el: HTMLElement) => { el.textContent = el.dataset.count ?? ''; };
  if (!('IntersectionObserver' in window) || reduzido()) { els.forEach(final); return; }
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target as HTMLElement;
    io.unobserve(el);
    const alvo = Number(el.dataset.count);
    const t0 = performance.now();
    const dur = 1400;
    const passo = (t: number) => {
      const k = Math.min(1, (t - t0) / dur);
      el.textContent = String(Math.round(alvo * (1 - Math.pow(1 - k, 3))));
      if (k < 1) requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
  }), { threshold: 0.6 });
  els.forEach((el) => { el.dataset.countOk = '1'; io.observe(el); });
}

/* Destaca no menu a seção que está na tela (só na página inicial). */
function menuPorSecao() {
  const links = document.querySelectorAll<HTMLAnchorElement>('[data-spy]');
  const secoes = [...links]
    .map((a) => document.getElementById(a.dataset.spy ?? ''))
    .filter((s): s is HTMLElement => !!s);
  if (!secoes.length || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    links.forEach((a) => a.setAttribute('aria-current', String(a.dataset.spy === e.target.id)));
  }), { rootMargin: '-45% 0px -50% 0px' });
  secoes.forEach((s) => io.observe(s));
}

/* Títulos [data-split]: envolve cada palavra para subir uma a uma ao entrar na tela. */
function dividirTitulos() {
  document.querySelectorAll<HTMLElement>('[data-split]:not([data-split-ok])').forEach((el) => {
    el.dataset.splitOk = '1';
    const texto = el.textContent ?? '';
    el.setAttribute('aria-label', texto.trim());
    el.textContent = '';
    texto.trim().split(/\s+/).forEach((palavra, i, todas) => {
      const w = document.createElement('span');
      w.className = 'w'; w.setAttribute('aria-hidden', 'true');
      const inner = document.createElement('i');
      inner.textContent = palavra; inner.style.setProperty('--k', String(i));
      w.appendChild(inner); el.appendChild(w);
      if (i < todas.length - 1) el.appendChild(document.createTextNode(' '));
    });
    if (!('IntersectionObserver' in window) || reduzido()) { el.classList.add('in'); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect(); } }, { threshold: 0.2 });
    io.observe(el);
  });
}

/* Linha do tempo: a linha se desenha com a rolagem e cada item acende ao chegar no centro da tela. */
function linhaDoTempo() {
  const lista = document.querySelector<HTMLElement>('[data-timeline]');
  if (!lista || lista.dataset.tlOk) return;
  lista.dataset.tlOk = '1';
  const itens = [...lista.querySelectorAll<HTMLElement>('.exp-item')];
  const atualizar = () => {
    const r = lista.getBoundingClientRect();
    const meio = innerHeight * 0.58;
    lista.style.setProperty('--p', String(Math.min(1, Math.max(0, (meio - r.top) / r.height))));
    itens.forEach((it) => it.classList.toggle('on', it.getBoundingClientRect().top < meio));
  };
  addEventListener('scroll', atualizar, { passive: true });
  addEventListener('resize', atualizar);
  atualizar();
}

/* Faixas de texto: andam sozinhas e aceleram (ou invertem) conforme a velocidade da rolagem. */
let mqRodando = false;
function faixas() {
  const els = [...document.querySelectorAll<HTMLElement>('[data-mq]')];
  if (!els.length || mqRodando) return;
  mqRodando = true;
  const estado = els.map((el) => ({ el, trilha: el.firstElementChild as HTMLElement, dir: Number(el.dataset.mq), x: 0 }));
  let ultY = scrollY, vel = 0, ultT = performance.now();
  const passo = (t: number) => {
    if (!els[0].isConnected) { mqRodando = false; return; }
    const dt = Math.min(0.05, (t - ultT) / 1000); ultT = t;
    const dy = scrollY - ultY; ultY = scrollY;
    vel += (dy / Math.max(dt, 0.001) - vel) * 0.08;
    const extra = Math.max(-1800, Math.min(1800, vel)) * 0.35;
    for (const e of estado) {
      const base = reduzido() ? 0 : 70;
      e.x += (base + Math.abs(extra)) * dt * e.dir * (extra < -40 ? -1 : 1);
      const metade = e.trilha.scrollWidth / 2;
      if (metade > 0) { if (e.x <= -metade) e.x += metade; if (e.x > 0) e.x -= metade; }
      e.trilha.style.transform = `translate3d(${e.x.toFixed(1)}px,0,0)`;
    }
    requestAnimationFrame(passo);
  };
  requestAnimationFrame(passo);
}

export function initEfeitos() {
  globais();
  dividirTitulos();
  linhaDoTempo();
  faixas();
  revelar();
  tilt();
  magneticos();
  contadores();
  menuPorSecao();
  window.dispatchEvent(new Event('scroll')); // atualiza a barra de progresso na nova página
}
