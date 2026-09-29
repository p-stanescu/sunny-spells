import { renameSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { validateDeploymentSettings } from './deploy-frontend.mjs';

const repositoryDirectory = fileURLToPath(new URL('../', import.meta.url));
const deploymentSettingsPath = fileURLToPath(
  new URL('../frontend-deployment.json', import.meta.url),
);
const temporarySettingsPath = `${deploymentSettingsPath}.tmp`;

function readTerraformOutput() {
  const result = spawnSync(
    'terraform',
    [
      '-chdir=src/infrastructure-as-code',
      'output',
      '-json',
      'frontend_deployment',
    ],
    {
      cwd: repositoryDirectory,
      encoding: 'utf8',
    },
  );

  if (result.error || result.status !== 0) {
    throw new Error(
      'terraform output failed. Initialize the GitLab backend and check its credentials before retrying.',
    );
  }

  return result.stdout;
}

function writeDeploymentSettings(contents) {
  writeFileSync(temporarySettingsPath, contents, 'utf8');
  renameSync(temporarySettingsPath, deploymentSettingsPath);
}

export function generateFrontendDeployment(
  readOutput = readTerraformOutput,
  writeSettings = writeDeploymentSettings,
) {
  const output = readOutput();
  let settings;
  try {
    settings = JSON.parse(output);
  } catch (error) {
    throw new Error('Terraform returned invalid frontend deployment JSON.', {
      cause: error,
    });
  }

  validateDeploymentSettings(settings);
  writeSettings(`${JSON.stringify(settings, null, 2)}\n`);
  return settings;
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  try {
    generateFrontendDeployment();
    console.log('Updated frontend-deployment.json from Terraform state.');
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
