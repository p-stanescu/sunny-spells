#!/usr/bin/env bash

set -euo pipefail

build_worker() {
  local entry_point="$1"
  local output_file="$2"

  printf "📦 Building %s...\n\n" "$entry_point"
  pnpm exec esbuild "$entry_point" \
    --bundle \
    --platform=browser \
    --format=esm \
    --outfile="$output_file" \
    --log-level=info
}

# --------------// Build preparation \\----------------

mkdir -p dist-workers

# --------------// Worker builds \\----------------

build_worker \
  "src/back-end/workers/apiWorker.ts" \
  "dist-workers/api-worker.mjs"

build_worker \
  "src/back-end/workers/weatherDataCacheWorker.ts" \
  "dist-workers/weather-data-cache-worker.mjs"

printf "\n✅ Cloudflare Worker bundles built successfully.\n"
