// @vitest-environment node

import { assert, expect, it, vi } from 'vitest';
import { createTestHarness } from 'wrangler';

import { geoLocationData } from '../../application/geo-location-data/geoLocationData.ts';
import { extractCoordinates } from '../../application/weather-data-cache/extractCoordinates.ts';
import { GeoLocationWeatherDataSchema } from '../../application/weather-data-cache/validation-schemas/weatherDataCacheValidationSchemas.ts';
import type { WeatherDataCacheJobEnvironment } from '../types/weatherDataCacheJobTypes.ts';

const weatherWorkerConfig = {
  name: 'weather-cache-test',
  main: 'src/back-end/workers/weatherDataCacheWorker.ts',
  compatibility_date: '2026-09-03',
  vars: { WEATHER_DATA_CACHE_OBJECT_KEY: 'test-weather-data.json' },
  r2_buckets: [
    { binding: 'WEATHER_DATA_BUCKET', bucket_name: 'test-weather-data' },
  ],
};

it('stores the daily forecast in R2 when the scheduled Worker runs', async ({
  onTestFinished,
}) => {
  const testServer = createTestHarness({
    workers: [{ config: weatherWorkerConfig }],
  });
  onTestFinished(() => testServer.close());
  await testServer.listen();

  const worker = testServer.getWorker<WeatherDataCacheJobEnvironment>();

  const { WEATHER_DATA_BUCKET: bucket, WEATHER_DATA_CACHE_OBJECT_KEY: key } =
    await worker.getEnv();

  const forecast = extractCoordinates(geoLocationData).map((_, index) => ({
    current: {
      time: '2026-06-20T07:00',
      interval: 900,
      temperature_2m: index / 10,
    },
  }));

  // Wrangler forwards the Worker's outbound HTTP requests through Node's fetch.
  const openMeteo = vi
    .spyOn(globalThis, 'fetch')
    .mockResolvedValue(Response.json(forecast));
  onTestFinished(() => openMeteo.mockRestore());

  const result = await worker.scheduled({ cron: '0 7 * * *' });
  expect(result.outcome).toBe('ok');
  expect(openMeteo).toHaveBeenCalledWith(
    expect.stringContaining('https://api.open-meteo.com/v1/forecast?'),
    expect.objectContaining({ method: 'GET' }),
  );

  const cachedObject = await bucket.get(key);
  assert(cachedObject);

  const weatherData = GeoLocationWeatherDataSchema.parse(
    await cachedObject.json(),
  );

  const points = Object.values(weatherData.nationalParks).flatMap(
    (park) => park.points,
  );
  expect(points.map((point) => point.weather.temperature.value)).toEqual(
    forecast.map((entry) => entry.current.temperature_2m),
  );

  const logs = testServer.getLogs();
  expect(logs).toContainEqual(
    expect.objectContaining({
      level: 'info',
      message: expect.stringContaining(
        'Weather data cache job completed successfully',
      ),
    }),
  );
  expect(logs).not.toContainEqual(expect.objectContaining({ level: 'error' }));
});
