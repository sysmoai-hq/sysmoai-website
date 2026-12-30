# AGENTS.md — SYSmoAI Website (sysmoai.com)

## Project
- Domain: sysmoai.com
- Repo: github.com/sysmoai/sysmoai-website
- Stack: React+Vite (pnpm workspace monorepo, artifact: artifacts/sysmoai-website)
- Live: Cloudflare Pages via GitHub Actions
- Owner: Emon Hossain <hello@sysmoai.com>

## Truth Rules
- NEVER claim: "500+ projects", "Private Limited", "Credit card via Stripe"
- NEVER claim: "Results Guaranteed" or "guaranteed or rebuilt free"
- Payment phrasing: "Payment details confirmed at proposal stage"
- International: "Global delivery. Payment details confirmed at proposal stage."
- The NEVER rules are checked on every build by `artifacts/sysmoai-website/scripts/verify-claims.mjs`; a page that breaks one fails `pnpm run build`. When you add a rule here, add its pattern to `scripts/claims-gate.mjs` and a case to `scripts/verify-claims.test.mjs`.

## Build
- pnpm install + pnpm build from artifacts/sysmoai-website
- Output: dist/ → CF Pages deploy

## Deploy
- Push to main → GitHub Actions → CF Pages
- CF project: sysmoai-website
- Requires: CF_API_TOKEN + CF_ACCOUNT_ID secrets in GitHub
