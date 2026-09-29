import assert from 'node:assert/strict';
import { test } from 'node:test';
import { generateFrontendDeployment } from '../generate-frontend-deployment.mjs';

const settings = {
  account_id: '0'.repeat(32),
  pages_project_name: 'test-frontend',
  frontend_origin: 'https://test-frontend.pages.dev',
  api_worker_base_url:
    'https://test-api.test-account.workers.dev/sunny-spells',
};

test('writes formatted frontend deployment settings from Terraform output', () => {
  let written;
  const generated = generateFrontendDeployment(
    () => JSON.stringify(settings),
    (contents) => {
      written = contents;
    },
  );

  assert.deepEqual(generated, settings);
  assert.equal(written, `${JSON.stringify(settings, null, 2)}\n`);
});

test('rejects malformed Terraform output without writing settings', () => {
  let wroteSettings = false;

  assert.throws(
    () =>
      generateFrontendDeployment(
        () => 'not JSON',
        () => {
          wroteSettings = true;
        },
      ),
    /invalid frontend deployment JSON/,
  );
  assert.equal(wroteSettings, false);
});

test('rejects invalid deployment settings without writing them', () => {
  let wroteSettings = false;

  assert.throws(
    () =>
      generateFrontendDeployment(
        () => JSON.stringify({ ...settings, api_worker_base_url: '/' }),
        () => {
          wroteSettings = true;
        },
      ),
    /missing or invalid/,
  );
  assert.equal(wroteSettings, false);
});
