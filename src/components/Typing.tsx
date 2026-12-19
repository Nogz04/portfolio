import { useEffect, useState } from 'react';

const FRASES = ['System design', 'Arquitetura bem estruturada', 'Código limpo', 'Clean Architecture', 'Testes automatizados', 'APIs REST', 'Mensageria e Pub/Sub', 'Python, Java e SQL'];

export default function Typing() {
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  const [apagando, setApagando] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(FRASES[0].length); return; }
    const f = FRASES[i];
    const t = setTimeout(() => {
      if (!apagando && n < f.length) setN(n + 1);
      else if (!apagando) setApagando(true);
      else if (n > 0) setN(n - 1);
      else { setApagando(false); setI((i + 1) % FRASES.length); }
    }, !apagando && n === f.length ? 1400 : apagando ? 28 : 55);
    return () => clearTimeout(t);
  }, [n, apagando, i]);

  return (
    <span className="font-mono text-[#f59e42]" aria-label={FRASES[0]}>
      {FRASES[i].slice(0, n)}<span className="animate-pulse">▍</span>
    </span>
  );
}
