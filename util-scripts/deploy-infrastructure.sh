#!/usr/bin/env bash

set -euo pipefail

repository_directory="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
terraform_script="${repository_directory}/util-scripts/terraform.sh"
plan_directory="$(mktemp -d "${TMPDIR:-/tmp}/sunny-spells-terraform.XXXXXX")"
plan_file="${plan_directory}/sunny-spells.tfplan"

cleanup() {
  rm -f "$plan_file"
  rmdir "$plan_directory"
}

trap cleanup EXIT

# --------------// Worker build \\----------------

printf "📦 Building Cloudflare Worker bundles...\n\n"
cd "$repository_directory"
pnpm build:workers

# --------------// Terraform plan \\----------------

printf "📋 Creating the Terraform deployment plan...\n\n"
"$terraform_script" plan -out="$plan_file"

# --------------// Terraform apply \\----------------

printf "🚀 Applying the saved Terraform deployment plan...\n\n"
"$terraform_script" apply "$plan_file"
