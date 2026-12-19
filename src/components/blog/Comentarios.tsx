import Giscus from '@giscus/react';
import { GISCUS } from '@/data/giscus';

export default function Comentarios() {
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
      theme="dark_dimmed"
      lang="pt"
      loading="lazy"
    />
  );
}
