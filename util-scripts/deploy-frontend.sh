#!/usr/bin/env bash

set -euo pipefail

repository_directory="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

# shellcheck source=../deployment.env
source "${repository_directory}/deployment.env"

mode="${1:-}"

if [ "$mode" != "build" ] && [ "$mode" != "deploy" ]; then
  printf "Choose build or deploy.\n" >&2
  exit 1
fi

if [ "$mode" = "deploy" ]; then
  cloudflare_api_token="${CLOUDFLARE_API_TOKEN:-${TF_VAR_cloudflare_api_token:-}}"

  if [ -z "$cloudflare_api_token" ]; then
    printf "Set CLOUDFLARE_API_TOKEN or TF_VAR_cloudflare_api_token.\n" >&2
    exit 1
  fi
fi

export VITE_API_BASE_URL="https://${SUNNY_SPELLS_API_WORKER_NAME}.${WORKERS_DEV_SUBDOMAIN}.workers.dev${API_BASE_PATH}"

cd "$repository_directory"
pnpm build:app

if [ "$mode" = "deploy" ]; then
  export CLOUDFLARE_API_TOKEN="$cloudflare_api_token"
  export CLOUDFLARE_ACCOUNT_ID
  export WRANGLER_SEND_METRICS="false"
  export CI="true"

  pnpm exec wrangler pages deploy dist --project-name "$PAGES_PROJECT_NAME"
fi
