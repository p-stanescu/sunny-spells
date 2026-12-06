/// <reference types="node" />

import { readFileSync } from 'node:fs';
import { URL } from 'node:url';
import { parseEnv } from 'node:util';
import { z } from 'zod';

const deploymentName = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);

// Select only these public settings from the local file; Zod strips credential fields.
export const deployment = z
  .object({
    API_BASE_PATH: z.string().regex(/^\/[a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_-]+)*$/),
    CLOUDFLARE_ACCOUNT_ID: z.string().regex(/^[a-f0-9]{32}$/),
    PAGES_PROJECT_NAME: deploymentName,
    PAGES_COMPATIBILITY_DATE: z.iso.date(),
    WORKERS_DEV_SUBDOMAIN: deploymentName,
    SUNNY_SPELLS_API_WORKER_NAME: deploymentName,
    SUNNY_SPELLS_WEATHER_CACHE_WORKER_NAME: deploymentName,
  })
  .parse(
    parseEnv(readFileSync(new URL('./.env.local', import.meta.url), 'utf8')),
  );

export const apiOrigin = `https://${deployment.SUNNY_SPELLS_API_WORKER_NAME}.${deployment.WORKERS_DEV_SUBDOMAIN}.workers.dev`;
export const apiBaseUrl = `${apiOrigin}${deployment.API_BASE_PATH}`;
export const r2Origin = `https://${deployment.CLOUDFLARE_ACCOUNT_ID}.r2.cloudflarestorage.com`;
