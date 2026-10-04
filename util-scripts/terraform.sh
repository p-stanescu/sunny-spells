#!/usr/bin/env bash

set -euo pipefail

confirm() {
  printf "%s [y/N] " "$1"
  read -r reply
  if [ "$reply" = "y" ] || [ "$reply" = "Y" ]; then
    return 0
  else
    printf "⏭️  Cancelled.\n\n"
    exit 130
  fi
}

# -------------- Input validation ----------------

if [ "$#" -eq 0 ]; then
  printf "❌ A Terraform command must be provided.\n\n"
  printf "⚠️ Usage: pnpm terraform <command> [arguments]\n\n"
  exit 1
fi

terraform_command="$1"

# --------------// Repository paths \\----------------

repository_directory="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
infrastructure_directory="${repository_directory}/src/infrastructure-as-code"
infrastructure_environment="${infrastructure_directory}/.env"

# --------------// Environment loading \\----------------

if [ -f "$infrastructure_environment" ]; then
  set -a
  # shellcheck disable=SC1090
  source "$infrastructure_environment"
  set +a
fi

# shellcheck source=../deployment.env
source "${repository_directory}/deployment.env"

# --------------// Terraform variables \\----------------

export TF_VAR_cloudflare_account_id="$CLOUDFLARE_ACCOUNT_ID"
export TF_VAR_pages_project_name="$PAGES_PROJECT_NAME"
export TF_VAR_workers_dev_subdomain="$WORKERS_DEV_SUBDOMAIN"
export TF_VAR_sunny_spells_api_worker_name="$SUNNY_SPELLS_API_WORKER_NAME"
export TF_VAR_sunny_spells_weather_cache_worker_name="$SUNNY_SPELLS_WEATHER_CACHE_WORKER_NAME"

# --------------// Command confirmation \\----------------

if [ "$terraform_command" = "apply" ] || [ "$terraform_command" = "destroy" ]; then
  confirm "⚠️  Run terraform ${terraform_command} against the Sunny Spells infrastructure?"
fi

# --------------// Terraform execution \\----------------

printf "🏗️  Running terraform %s...\n\n" "$terraform_command"
terraform -chdir="$infrastructure_directory" "$@"
printf "\n✅ Terraform %s completed successfully.\n" "$terraform_command"
