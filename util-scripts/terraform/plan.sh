#!/usr/bin/env bash

set -euo pipefail

infrastructure_directory="src/infrastructure-as-code"
plan_file="sunny-spells.tfplan"

# --------------// Environment loading \\----------------

source util-scripts/load-deployment-env.sh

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
