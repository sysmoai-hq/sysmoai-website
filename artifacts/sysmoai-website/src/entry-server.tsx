/**
 * Build-time server entry. scripts/generate-static.ts imports the SSR bundle
 * built from this file and calls render() once per route, so the HTML file
 * for every URL already contains the page's real headings, text and links.
 * Nothing here runs in the browser or on the Cloudflare Worker.
 */
import { prerenderToNodeStream } from 'react-dom/static';
import App from './App';

export async function render(path: string): Promise<string> {
  const errors: unknown[] = [];
  // Resolves only after every lazy route chunk and Suspense boundary is done.
  const { prelude } = await prerenderToNodeStream(<App ssrPath={path} />, {
    onError(error) {
      errors.push(error);
    },
  });

  const chunks: Buffer[] = [];
  for await (const chunk of prelude) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  if (errors.length > 0) {
    throw new Error(`prerender of ${path} failed: ${String(errors[0])}`, { cause: errors[0] });
  }
  return Buffer.concat(chunks).toString('utf-8');
}
