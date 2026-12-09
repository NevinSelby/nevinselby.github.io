#!/usr/bin/env bash
# One-time setup for the site assistant's Gemini proxy.
# Run it yourself from the repo root:   bash worker/setup.sh
#
# It will:
#   1. log you in to Cloudflare (a browser window opens; a free account is enough)
#   2. build the site and copy its content into the Worker as a fallback
#   3. deploy the Worker
#   4. ask you to paste your Gemini API key (stored as a Cloudflare secret, never in git)
#   5. save the Worker's URL into src/lib/assistantUrl.ts so the site uses it
#   6. ask the real model a test question
set -euo pipefail
cd "$(dirname "$0")"

echo "→ Installing the Worker's tools"
npm install --silent --no-audit --no-fund

if ! npx wrangler whoami 2>/dev/null | grep -q "You are logged in"; then
  echo "→ Logging in to Cloudflare (a browser window will open)"
  npx wrangler login
fi

echo "→ Building the site to refresh the Worker's copy of its content"
(cd .. && npm run build >/dev/null)
cp ../dist/assistant-context.json src/context.json

echo "→ Deploying the Worker"
deploy_log=$(npx wrangler deploy 2>&1 | tee /dev/stderr)
url=$(printf '%s' "$deploy_log" | grep -Eo 'https://[a-zA-Z0-9.-]+\.workers\.dev' | head -1)
if [ -z "$url" ]; then
  echo "Couldn't find the Worker URL in the deploy output above." >&2
  exit 1
fi

echo
echo "→ Paste your Gemini API key when asked."
echo "  Create one at https://aistudio.google.com/apikey, in a Google project with billing OFF,"
echo "  so the worst case is running out of free quota, never a bill."
npx wrangler secret put GEMINI_API_KEY

printf "// Written by worker/setup.sh after it deploys the Worker. Empty until then.\nexport const DEPLOYED_ASSISTANT_URL = '%s';\n" "$url" > ../src/lib/assistantUrl.ts
echo "→ Saved $url to src/lib/assistantUrl.ts"

echo "→ Asking the real model a test question (the new secret can take a few seconds to apply)"
sleep 8
answer=$(curl -sN -X POST "$url/chat" -H 'Origin: https://nevinselby.github.io' -H 'Content-Type: application/json' \
  -d '{"question":"In one sentence, what is Plus100?"}')
echo
echo "   $answer"
echo
case "$answer" in
  *'"error"'*) echo "✗ The Worker answered with an error. If it says not_configured, run: npx wrangler secret put GEMINI_API_KEY" ;;
  *) echo "✓ Gemini is answering. Commit src/lib/assistantUrl.ts and push, and the live site's chat will use it." ;;
esac
