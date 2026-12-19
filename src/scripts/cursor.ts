// Mantém o cursor original do sistema. Sobre algo clicável, desenha por cima, na ponta do cursor,
// uma animação que simula um clique (ondas que saem do ponto). Só em dispositivos com mouse.
const CLICAVEL = 'a[href], button, [role="button"], summary, label[for], select, .kb-key, [data-cursor]';

let pronto = false;

export function initCursor() {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  if (!document.getElementById('cursor')) {
    const el = document.createElement('div');
    el.id = 'cursor';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<span class="cur-onda"></span><span class="cur-onda cur-onda2"></span>';
    document.body.appendChild(el);
  }
  if (pronto) return;
  pronto = true;

  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const c = document.getElementById('cursor');
    if (!c) return;
    c.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    c.classList.add('ok');
    const alvo = (e.target as HTMLElement | null)?.closest(CLICAVEL);
    c.classList.toggle('clicavel', !!alvo);
  }, { passive: true });
  document.addEventListener('pointerleave', () => document.getElementById('cursor')?.classList.remove('ok'));
  addEventListener('pointerdown', () => document.getElementById('cursor')?.classList.add('press'));
  addEventListener('pointerup', () => document.getElementById('cursor')?.classList.remove('press'));
}
