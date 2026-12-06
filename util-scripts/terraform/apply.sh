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
plan_file="sunny-spells.tfplan"

# --------------// Terraform plan \\----------------

util-scripts/terraform/plan.sh

# --------------// Environment loading \\----------------

source util-scripts/load-deployment-env.sh

# --------------// Terraform apply \\----------------

confirm "⚠️  Apply the saved Terraform plan to the Sunny Spells infrastructure?"

printf "🚀 Applying the saved Terraform deployment plan...\n\n"
terraform -chdir="$infrastructure_directory" apply "$plan_file"
printf "\n✅ Terraform apply completed successfully.\n"
