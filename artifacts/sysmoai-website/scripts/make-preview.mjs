// Copies the production build to dist/preview and hides it from search engines.
import { appendFileSync, cpSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

rmSync('dist/preview', { recursive: true, force: true });
cpSync('dist/public', 'dist/preview', { recursive: true });

const headers = readFileSync('dist/preview/_headers', 'utf8');
writeFileSync('dist/preview/_headers', headers.replace('/*\n', '/*\n  X-Robots-Tag: noindex, nofollow\n').replace('/*\r\n', '/*\r\n  X-Robots-Tag: noindex, nofollow\r\n'));
writeFileSync('dist/preview/robots.txt', 'User-agent: *\nDisallow: /\n');
appendFileSync('dist/preview/_headers', '\n');
console.log('dist/preview ready (noindex)');
