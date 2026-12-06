#!/usr/bin/env bash

set -euo pipefail

source util-scripts/load-deployment-env.sh

# --------------// Frontend build \\----------------

pnpm build:app

# --------------// Cloudflare Pages deployment \\----------------

export WRANGLER_SEND_METRICS="false"

printf "\n🚀 Deploying the frontend to Cloudflare Pages...\n\n"
# The build generates wrangler.json with the shared project name and output directory.
pnpm exec wrangler pages deploy

printf "\n✅ Frontend deployed successfully.\n"
