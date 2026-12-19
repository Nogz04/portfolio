// Foto do hero: ao clicar, a outra foto surge em um círculo que se expande a partir do ponto do clique.
export function initHeroFigura() {
  const raiz = document.querySelector<HTMLElement>('[data-fig]:not([data-fig-ok])');
  if (!raiz) return;
  raiz.dataset.figOk = '1';

  const corpo = raiz.querySelector<HTMLElement>('.fig-body')!;
  const [a, b] = [...raiz.querySelectorAll<HTMLImageElement>('.fig-img')];
  const dica = raiz.querySelector<HTMLElement>('.fig-dica');
  const sem = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let frente = a, atras = b;       // `frente` é a foto visível
  let animando = false;

  const trocar = (px: number, py: number) => {
    if (animando) return;
    animando = true;
    dica?.classList.add('some');
    const nova = atras, velha = frente;
    nova.style.zIndex = '2'; velha.style.zIndex = '1';
    nova.style.visibility = 'visible';
    const fim = () => {
      nova.getAnimations().forEach((x) => x.cancel());
      velha.getAnimations().forEach((x) => x.cancel());
      velha.style.visibility = 'hidden';
      frente = nova; atras = velha; animando = false;
      corpo.setAttribute('aria-pressed', String(frente === b));
    };
    if (sem) { fim(); return; }
    const r = Math.hypot(Math.max(px, 1 - px), Math.max(py, 1 - py)) * 100 * 1.05;
    const pos = `${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%`;
    nova.animate(
      [{ clipPath: `circle(0% at ${pos})`, transform: 'scale(1.04)' }, { clipPath: `circle(${r}% at ${pos})`, transform: 'scale(1)' }],
      { duration: 900, easing: 'cubic-bezier(.65, 0, .2, 1)', fill: 'forwards' },
    ).finished.then(fim, fim);
    velha.animate(
      [{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(.97)', opacity: 0 }],
      { duration: 900, easing: 'ease-in-out', fill: 'forwards' },
    );
  };

  corpo.addEventListener('click', (e) => {
    const r = corpo.getBoundingClientRect();
    trocar((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
  });
  corpo.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); trocar(0.5, 0.35); }
  });
}
