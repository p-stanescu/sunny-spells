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

# -------------- Input validation ----------------

if [ "$#" -ne 1 ]; then
  printf "❌ Exactly one dependency must be provided.\n\n"
  printf "⚠️ Usage: pnpm run safe-install <dependency_package>\n\n"
  exit 1
fi

dependency_package="$1"

printf "📦 Preparing to validate and install: %s\n" "$dependency_package"

# --------------// Package verification \\----------------

if resolved_name="$(pnpm view "$dependency_package" name)" &&
   resolved_version="$(pnpm view "$dependency_package" version)" &&
   [ -n "$resolved_name" ] && [ -n "$resolved_version" ]; then
  printf "✅ Found '%s' (resolved version: %s)\n\n" "$resolved_name" "$resolved_version"
else
  printf "❌ Could not resolve '%s' in the npm registry.\n\n" "$dependency_package"
  exit 1
fi

# --------------// Display package metadata \\----------------

description="$(pnpm view "$dependency_package" description || echo "N/A")"
license="$(pnpm view "$dependency_package" license || echo "N/A")"
homepage="$(pnpm view "$dependency_package" homepage || echo "N/A")"
repository="$(pnpm view "$dependency_package" repository.url || pnpm view "$dependency_package" repository || echo "N/A")"
maintainers="$(pnpm view "$dependency_package" maintainers || echo "N/A")"

printf "Description: %s\n" "$description"
printf "License: %s\n" "$license"
printf "Homepage: %s\n" "$homepage"
printf "Repository: %s\n" "$repository"
printf "Maintainers: %s\n\n" "$maintainers"

# --------------// Security scanning (OSV API) \\----------------

printf "🔍 Checking OSV for %s@%s…\n\n" "$resolved_name" "$resolved_version"

osv_response="$(curl -fsS -X POST https://api.osv.dev/v1/query \
  -H 'Content-Type: application/json' \
  -d "{\"package\":{\"ecosystem\":\"npm\",\"name\":\"$resolved_name\"},\"version\":\"$resolved_version\"}")"

if [ "$osv_response" != "{}" ]; then
  printf "❌ Vulnerabilities reported by OSV for %s@%s:\n\n" "$resolved_name" "$resolved_version"
  printf "%s\n\n" "$osv_response"
  exit 1
fi
printf "✅ No known vulnerabilities found by OSV.\n\n"

# --------------// Audit check \\----------------

printf "🛡️  Running dependency audit...\n\n"

pnpm audit
printf "✅ Audit passed!\n\n"

# --------------// Package installation \\----------------

confirm "Proceed with installation of '$resolved_name@$resolved_version'?"

printf "Allow lifecycle scripts (preinstall/install/postinstall/prepare) to run? [y/N] "
read -r allow_scripts

if [ "$allow_scripts" = "n" ] || [ "$allow_scripts" = "N" ]; then
  scripts_flag="--ignore-scripts"
elif [ "$allow_scripts" = "y" ] || [ "$allow_scripts" = "Y" ]; then
  scripts_flag=""
else
  printf "❌ Invalid choice. Please answer y or n.\n"
  exit 1
fi

printf "Install as a devDependency? [y/N] "
read -r dev_dep

if [ "$dev_dep" = "y" ] || [ "$dev_dep" = "Y" ]; then
  dep_flag="--save-dev"
elif [ "$dev_dep" = "n" ] || [ "$dev_dep" = "N" ] || [ -z "$dev_dep" ]; then
  dep_flag=""
else
  printf "❌ Invalid choice. Please answer y or n.\n"
  exit 1
fi

printf "📦 Installing %s@%s…\n\n" "$resolved_name" "$resolved_version"
pnpm add $scripts_flag $dep_flag "${resolved_name}@${resolved_version}"
printf "✅ Installed %s@%s\n\n" "$resolved_name" "$resolved_version"
