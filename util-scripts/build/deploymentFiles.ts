import { readFileSync, writeFileSync } from 'node:fs';
import type { Plugin } from 'vite';

// Validate deployment settings inside build hooks so local development does not need them.
export const deploymentFiles: Plugin = {
  name: 'deployment-files',
  // Vite runs this plugin only during builds, not when serving the app locally.
  apply: 'build',
  async generateBundle() {
    const { apiOrigin, r2Origin } = await import('./deployment.config.ts');
    const headers = readFileSync(
      new URL('./_headers.template', import.meta.url),
      'utf8',
    )
      .replaceAll('{{API_ORIGIN}}', apiOrigin)
      .replaceAll('{{R2_ORIGIN}}', r2Origin);

    this.emitFile({ type: 'asset', fileName: '_headers', source: headers });
  },
  async writeBundle() {
    const { deployment } = await import('./deployment.config.ts');
    const wrangler = {
      name: deployment.PAGES_PROJECT_NAME,
      pages_build_output_dir: './dist',
      compatibility_date: deployment.PAGES_COMPATIBILITY_DATE,
    };
    writeFileSync(
      new URL('../../wrangler.json', import.meta.url),
      JSON.stringify(wrangler, null, 2) + '\n',
    );
  },
};
