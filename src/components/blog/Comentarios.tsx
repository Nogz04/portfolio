import { useEffect, useState } from 'react';
import Giscus from '@giscus/react';
import { GISCUS } from '@/data/giscus';

// O giscus acompanha o tema do site (claro/escuro) e reage quando a pessoa troca.
const temaGiscus = () => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark_dimmed');

export default function Comentarios() {
  const [tema, setTema] = useState('dark_dimmed');
  useEffect(() => {
    setTema(temaGiscus());
    const obs = new MutationObserver(() => setTema(temaGiscus()));
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => obs.disconnect();
  }, []);
  if (!GISCUS.repoId || !GISCUS.categoryId) return null;
  return (
    <Giscus
      repo={GISCUS.repo as `${string}/${string}`}
      repoId={GISCUS.repoId}
      category={GISCUS.category}
      categoryId={GISCUS.categoryId}
      mapping="pathname"
      strict="0"
      reactionsEnabled="1"
      emitMetadata="0"
      inputPosition="top"
      theme={tema}
      lang="pt"
      loading="lazy"
    />
  );
}
