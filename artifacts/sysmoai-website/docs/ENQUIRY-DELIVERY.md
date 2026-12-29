# Contact form delivery

The contact form posts to `/api/enquiry`. `worker/index.mjs` checks the message and emails it to `hello@sysmoai.com` through Cloudflare Email Sending, with the visitor's address as reply-to. Nothing is stored. If delivery fails, the page tells the visitor and offers their own email app, WhatsApp, or the text to copy.

No new account, API key or paid plan is needed as far as Cloudflare's documentation says on 29 December 2026: sending to a verified address of the account is free on the Workers Free plan. Check that page again before the set-up.

## Set-up, once, by the owner
1. In the Cloudflare dashboard, onboard `sysmoai.com` for **Email Sending**. It adds records under `cf-bounce.sysmoai.com` and leaves an existing DMARC record alone (the domain had one, `p=none`, on 29 December 2026). In the same place turn **Email preview** off: it is on by default and keeps sent messages for about seven days. **Do not switch on Email Routing**: it needs its own root MX records and conflicts with the present mailbox.
2. Before and after step 1, compare the root MX, SPF and DMARC records. The root MX records must not change.
3. Add `hello@sysmoai.com` as a destination address and press the link in the mail Cloudflare sends there.
4. Check that `wrangler --version` is 4.36 or newer on the deploying computer.
5. Build and deploy as usual. The deploy needs the owner's approval.

## Check after the deploy
- Send one test message from the live form. It must reach the mailbox, and Reply must address the visitor. Look in spam too.
- `https://sysmoai.com/api/enquiry` opened in a browser answers `{"ok":false,"error":"method"}`.
- An unknown address still gives the site's own 404 page, and an old address still redirects.

## Undo
Before deploying, note the version that is live. To undo, roll the Worker back to it in Cloudflare (Workers & Pages, `sysmoai-website`, Deployments, Rollback) or with `wrangler rollback <version id>`. The form returns to opening the visitor's email app. The DNS records under `cf-bounce` can stay; they do nothing alone.

## Tests
From `artifacts/sysmoai-website`: `node --test worker/index.test.mjs`. They need no installed packages and send nothing.
