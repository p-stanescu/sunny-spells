import { afterEach, describe, expect, it, vi } from 'vitest';

import { isWeatherCacheRunTime } from '../isWeatherCacheRunTime.ts';

describe('UK weather cache schedule', () => {
  afterEach(() => vi.useRealTimers());

  it.each([
    ['2026-01-15T06:00:00Z', false],
    ['2026-01-15T07:00:00Z', true],
    ['2026-07-15T06:00:00Z', true],
    ['2026-07-15T07:00:00Z', false],
    ['2026-03-28T07:00:00Z', true],
    ['2026-03-29T06:00:00Z', true],
    ['2026-03-29T07:00:00Z', false],
    ['2026-10-24T06:00:00Z', true],
    ['2026-10-25T06:00:00Z', false],
    ['2026-10-25T07:00:00Z', true],
    ['2026-07-15T06:01:00Z', false],
  ])('checks the scheduled instant %s', (instant, expected) => {
    expect(isWeatherCacheRunTime(Date.parse(instant), '7')).toBe(expected);
  });

  it('uses event time even if delivery is delayed', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-07-15T08:00:00Z'));

    expect(isWeatherCacheRunTime(Date.parse('2026-07-15T06:00:00Z'), '7')).toBe(
      true,
    );
  });

  it('supports a configured hour', () => {
    expect(isWeatherCacheRunTime(Date.parse('2026-07-15T08:00:00Z'), '9')).toBe(
      true,
    );
  });

  it.each(['', '1', '24', '7.5', 'invalid'])(
    'rejects invalid configuration %s',
    (hour) => {
      expect(() => isWeatherCacheRunTime(Date.now(), hour)).toThrow(
        'WEATHER_CACHE_LOCAL_HOUR',
      );
    },
  );

  it('rejects a missing event time', () => {
    expect(() => isWeatherCacheRunTime(NaN, '7')).toThrow('scheduledTime');
  });
});
