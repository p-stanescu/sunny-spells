#!/usr/bin/env bash

set -euo pipefail

confirm() {
  printf "%s [y/N] " "$1"
  read -r reply
  if [ "$reply" = "y" ] || [ "$reply" = "Y" ]; then
    return 0
  else
    printf "⏭️  Cancelled.\n\n"
    exit 1
  fi
}

infrastructure_directory="src/infrastructure-as-code"
infrastructure_environment="${infrastructure_directory}/.env"
infrastructure_secrets="${infrastructure_directory}/.env.local"
plan_file="sunny-spells.tfplan"

# --------------// Terraform plan \\----------------

util-scripts/terraform/plan.sh

# --------------// Environment loading \\----------------

set -a

if [ -f "$infrastructure_environment" ]; then
  source "$infrastructure_environment"
fi

if [ -f "$infrastructure_secrets" ]; then
  source "$infrastructure_secrets"
fi

set +a

# --------------// Terraform apply \\----------------

confirm "⚠️  Apply the saved Terraform plan to the Sunny Spells infrastructure?"

printf "🚀 Applying the saved Terraform deployment plan...\n\n"
terraform -chdir="$infrastructure_directory" apply "$plan_file"
printf "\n✅ Terraform apply completed successfully.\n"
