#!/usr/bin/env node
/**
 * Fails when the built site states a claim that AGENTS.md > "Truth Rules"
 * forbids. It runs at the end of `pnpm run build`, so a build that breaks a
 * rule stops before anything can be deployed.
 *
 * Usage:  node scripts/verify-claims.mjs [directory]   (default: dist/public)
 * Exit codes: 0 clean, 1 forbidden claim found, 2 no build output to check.
 *
 * The rules and the scanner are in scripts/claims-gate.mjs.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { RULES, scanDirectory } from './claims-gate.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const dir = path.resolve(process.argv[2] ?? path.join(here, '..', 'dist', 'public'));

if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) {
  console.error(`[verify-claims] FAIL: no build output at ${dir}. Run the build first.`);
  process.exit(2);
}

const { files, violations } = scanDirectory(dir);

if (files === 0) {
  console.error(`[verify-claims] FAIL: nothing to check in ${dir}.`);
  process.exit(2);
}

if (violations.length > 0) {
  console.error(`[verify-claims] FAIL: ${violations.length} forbidden claim(s) in the built site (AGENTS.md > Truth Rules).`);
  for (const v of violations) {
    console.error(`  ${v.file}: ${v.rule}`);
    console.error(`    "...${v.excerpt}..."`);
  }
  process.exit(1);
}

console.log(`[verify-claims] PASS: ${files} files checked against ${RULES.length} truth rules.`);
