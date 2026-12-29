/**
 * Claim gate: the rules and the scanner.
 *
 * The repository forbids a short list of claims in AGENTS.md > "Truth Rules".
 * scanDirectory() reads a build output and reports every file that states one.
 * scripts/verify-claims.mjs runs it at the end of `pnpm run build`.
 *
 * When a rule is added to AGENTS.md, add its pattern to RULES and a case to
 * scripts/verify-claims.test.mjs.
 */
import fs from 'node:fs';
import path from 'node:path';

export const RULES = [
  {
    id: 'project-count',
    rule: 'NEVER claim "500+ projects"',
    pattern: /500\s*\+\s*projects/i,
  },
  {
    id: 'private-limited',
    rule: 'NEVER claim "Private Limited"',
    pattern: /private\s+limited/i,
  },
  {
    id: 'stripe-card',
    rule: 'NEVER claim "Credit card via Stripe"',
    pattern: /credit\s+cards?\s+via\s+stripe/i,
  },
  {
    id: 'results-guaranteed',
    rule: 'NEVER claim "Results Guaranteed"',
    pattern: /results[\s-]+guaranteed|guaranteed\s+results/i,
  },
  {
    id: 'rebuilt-free',
    rule: 'NEVER claim "guaranteed or rebuilt free"',
    // The literal phrase, and the same promise in other words: a rebuild that
    // is free or at no (additional/extra) charge or cost, within one sentence.
    pattern:
      /guaranteed\s+or\s+rebuilt\s+free|\brebuil[dt]\b[^.!?]{0,80}?\b(?:for\s+free|free\s+of\s+charge|at\s+no\s+(?:additional\s+|extra\s+)?(?:charge|cost))\b|\brebuilt\s+free\b/i,
  },
];

const ENTITIES = {
  '&nbsp;': ' ', '&#160;': ' ', '&amp;': '&', '&quot;': '"', '&#34;': '"',
  '&#x27;': "'", '&#39;': "'", '&apos;': "'", '&lt;': '<', '&gt;': '>',
};

/**
 * Reduces HTML to the text a visitor or a search engine reads: visible text,
 * structured data (JSON-LD) and the text attributes of tags (meta content,
 * alt, title, aria-label). Other scripts and styles are dropped.
 */
export function toText(html) {
  return html
    .replace(/<(script|style)\b([^>]*)>([\s\S]*?)<\/\1>/gi, (_m, _tag, attrs, body) =>
      /application\/ld\+json/i.test(attrs) ? ` ${body} ` : ' ')
    .replace(/<[^>]+>/g, (tag) => {
      const values = [...tag.matchAll(/\b(?:content|alt|title|aria-label)="([^"]*)"/gi)].map((m) => m[1]);
      return ` ${values.join(' ')} `;
    })
    .replace(/&(?:nbsp|amp|quot|apos|lt|gt|#160|#34|#39|#x27);/gi, (e) => ENTITIES[e.toLowerCase()] ?? ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Returns one entry per rule that the text breaks, with the words that broke it. */
export function findViolations(text) {
  const found = [];
  for (const { id, rule, pattern } of RULES) {
    const match = pattern.exec(text);
    if (match) {
      const start = Math.max(0, match.index - 60);
      const end = Math.min(text.length, match.index + match[0].length + 40);
      found.push({ id, rule, excerpt: text.slice(start, end).trim() });
    }
  }
  return found;
}

// Pages, plain-text and data files, and the script bundles: a page that is
// rendered only in the browser keeps its words in a bundle, not in an HTML file.
const CHECKED_FILE = /\.(?:html|txt|xml|json|webmanifest|js|mjs)$/i;

function listFiles(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...listFiles(full));
    else if (CHECKED_FILE.test(entry.name)) out.push(full);
  }
  return out.sort();
}

/** Checks every page, text file and script bundle under a directory. Returns { files, violations }. */
export function scanDirectory(dir) {
  const files = listFiles(dir);
  const violations = [];
  for (const file of files) {
    const raw = fs.readFileSync(file, 'utf8');
    const text = /\.html$/i.test(file) ? toText(raw) : raw.replace(/\s+/g, ' ');
    for (const violation of findViolations(text)) {
      violations.push({ file: path.relative(dir, file).split(path.sep).join('/'), ...violation });
    }
  }
  return { files: files.length, violations };
}
