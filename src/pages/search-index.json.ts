import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { postHref, sortedPosts } from '../lib/posts';

export const GET: APIRoute = async () => {
  const posts = sortedPosts(
    await getCollection('posts', ({ data }) => !data.draft),
  );

  const items = posts.map((post) => ({
    title: post.data.title,
    description: post.data.description ?? '',
    tags: post.data.tags,
    href: postHref(post),
  }));

  return new Response(JSON.stringify(items), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
