#!/usr/bin/env bash

set -euo pipefail

# --------------// Worker build \\----------------

printf "📦 Building Cloudflare Worker bundles...\n\n"
pnpm build:cloudflare-workers

# --------------// Terraform plan and apply \\----------------

printf "🏗️  Creating backend infra and deploying backend Cloudflare workers...\n\n"
util-scripts/terraform/apply.sh
