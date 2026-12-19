import Giscus from '@giscus/react';
import { GISCUS } from '../config';

export default function Comentarios() {
  if (!GISCUS.repoId || !GISCUS.categoryId) {
    return (
      <p className="rounded-xl border border-dashed border-[#1f2d4a] p-5 text-sm text-[#8a97b3]">
        Comentários ainda não configurados. Siga o passo a passo do README para ativar o giscus.
      </p>
    );
  }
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
