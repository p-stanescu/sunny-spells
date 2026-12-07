/// <reference types="node" />

import { z } from 'zod';

const deploymentName = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);

// Validate the public settings supplied by build.sh; Zod strips credential fields.
export const deployment = z
  .object({
    VITE_API_BASE_URL: z.url({ protocol: /^https$/ }),
    CLOUDFLARE_ACCOUNT_ID: z.string().regex(/^[a-f0-9]{32}$/),
    PAGES_PROJECT_NAME: deploymentName,
    PAGES_COMPATIBILITY_DATE: z.iso.date(),
    SUNNY_SPELLS_API_WORKER_NAME: deploymentName,
    SUNNY_SPELLS_WEATHER_CACHE_WORKER_NAME: deploymentName,
  })
  .parse(process.env);

const apiUrl = new URL(deployment.VITE_API_BASE_URL);

export const apiOrigin = apiUrl.origin;
export const apiBasePath = apiUrl.pathname;
export const r2Origin = `https://${deployment.CLOUDFLARE_ACCOUNT_ID}.r2.cloudflarestorage.com`;
