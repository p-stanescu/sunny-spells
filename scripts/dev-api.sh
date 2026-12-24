#!/bin/sh
set -eu

. ./.env.development

tsx src/back-end/api-server/localWeatherDataCache/seedLocalWeatherData.ts

exec wrangler dev --local --config wrangler.local.jsonc --env-file .env.development \
  --port "$BACKEND_PORT" \
  --var "FRONTEND_ORIGIN:http://localhost:$FRONTEND_PORT" \
  --var "R2_ENDPOINT:http://127.0.0.1:$BACKEND_PORT/cdn-cgi/local/r2/s3"
