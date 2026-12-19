import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** Posts publicados (sem rascunho), do mais novo para o mais antigo. */
export async function getPosts(limite?: number): Promise<Post[]> {
  const posts = (await getCollection('blog', (p) => !p.data.rascunho)).sort(
    (a, b) => b.data.data.valueOf() - a.data.data.valueOf(),
  );
  return limite ? posts.slice(0, limite) : posts;
}

export function getTags(posts: Post[]): string[] {
  return [...new Set(posts.flatMap((p) => p.data.tags))].sort();
}

export function tempoDeLeitura(corpo = ''): number {
  return Math.max(1, Math.round(corpo.split(/\s+/).length / 200));
}
