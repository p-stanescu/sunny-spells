import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const deploymentSettings = JSON.parse(
  readFileSync(new URL('../frontend-deployment.json', import.meta.url), 'utf8'),
);

const repositoryDirectory = fileURLToPath(new URL('../', import.meta.url));

function run(command, args, options) {
  const result = spawnSync(command, args, {
    cwd: repositoryDirectory,
    encoding: 'utf8',
    ...options,
  });
  if (result.error || result.status !== 0) {
    throw new Error(
      `${command} failed. Resolve the error above before continuing.`,
    );
  }
  return result.stdout;
}

export function validateDeploymentSettings(settings) {
  if (
    !settings ||
    !/^[0-9a-f]{32}$/.test(settings.account_id ?? '') ||
    !/^[a-z0-9](?:[a-z0-9-]{0,56}[a-z0-9])?$/.test(
      settings.project_name ?? '',
    ) ||
    typeof settings.production_branch !== 'string' ||
    !settings.production_branch.trim() ||
    settings.production_branch !== settings.production_branch.trim() ||
    settings.production_branch.startsWith('-') ||
    !/^https:\/\/[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.pages\.dev$/.test(
      settings.frontend_origin ?? '',
    ) ||
    !/^https:\/\/[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.workers\.dev\/sunny-spells$/.test(
      settings.api_base_url ?? '',
    )
  ) {
    throw new Error(
      'frontend-deployment.json is missing or invalid. Check the public Pages deployment settings.',
    );
  }
  return settings;
}

export function deployFrontend(
  mode,
  environment = process.env,
  execute = run,
  configuration = deploymentSettings,
) {
  if (!['build', 'deploy'].includes(mode)) {
    throw new Error('Choose build or deploy.');
  }
  const token =
    environment.CLOUDFLARE_API_TOKEN || environment.TF_VAR_cloudflare_api_token;
  if (mode === 'deploy' && !token?.trim()) {
    throw new Error(
      'Set CLOUDFLARE_API_TOKEN (or TF_VAR_cloudflare_api_token) to your Cloudflare deployment token with Pages Edit.',
    );
  }

  const settings = validateDeploymentSettings(configuration);
  const buildEnvironment = {
    ...environment,
    VITE_API_BASE_URL: settings.api_base_url,
  };
  execute('pnpm', ['build:app'], { env: buildEnvironment, stdio: 'inherit' });

  if (mode === 'deploy') {
    execute(
      'pnpm',
      [
        'exec',
        'wrangler',
        'pages',
        'deploy',
        'dist',
        '--project-name',
        settings.project_name,
        '--branch',
        settings.production_branch,
      ],
      {
        env: {
          ...environment,
          CLOUDFLARE_API_TOKEN: token,
          CLOUDFLARE_ACCOUNT_ID: settings.account_id,
          WRANGLER_SEND_METRICS: 'false',
          CI: 'true',
        },
        stdio: 'inherit',
      },
    );
    console.log(`Frontend: ${settings.frontend_origin}`);
  }
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  try {
    deployFrontend(process.argv[2]);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
