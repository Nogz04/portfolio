// Tema claro/escuro: preferência salva em localStorage, com troca em círculo via View Transitions.
const CHAVE = 'tema';
export type Tema = 'light' | 'dark';

export function temaAtual(): Tema {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

function aplicar(tema: Tema) {
  document.documentElement.dataset.theme = tema;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', tema === 'light' ? '#f3f1ec' : '#080c16');
  window.dispatchEvent(new CustomEvent('tema-mudou', { detail: tema }));
}

function salvar(tema: Tema) {
  try { localStorage.setItem(CHAVE, tema); } catch { /* armazenamento bloqueado: segue sem salvar */ }
}

function trocar(btn: HTMLElement) {
  const proximo: Tema = temaAtual() === 'dark' ? 'light' : 'dark';
  salvar(proximo);
  const reduzido = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || reduzido) { aplicar(proximo); return; }

  const r = btn.getBoundingClientRect();
  const x = r.left + r.width / 2;
  const y = r.top + r.height / 2;
  const raio = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const raiz = document.documentElement;
  raiz.classList.add('tema-vt');
  const t = document.startViewTransition(() => aplicar(proximo));
  t.ready.then(() => {
    raiz.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${raio}px at ${x}px ${y}px)`] },
      { duration: 650, easing: 'cubic-bezier(.4,0,.2,1)', pseudoElement: '::view-transition-new(root)' },
    );
  });
  t.finished.finally(() => raiz.classList.remove('tema-vt'));
}

export function initTema() {
  const btn = document.getElementById('tema-toggle');
  if (!btn || btn.dataset.pronto) return;
  btn.dataset.pronto = '1';
  btn.addEventListener('click', () => trocar(btn));
}

// A navegação do ClientRouter troca os atributos do <html>: mantém o tema escolhido.
document.addEventListener('astro:before-swap', (e) => {
  (e as Event & { newDocument: Document }).newDocument.documentElement.dataset.theme = temaAtual();
});

// Sem escolha salva, acompanha o tema do sistema.
matchMedia('(prefers-color-scheme: light)').addEventListener('change', (e) => {
  let salvo: string | null = null;
  try { salvo = localStorage.getItem(CHAVE); } catch { /* ignora */ }
  if (salvo !== 'light' && salvo !== 'dark') aplicar(e.matches ? 'light' : 'dark');
});
