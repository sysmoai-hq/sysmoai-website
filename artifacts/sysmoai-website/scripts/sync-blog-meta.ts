/**
 * Rewrites src/data/blogMeta.ts from src/data/blogPosts.ts.
 * Run after adding or editing a post: pnpm run sync:blog-meta
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const TARGET = path.resolve(__dirname, '..', 'src', 'data', 'blogMeta.ts');

const { blogPosts } = (await import('../src/data/blogPosts.js')) as typeof import('../src/data/blogPosts');
const { toBlogMeta } = (await import('../src/data/blogMetaRule.js')) as typeof import('../src/data/blogMetaRule');

const entries = blogPosts.map(toBlogMeta).map(
  (m) => `  {
    slug: ${JSON.stringify(m.slug)},
    title: ${JSON.stringify(m.title)},
    metaDescription: ${JSON.stringify(m.metaDescription)},
    publishDate: ${JSON.stringify(m.publishDate)},
    author: ${JSON.stringify(m.author)},
  },`,
);

const file = `// Generated from blogPosts.ts by scripts/sync-blog-meta.ts. Do not edit by hand:
// run \`pnpm run sync:blog-meta\`. The build fails if this file is out of date.
export interface BlogPostMeta {
  slug: string;
  title: string;
  metaDescription: string;
  publishDate: string;
  author: string;
}

export const blogPostsMeta: BlogPostMeta[] = [
${entries.join('\n')}
];
`;

fs.writeFileSync(TARGET, file, 'utf-8');
console.log(`✓ Wrote blogMeta.ts with ${entries.length} posts`);
