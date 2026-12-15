# AI chat on sysmoai.com

A small chat with the SYSmoAI AI adviser. **It is off by default.** While it is off, visitors never download it and nothing is shown.

## How it works
- `src/App.tsx` loads `src/chat/ChatWidget.tsx` only when both variables below are set at build time, and only in the browser (the prerendered HTML never contains it).
- `src/chat/client.ts` holds the whole API contract with the customer-agent engine (repo `brand-support-agent`).
- `business_id` is always `sysmoai`. Nothing is sent before the visitor's first message. No cookies. The chat is kept in the browser tab (`sessionStorage`) and ends with it.
- When the engine hands over to a person, the visitor sees the contact page and email: the team cannot write back into the chat.
- If the engine does not answer in 30 seconds, the visitor keeps their text and sees the email address.
- `vite.config.ts` adds the engine's origin to `connect-src` in the built `_headers`, only when the chat is on.

## Variables (build time, not secret)
| Name | Value |
|---|---|
| `VITE_AI_CHAT_ENABLED` | `true` turns it on. Anything else is off. |
| `VITE_AI_CHAT_API` | `https://` base URL of the engine, without a path. `http://localhost` also works, for testing. |

Set them in the environment of the build command, not in an `.env` file: the security-header step reads the environment only. Both end up in public JavaScript. Never put a key in either.

## Before turning it on
1. Emon says yes.
2. The engine serves `/web/v1/chat` and `/web/v1/erase` for `sysmoai`, accepts only this site's origin, and limits requests.
3. The 20 test chats for `sysmoai` have passed.
4. The privacy policy says what the chat stores, for how long, which AI provider processes it, and how to delete it.

## Turning it off
Build without `VITE_AI_CHAT_ENABLED` and deploy. The engine's own switch stops replies at once, without a deploy.

## Tests
From `artifacts/sysmoai-website`: `pnpm test`
