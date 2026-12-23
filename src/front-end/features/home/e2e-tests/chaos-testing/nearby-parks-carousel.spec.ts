import { expect, test } from '@playwright/test';
import { loadConfig, runButtonmash } from 'buttonmash';

test('ButtonMash clicks the carousel dots at random', async () => {
  const config = await loadConfig({
    overrides: {
      target:
        'http://localhost:5173/src/front-end/features/home/e2e-tests/chaos-testing/carousel.html',
      viewport: { width: 412, height: 520 },
      budget: { maxActions: 30 },
      explore: {
        epsilon: 1,
        weights: {
          dblclick: 0,
          hover: 0,
          key: 0,
          scroll: 0,
          resize: 0,
          back: 0,
          forward: 0,
        },
      },
      guardrails: { blockMedia: false },
      report: {
        outDir: test.info().outputDir,
        captureScreenshots: false,
        captureTrace: false,
        captureVideo: false,
      },
    },
  });

  const { result } = await runButtonmash(config);
  expect(result.run.exitCode).toBe(0);
  expect(result.actions).toHaveLength(config.budget.maxActions);
  for (const action of result.actions) {
    expect(action.kind).toBe('click');
    expect(action.target).toMatch(/^Show slide [123]$/);
    expect(action.error).toBeUndefined();
  }
});
