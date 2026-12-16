/**
 * How blogMeta.ts is derived from blogPosts.ts. blogMeta.ts is the small copy
 * the browser loads for titles and descriptions, so the main bundle does not
 * carry every article body. `pnpm run sync:blog-meta` writes it with these
 * rules, and the build fails if the two files drift apart.
 */
import type { BlogPostMeta } from './blogMeta';

const MAX_DESCRIPTION = 155;

const ENDS_SENTENCE = /[.!?]["')\]]?$/;

/**
 * A meta description that never stops in the middle of a word. Text that fits
 * and ends a sentence is kept as it is. Anything else is treated as cut off:
 * the descriptions in blogPosts.ts were clipped at a fixed length, so text
 * that does not end a sentence usually ends in half a word. The last
 * (possibly partial) word is dropped and an ellipsis added, unless what is
 * left already ends a sentence.
 */
export function trimDescription(text: string, max = MAX_DESCRIPTION): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (!clean) return '';
  if (clean.length <= max && ENDS_SENTENCE.test(clean)) return clean;
  // Never leave half of a surrogate pair (an emoji) at the cut.
  const room = clean.slice(0, max - 1).replace(/[\uD800-\uDBFF]$/, '');
  const cut = room.lastIndexOf(' ');
  const words = (cut > 0 ? room.slice(0, cut) : room).replace(/[\s,;:—–-]+$/, '');
  return ENDS_SENTENCE.test(words) ? words : `${words}…`;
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
