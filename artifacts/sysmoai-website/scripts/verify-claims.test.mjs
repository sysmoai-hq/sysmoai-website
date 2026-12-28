import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { RULES, findViolations, scanDirectory, toText } from './claims-gate.mjs';

const CLI = path.join(path.dirname(fileURLToPath(import.meta.url)), 'verify-claims.mjs');
const ids = (text) => findViolations(text).map((v) => v.id);

/** Writes the given files into a new temporary folder, runs fn, then removes the folder. */
function withBuild(files, fn) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'verify-claims-'));
  try {
    for (const [name, body] of Object.entries(files)) {
      fs.mkdirSync(path.dirname(path.join(dir, name)), { recursive: true });
      fs.writeFileSync(path.join(dir, name), body);
    }
    return fn(dir);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

test('every truth rule in AGENTS.md has a pattern', () => {
  assert.deepEqual(RULES.map((r) => r.id), [
    'project-count', 'private-limited', 'stripe-card', 'results-guaranteed', 'rebuilt-free',
  ]);
});

test('the forbidden claims are caught', () => {
  assert.deepEqual(ids('Trusted by clients on 500+ projects worldwide'), ['project-count']);
  assert.deepEqual(ids('SYSmoAI Private Limited, Dhaka'), ['private-limited']);
  assert.deepEqual(ids('Pay by credit card via Stripe'), ['stripe-card']);
  assert.deepEqual(ids('Results Guaranteed.'), ['results-guaranteed']);
  assert.deepEqual(ids('We deliver guaranteed results in 30 days'), ['results-guaranteed']);
  assert.deepEqual(ids('Guaranteed or rebuilt free.'), ['rebuilt-free']);
});

test('the free-rebuild promise is caught in other words too', () => {
  // The sentence that was live on /refund-policy until this gate was added.
  assert.deepEqual(
    ids("Guarantee: If the stated goal isn't met after delivery and one revision cycle, we rebuild the automation at no additional charge."),
    ['rebuilt-free'],
  );
  assert.deepEqual(ids('If it fails the test it is rebuilt for free.'), ['rebuilt-free']);
  assert.deepEqual(ids('We will rebuild it at no extra cost.'), ['rebuilt-free']);
  assert.deepEqual(ids('We rebuild the workflow free of charge.'), ['rebuilt-free']);
});

test('honest sentences already on the site are not flagged', () => {
  const allowed = [
    'Do you guarantee results? We do not promise revenue, savings or rankings.',
    "This is the spray and pray method. And in 2026, it's a guaranteed way to stay unemployed.",
    'Trust: brand + reviews + guarantee',
    'If a workflow needs to be rebuilt to be reliable, we say so and quote it before taking it on.',
    'The scenarios or zaps themselves, built or rebuilt in your account, with AI steps where they help',
    'Moving also means rebuilding and maintaining something new. A free first call is available.',
    'I know bKash is more important than Stripe.',
    'A previous package description that lists a standard refund percentage, fixed delivery guarantee, or universal commercial promise is superseded.',
    'Payment details confirmed at proposal stage.',
  ];
  for (const sentence of allowed) assert.deepEqual(ids(sentence), [], sentence);
});

test('a rebuild and a free offer in separate sentences are not joined', () => {
  assert.deepEqual(ids('We rebuild the workflow when it fails. Book a call at no cost.'), []);
});

test('toText keeps what visitors and search engines read', () => {
  const html = [
    '<html><head><title>Refund Policy</title>',
    '<meta name="description" content="Results Guaranteed for every client">',
    '<style>.x{color:red}</style><script>var privateLimited = "Private Limited";</script>',
    '<script type="application/ld+json">{"name":"We rebuild it for free"}</script></head>',
    '<body><h1>Refund&nbsp;Policy</h1><p>We don&#x27;t hide <strong>anything</strong>.</p></body></html>',
  ].join('');
  const text = toText(html);
  assert.match(text, /Results Guaranteed for every client/); // meta description
  assert.match(text, /We rebuild it for free/); // structured data
  assert.match(text, /Refund Policy/);
  assert.match(text, /We don't hide anything/);
  assert.doesNotMatch(text, /privateLimited|color:red/); // inline scripts and styles are dropped
  assert.deepEqual(ids(text), ['results-guaranteed', 'rebuilt-free']);
});

test('scanDirectory reports the file and the rule, in pages and in script bundles', () => {
  withBuild({
    'index.html': '<h1>Home</h1><p>Payment details confirmed at proposal stage.</p>',
    'refund-policy/index.html': '<ul><li><strong>Guarantee:</strong> we rebuild the automation at no additional charge.</li></ul>',
    'assets/index-abc123.js': 'const a=e.jsx("p",{children:"Results Guaranteed"});export{a};',
    'assets/vendor-def456.js': 'function rebuild(t){return t.cache.clear(),t}export{rebuild};',
    'assets/site.css': '.guaranteed-results{color:red}',
    'llms.txt': 'SYSmoAI builds AI systems.',
  }, (dir) => {
    const { files, violations } = scanDirectory(dir);
    assert.equal(files, 5); // the stylesheet is not checked
    assert.deepEqual(
      violations.map((v) => [v.file, v.id]),
      [['assets/index-abc123.js', 'results-guaranteed'], ['refund-policy/index.html', 'rebuilt-free']],
    );
  });
});

test('the command exits 1 on a forbidden claim, 0 on a clean build and 2 with nothing to check', () => {
  const run = (dir) => spawnSync(process.execPath, [CLI, dir], { encoding: 'utf8' });

  withBuild({ 'index.html': '<p>We rebuild the automation at no additional charge.</p>' }, (dir) => {
    const result = run(dir);
    assert.equal(result.status, 1);
    assert.match(result.stderr, /FAIL: 1 forbidden claim/);
    assert.match(result.stderr, /index\.html: NEVER claim "guaranteed or rebuilt free"/);
  });

  withBuild({ 'index.html': '<p>Payment details confirmed at proposal stage.</p>' }, (dir) => {
    const result = run(dir);
    assert.equal(result.status, 0);
    assert.match(result.stdout, /PASS: 1 files checked against 5 truth rules/);
  });

  withBuild({}, (dir) => {
    assert.equal(run(dir).status, 2); // an empty folder
    assert.equal(run(path.join(dir, 'missing')).status, 2); // no folder at all
  });
});
