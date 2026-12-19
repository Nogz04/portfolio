// Prefixa o caminho base do site (ex.: /portfolio) e garante a barra final nas páginas.
// Se o site passar a usar domínio próprio, basta apagar o "base" em astro.config.mjs.
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export function url(caminho: string): string {
  const [rota, ancora] = caminho.split('#');
  const comBarra = /\.[a-z0-9]+$/i.test(rota) || rota.endsWith('/') ? rota : `${rota}/`;
  const completo = BASE + (comBarra.startsWith('/') ? comBarra : `/${comBarra}`);
  return ancora !== undefined ? `${completo}#${ancora}` : completo;
}
