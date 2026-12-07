#!/usr/bin/env bash

# Sourced by deployment scripts from the repository root.
# Settings and credentials live in the ignored root .env.production file.
set -a
source .env.production
set +a

# Map the shared settings to the names expected by Terraform and Wrangler.
export TF_VAR_cloudflare_account_id="$CLOUDFLARE_ACCOUNT_ID"
export TF_VAR_api_base_path="$API_BASE_PATH"
export TF_VAR_pages_project_name="$PAGES_PROJECT_NAME"
export TF_VAR_sunny_spells_api_worker_name="$SUNNY_SPELLS_API_WORKER_NAME"
export TF_VAR_sunny_spells_weather_cache_worker_name="$SUNNY_SPELLS_WEATHER_CACHE_WORKER_NAME"
export CLOUDFLARE_API_TOKEN="${CLOUDFLARE_API_TOKEN:-${TF_VAR_cloudflare_api_token:-}}"
export TF_VAR_cloudflare_api_token="$CLOUDFLARE_API_TOKEN"
