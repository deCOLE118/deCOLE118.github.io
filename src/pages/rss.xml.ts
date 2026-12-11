import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { postHref, sortedPosts } from '../lib/posts';
import { site } from '../lib/site';

export async function GET(context: APIContext) {
  const posts = sortedPosts(
    await getCollection('posts', ({ data }) => !data.draft),
  );

  return rss({
    title: site.title,
    description: site.description,
    site: context.site ?? site.url,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.description ?? post.data.title,
      link: postHref(post),
      categories: post.data.tags,
    })),
    customData: '<language>zh-CN</language>',
  });
}
