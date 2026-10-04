#!/usr/bin/env bash

set -euo pipefail

source deployment.env

# --------------// Frontend build \\----------------

util-scripts/build/frontend.sh

# --------------// Cloudflare Pages deployment \\----------------

export CLOUDFLARE_API_TOKEN="${CLOUDFLARE_API_TOKEN:-${TF_VAR_cloudflare_api_token:-}}"
export CLOUDFLARE_ACCOUNT_ID
export WRANGLER_SEND_METRICS="false"
export CI="true"

printf "\n🚀 Deploying the frontend to Cloudflare Pages...\n\n"
pnpm exec wrangler pages deploy dist --project-name "$PAGES_PROJECT_NAME"

printf "\n✅ Frontend deployed successfully.\n"
