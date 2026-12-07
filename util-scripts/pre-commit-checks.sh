if [ -f .env.development ]; then
  set -a
  . ./.env.development
  set +a
fi

if [ "$SKIP_HOOKS" = "true" ]; then
  printf "⏭️  Skipping pre-commit checks because SKIP_HOOKS=true\n"
  exit 0
fi

printf "📋 Starting pre-commit checks...\n\n"

printf "🔐 Secret scan..."
pnpm secrets:staged
if [ $? -ne 0 ]; then
  printf "\n❌ Potential secrets detected! Commit blocked.\n"
  exit 1
fi
printf "✅ No secrets found.\n\n"

printf "🛡️ Dependency audit..."
pnpm audit
if [ $? -ne 0 ]; then
  printf "\n❌ Vulnerabilities found in dependencies.\n"
  exit 1
fi
printf "✅ No vulnerabilities found.\n\n"

printf "🧹 Linting..."
pnpm lint
if [ $? -ne 0 ]; then
  printf "\n❌ Lint failed.\n"
  exit 1
fi
printf "✅ Lint passed!\n\n"

printf "📐 Type checking..."
pnpm typecheck
if [ $? -ne 0 ]; then
  printf "\n❌ Type check failed.\n"
  exit 1
fi
printf "✅ Type check passed!\n\n"

printf "🎨 Format check..."
pnpm format:check
if [ $? -ne 0 ]; then
  printf "\n❌ Format check failed.\n"
  exit 1
fi
printf "✅ Format check passed!\n\n"

printf "🔎 Running tests..."
pnpm test:coverage
if [ $? -ne 0 ]; then
  printf "\n❌ Tests failed.\n"
  exit 1
fi
printf "✅ All tests passed!\n\n"

printf "🖼️ Checking frontend visual regressions..."
pnpm test:e2e --workers=2
if [ $? -ne 0 ]; then
  printf "\n❌ Visual or responsive layout checks failed. Inspect the diffs before changing baselines.\n"
  exit 1
fi
printf "✅ Visual and responsive layout checks passed!\n\n"

printf "🎉 All checks and tests successfully completed — commit ready!"
exit 0
