import { devices, expect, test } from '@playwright/test';
import { loadConfig, runButtonmash, type ResolvedConfig } from 'buttonmash';

let config: ResolvedConfig;

test.beforeEach(async ({ baseURL }) => {
  // The one-call buttonmash() API always writes a JSON report.
  config = await loadConfig({
    overrides: {
      target: `${baseURL}/home`,
      viewport: devices['Pixel 7'].viewport,
      seed: process.env.BUTTONMASH_SEED,
      budget: { maxActions: 30, maxDurationMs: 45_000, saturationLimit: 6 },
      guardrails: {
        blockMedia: false,
        destructive: { safeNames: ['^Reset map to default view$'] },
      },
      report: {
        outDir: test.info().outputDir,
        captureScreenshots: false,
        captureTrace: false,
      },
    },
  });
});

test('ButtonMash explores all three pages', async () => {
  const { result } = await runButtonmash(config);

  console.table(result.pages);

  for (const finding of result.findings) {
    console.log(finding.severity, finding.title);
  }

  expect(result.run.exitCode).toBe(0);

  const visitedPages = result.actions.map(({ url }) => new URL(url).pathname);
  expect(visitedPages).toContain('/home');
  expect(visitedPages).toContain('/map');
  expect(visitedPages).toContain('/national-parks');
});

test('ButtonMash clicks random controls across the app', async () => {
  config.budget.maxActions = 10;
  config.explore.epsilon = 1;
  config.explore.forms.enabled = false;
  config.explore.weights = {
    click: 1,
    dblclick: 0,
    type: 0,
    key: 0,
    hover: 0,
    scroll: 0,
    select: 0,
    check: 0,
    back: 0,
    forward: 0,
    resize: 0,
  };

  const { result } = await runButtonmash(config);

  console.table(result.actions, ['url', 'target', 'error']);

  expect(result.run.exitCode).toBe(0);
  expect(result.actions).toHaveLength(config.budget.maxActions);

  for (const action of result.actions) {
    expect(action.kind).toBe('click');
    expect(action.error).toBeUndefined();
  }
});
