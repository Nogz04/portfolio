import { SKILLS_TECLAS, CATEGORIAS } from '@/data/habilidades';

const reduzido = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function initTeclado() {
  const raiz = document.querySelector<HTMLElement>('[data-kb]:not([data-kb-ok])');
  if (!raiz) return;
  raiz.dataset.kbOk = '1';

  const teclas = [...raiz.querySelectorAll<HTMLButtonElement>('.kb-key')];
  const nomeEl = raiz.querySelector<HTMLElement>('[data-nome]')!;
  const fraseEl = raiz.querySelector<HTMLElement>('[data-frase]')!;
  const catEl = raiz.querySelector<HTMLElement>('[data-cat]')!;
  const teclaEl = raiz.querySelector<HTMLElement>('[data-tecla]')!;

  let atual = -1;
  let pausaAte = 0;
  let visivel = false;
  let digitando = 0;

  const digitar = (texto: string) => {
    clearInterval(digitando);
    if (reduzido()) { fraseEl.textContent = texto; return; }
    fraseEl.textContent = '';
    let i = 0;
    digitando = window.setInterval(() => {
      fraseEl.textContent = texto.slice(0, ++i);
      if (i >= texto.length) clearInterval(digitando);
    }, 17);
  };

  const apertar = (i: number) => {
    const k = teclas[i];
    k.classList.add('press');
    setTimeout(() => k.classList.remove('press'), 170);
  };

  const ativar = (i: number, manual: boolean) => {
    if (i === atual && !manual) return;
    const s = SKILLS_TECLAS[i];
    if (manual) pausaAte = performance.now() + 7000;
    teclas.forEach((k, n) => k.classList.toggle('on', n === i));
    atual = i;

    apertar(i);

    nomeEl.textContent = s.nome;
    catEl.textContent = CATEGORIAS[s.cat];
    teclaEl.textContent = `tecla ${s.tecla.toUpperCase()}`;
    digitar(s.frase);
  };

  teclas.forEach((k, i) => {
    k.addEventListener('click', () => ativar(i, true));
    k.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') ativar(i, true); });
    k.addEventListener('focus', () => ativar(i, true));
  });

  // Teclado real: cada letra aciona a tecla correspondente enquanto a seção está à vista.
  const porLetra = new Map(SKILLS_TECLAS.map((s, i) => [s.tecla, i]));
  const aoDigitar = (e: KeyboardEvent) => {
    if (!raiz.isConnected) { removeEventListener('keydown', aoDigitar); return; }
    if (!visivel || e.ctrlKey || e.metaKey || e.altKey) return;
    const alvo = e.target as HTMLElement | null;
    if (alvo && (alvo.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(alvo.tagName))) return;
    const i = porLetra.get(e.key.toLowerCase());
    if (i !== undefined) ativar(i, true);
  };
  addEventListener('keydown', aoDigitar);

  // Passeio automático pelas teclas quando ninguém está interagindo.
  let fila: number[] = [];
  const proxima = () => {
    if (!fila.length) {
      fila = teclas.map((_, i) => i).sort(() => Math.random() - 0.5);
      if (fila[fila.length - 1] === atual) fila.reverse();
    }
    return fila.pop()!;
  };
  const passeio = window.setInterval(() => {
    if (!raiz.isConnected) { clearInterval(passeio); return; }
    if (!visivel || document.hidden || performance.now() < pausaAte || reduzido()) return;
    ativar(proxima(), false);
  }, 2800);

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => {
      const primeira = !visivel && e.isIntersecting && atual < 0;
      visivel = e.isIntersecting;
      if (primeira) ativar(0, false);
    }, { threshold: 0.35 }).observe(raiz);
  } else {
    visivel = true;
    ativar(0, false);
  }

}
