# Site assistant proxy

A Cloudflare Worker that lets the chat on nevinselby.github.io use Gemini without
putting the API key in the browser.

```
browser ──POST /chat──▶ Worker (holds GEMINI_API_KEY) ──▶ Gemini
                          │
                          └── reads https://nevinselby.github.io/assistant-context.json
```

## What keeps it safe

- **The key never leaves the Worker.** It is a Worker secret, not in the repo and not in the site build.
- **Only the site can call it.** Browsers on other origins are refused (CORS).
- **Rate limits.** 8 questions a minute per visitor, 40 a minute in total.
- **Small requests.** Questions are capped at 500 characters, the last 6 turns of history at most, and answers at 400 tokens.
- **Answers come only from the site.** The model gets the site's public text (`assistant-context.json`, built by `vite.config.ts`) plus a system prompt that keeps it on topic. It has no tools and can't reach anything else.
- **The site still works if the Worker fails.** When it's down, rate-limited or out of quota, the chat falls back to the built-in keyword engine.

Use a Gemini key from a Google Cloud project **without billing enabled**. Then the worst case is
the free quota running out for the day, never a bill. Use a separate key from the nightly sync
so the two don't share quota.

## One-time setup

Run this from the repo root and follow the prompts:

```bash
bash worker/setup.sh
```

It logs you in to Cloudflare, deploys the Worker, asks you to paste your Gemini key (stored as a
Cloudflare secret), saves the Worker's URL into `src/lib/assistantUrl.ts`, and asks the real model
a test question. Then commit `src/lib/assistantUrl.ts` and push; the live site's chat uses Gemini
from that deploy on.

The Worker carries a copy of the site's content (`src/context.json`) as a fallback, so it works
even before the new site is live. Re-run the script (or just `npx wrangler deploy` in `worker/`)
after big content changes to refresh that copy; normally it reads the live site anyway.

## Local development

```bash
# terminal 1, the site
npm run dev
# terminal 2, the Worker (it reads the key from worker/.dev.vars, which git ignores)
echo "GEMINI_API_KEY=your-key" > worker/.dev.vars
cd worker && npm run dev
```

Then create `.env.local` in the site root with `VITE_ASSISTANT_URL=http://localhost:8787`.

To change the model, edit `MODEL` in `wrangler.toml`. To change how it talks, edit
`SYSTEM_PROMPT` in `src/index.ts`.
