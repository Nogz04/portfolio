// Prévia em vídeo das landing pages: toca com o mouse ou o foco do teclado.
// Em telas de toque, toca enquanto a prévia está visível.
const reduzido = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const temMouse = () => matchMedia('(hover: hover) and (pointer: fine)').matches;

function prepararPrevia(previa: HTMLElement) {
  const video = previa.querySelector('video');
  if (!video) return;

  const tocar = () => { video.play().catch(() => {}); };
  const parar = () => {
    previa.classList.remove('tocando');
    video.pause();
    video.currentTime = 0;
  };
  // A capa só some quando o vídeo começa de fato, para não piscar durante o carregamento.
  video.addEventListener('playing', () => previa.classList.add('tocando'));

  if (temMouse()) {
    previa.addEventListener('pointerenter', tocar);
    previa.addEventListener('pointerleave', parar);
    previa.addEventListener('focus', tocar);
    previa.addEventListener('blur', parar);
  } else if (!reduzido() && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => (e.isIntersecting ? tocar() : parar()), { threshold: 0.6 }).observe(previa);
  }
}

// Baixa o vídeo quando a prévia está perto de aparecer, para tocar sem engasgos já no início.
function adiantarVideo(previa: HTMLElement) {
  const video = previa.querySelector('video');
  if (!video || !('IntersectionObserver' in window)) return;
  const observador = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    video.preload = 'auto';
    observador.disconnect();
  }, { rootMargin: '600px 0px' });
  observador.observe(previa);
}

export function initLandings() {
  document.querySelectorAll<HTMLElement>('[data-previa]:not([data-previa-ok])').forEach((previa) => {
    previa.dataset.previaOk = '1';
    adiantarVideo(previa);
    prepararPrevia(previa);
  });
}
