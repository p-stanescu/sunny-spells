#!/usr/bin/env bash

set -euo pipefail

infrastructure_directory="src/infrastructure-as-code"
infrastructure_environment="${infrastructure_directory}/.env"
infrastructure_secrets="${infrastructure_directory}/.env.local"
plan_file="sunny-spells.tfplan"

# --------------// Environment loading \\----------------

set -a

if [ -f "$infrastructure_environment" ]; then
  source "$infrastructure_environment"
fi

if [ -f "$infrastructure_secrets" ]; then
  source "$infrastructure_secrets"
fi

source deployment.env
set +a

# --------------// Terraform variables \\----------------

export TF_VAR_cloudflare_account_id="$CLOUDFLARE_ACCOUNT_ID"
export TF_VAR_pages_project_name="$PAGES_PROJECT_NAME"
export TF_VAR_workers_dev_subdomain="$WORKERS_DEV_SUBDOMAIN"
export TF_VAR_sunny_spells_api_worker_name="$SUNNY_SPELLS_API_WORKER_NAME"
export TF_VAR_sunny_spells_weather_cache_worker_name="$SUNNY_SPELLS_WEATHER_CACHE_WORKER_NAME"

# --------------// Worker bundle validation \\----------------

if [ ! -f dist-workers/api-worker.mjs ] || [ ! -f dist-workers/weather-data-cache-worker.mjs ]; then
  printf "❌ Cloudflare Worker bundles are missing.\n\n"
  printf "⚠️ Run pnpm build:cloudflare-workers before creating a Terraform plan.\n\n"
  exit 1
fi

# --------------// Terraform plan \\----------------

printf "📋 Creating the Terraform deployment plan...\n\n"
terraform -chdir="$infrastructure_directory" plan -out="$plan_file"
printf "\n✅ Saved the Terraform plan to %s.\n" "$plan_file"
