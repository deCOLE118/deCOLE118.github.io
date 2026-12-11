import type { CollectionEntry } from 'astro:content';

/** 统一生成文章 URL。frontmatter 里的 slug 优先，否则使用 /posts/<id>/。 */
export function postHref(post: CollectionEntry<'posts'>): string {
  const custom = post.data.slug?.replace(/^\/+|\/+$/g, '');
  const path = custom ? custom : `posts/${post.id}`;
  return `/${path
    .split('/')
    .filter(Boolean)
    .map((part) => encodeURIComponent(part))
    .join('/')}/`;
}

/** 只取日期部分，避免时区把日期减一天。 */
export function formatDate(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatMonthDay(date: Date): string {
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${m}-${d}`;
}

/** 中文按约 400 字/分钟估算，最少 1 分钟。 */
export function readingTime(raw: string | undefined): number {
  if (!raw) return 1;
  const chars = raw.replace(/\s+/g, '').length;
  return Math.max(1, Math.round(chars / 400));
}

export function sortedPosts(posts: CollectionEntry<'posts'>[]): CollectionEntry<'posts'>[] {
  return [...posts].sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
