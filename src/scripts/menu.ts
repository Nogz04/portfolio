// Menu em tela cheia do celular + estado "rolou" do header.
export function initMenu() {
  const raiz = document.documentElement;
  const header = document.querySelector<HTMLElement>('[data-hd]');
  const botao = document.querySelector<HTMLButtonElement>('.hd-menu');
  const menu = document.getElementById('menu');
  raiz.classList.remove('menu-aberto');
  if (!header) return;

  const marcarRolagem = () => header.classList.toggle('is-scrolled', scrollY > 24);
  marcarRolagem();
  if (!header.dataset.rolagemOk) {
    header.dataset.rolagemOk = '1';
    addEventListener('scroll', marcarRolagem, { passive: true });
  }

  if (!botao || !menu || botao.dataset.pronto) return;
  botao.dataset.pronto = '1';
  const fechar = () => {
    raiz.classList.remove('menu-aberto');
    botao.setAttribute('aria-expanded', 'false');
    botao.setAttribute('aria-label', 'Abrir menu');
    menu.setAttribute('aria-hidden', 'true');
    menu.querySelectorAll('a').forEach((a) => a.setAttribute('tabindex', '-1'));
  };
  const abrir = () => {
    raiz.classList.add('menu-aberto');
    botao.setAttribute('aria-expanded', 'true');
    botao.setAttribute('aria-label', 'Fechar menu');
    menu.setAttribute('aria-hidden', 'false');
    menu.querySelectorAll('a').forEach((a) => a.removeAttribute('tabindex'));
  };
  botao.addEventListener('click', () => (raiz.classList.contains('menu-aberto') ? fechar() : abrir()));
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', fechar));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') fechar(); });
}
