import assert from 'node:assert/strict';
import { setTimeout as delay } from 'node:timers/promises';
import { createTestHarness } from 'wrangler';

const requestsPerSecond = 50;

const durationSeconds = 60;

const { API_BASE_PATH, FRONTEND_PORT, WEATHER_DATA_CACHE_OBJECT_KEY } =
  process.env;
assert(
  API_BASE_PATH && FRONTEND_PORT && WEATHER_DATA_CACHE_OBJECT_KEY,
  'Check .env.development',
);

// Run the real signing route locally, with dummy R2 credentials.
const apiWorkerConfig = {
  name: 'api',
  main: 'src/back-end/workers/apiWorker.ts',
  compatibility_date: '2026-09-03',
  compatibility_flags: ['nodejs_compat'],
  vars: {
    API_BASE_PATH,
    FRONTEND_ORIGIN: `http://localhost:${FRONTEND_PORT}`,
    WEATHER_DATA_CACHE_OBJECT_KEY,
    R2_ENDPOINT: 'https://r2.example.test',
    WEATHER_DATA_BUCKET_NAME: 'demo',
    R2_ACCESS_KEY_ID: 'local',
    R2_SECRET_ACCESS_KEY: 'local',
  },
};

const server = createTestHarness({ workers: [{ config: apiWorkerConfig }] });

try {
  await server.listen();
  const endpoint = `${API_BASE_PATH}/r2-signed-url?asset=weather-data-cache`;

  const totalRequests = requestsPerSecond * durationSeconds;

  const responseTimesMs: number[] = [];

  const requests = Array.from({ length: totalRequests }, async (_, index) => {
    await delay((index * 1000) / requestsPerSecond);
    const start = performance.now();

    const response = await server.fetch(endpoint, { redirect: 'error' });
    assert.equal(response.status, 200);
    await response.json();
    responseTimesMs.push(performance.now() - start);
  });

  const results = await Promise.allSettled(requests);
  console.log(
    `${totalRequests} requests, ${totalRequests - responseTimesMs.length} failed`,
  );
  const failure = results.find((result) => result.status === 'rejected');
  if (failure) throw failure.reason;

  responseTimesMs.sort((a, b) => a - b);
  for (const p of [50, 95, 99]) {
    console.log(
      `p${p} ${responseTimesMs[Math.ceil((totalRequests * p) / 100) - 1].toFixed(2)} ms`,
    );
  }
} finally {
  await server.close();
}
