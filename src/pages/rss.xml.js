import rss from '@astrojs/rss';
import { SITE } from '@/data/site';
import { getPosts } from '@/lib/posts';
import { url } from '@/lib/url';

export async function GET(context) {
  const posts = await getPosts();
  return rss({
    title: `${SITE.nome} · Blog`,
    description: SITE.descricao,
    site: new URL(url('/'), context.site),
    items: posts.map(p => ({ title: p.data.titulo, description: p.data.resumo, pubDate: p.data.data, link: `blog/${p.id}/` })),
  });
}
