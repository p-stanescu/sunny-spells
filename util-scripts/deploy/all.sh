#!/usr/bin/env bash

set -euo pipefail

# Check the code, then build both parts before deploying either.
pnpm typecheck
pnpm lint
pnpm test
pnpm build:cloudflare-workers
pnpm build:app

# Terraform asks for confirmation. Cancellation stops this script too.
pnpm terraform:apply

# Upload the existing build. If this fails, the backend remains deployed.
bash util-scripts/deploy/frontend.sh

printf '\n✅ Backend and frontend deployment commands completed successfully.\n'
