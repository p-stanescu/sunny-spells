import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  deployFrontend,
  validateDeploymentSettings,
} from '../deploy-frontend.mjs';

const settings = {
  account_id: '0'.repeat(32),
  project_name: 'test-frontend',
  production_branch: 'release',
  frontend_origin: 'https://test-frontend-assigned.pages.dev',
  api_base_url: 'https://test-api.test-account.workers.dev/sunny-spells',
};

test('builds and uploads without Terraform or GitLab, overriding stale environment settings', () => {
  const calls = [];
  const execute = (...args) => {
    calls.push(args);
    return JSON.stringify(settings);
  };
  deployFrontend(
    'deploy',
    {
      TF_VAR_cloudflare_api_token: 'test-placeholder',
      VITE_API_BASE_URL: '/sunny-spells',
      CLOUDFLARE_ACCOUNT_ID: 'stale-account',
    },
    execute,
    settings,
  );
  assert.equal(calls.length, 2);
  assert.ok(calls.every(([command]) => command === 'pnpm'));
  assert.equal(calls[0][2].env.VITE_API_BASE_URL, settings.api_base_url);
  assert.deepEqual(calls[1][1], [
    'exec',
    'wrangler',
    'pages',
    'deploy',
    'dist',
    '--project-name',
    'test-frontend',
    '--branch',
    'release',
  ]);
  assert.equal(calls[1][2].env.CLOUDFLARE_API_TOKEN, 'test-placeholder');
  assert.equal(calls[1][2].env.CLOUDFLARE_ACCOUNT_ID, settings.account_id);
});

test('build mode never uploads and does not require a deployment token', () => {
  const calls = [];
  deployFrontend('build', {}, (...args) => {
    calls.push(args);
    return JSON.stringify(settings);
  });
  assert.equal(calls.length, 1);
  assert.deepEqual(calls[0][1], ['build:app']);
});

test('missing token stops before building or uploading', () => {
  assert.throws(
    () => deployFrontend('deploy', {}, () => assert.fail('must not execute')),
    /TF_VAR_cloudflare_api_token/,
  );
});

test('failed build prevents upload', () => {
  let calls = 0;
  assert.throws(
    () =>
      deployFrontend(
        'deploy',
        { TF_VAR_cloudflare_api_token: 'test-placeholder' },
        () => {
          calls += 1;
          throw new Error('Build failed');
        },
      ),
    /Build failed/,
  );
  assert.equal(calls, 1);
});

test('standard Cloudflare token is accepted without Terraform credentials', () => {
  const calls = [];
  deployFrontend(
    'deploy',
    { CLOUDFLARE_API_TOKEN: 'test-placeholder' },
    (...args) => calls.push(args),
  );
  assert.equal(calls[1][2].env.CLOUDFLARE_API_TOKEN, 'test-placeholder');
});

test('rejects missing settings, local API addresses and credential-bearing URLs', () => {
  for (const invalid of [
    null,
    {},
    { ...settings, api_base_url: '/sunny-spells' },
    {
      ...settings,
      api_base_url: 'https://secret@example.workers.dev/sunny-spells',
    },
    { ...settings, frontend_origin: 'https://example.com' },
    { ...settings, production_branch: '' },
  ]) {
    assert.throws(
      () => validateDeploymentSettings(invalid),
      /missing or invalid/,
    );
  }
});
