#!/usr/bin/env bash

set -euo pipefail

source public.deployment.vars.env

export VITE_API_BASE_URL="https://${SUNNY_SPELLS_API_WORKER_NAME}.${WORKERS_DEV_SUBDOMAIN}.workers.dev${API_BASE_PATH}"

printf "📦 Building the frontend application...\n\n"
pnpm build:app

printf "\n✅ Frontend application built successfully.\n"
