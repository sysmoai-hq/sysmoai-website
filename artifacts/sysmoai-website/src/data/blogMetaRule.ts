/**
 * How blogMeta.ts is derived from blogPosts.ts. blogMeta.ts is the small copy
 * the browser loads for titles and descriptions, so the main bundle does not
 * carry every article body. `pnpm run sync:blog-meta` writes it with these
 * rules, and the build fails if the two files drift apart.
 */
import type { BlogPostMeta } from './blogMeta';

const MAX_DESCRIPTION = 155;

/**
 * A meta description that never stops in the middle of a word. Text that fits
 * and ends a sentence is kept as it is; anything else is cut at the last word
 * boundary and closed with an ellipsis.
 */
export function trimDescription(text: string, max = MAX_DESCRIPTION): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max && /[.!?]$/.test(clean)) return clean;
  const room = clean.slice(0, max - 1);
  const cut = room.lastIndexOf(' ');
  const words = (cut > 0 ? room.slice(0, cut) : room).replace(/[\s,;:—–-]+$/, '');
  return `${words}…`;
}

export function toBlogMeta(post: {
  slug: string;
  title: string;
  metaDescription: string;
  publishDate: string;
  author: string;
}): BlogPostMeta {
  return {
    slug: post.slug,
    title: post.title,
    metaDescription: trimDescription(post.metaDescription),
    publishDate: post.publishDate,
    author: post.author,
  };
}
