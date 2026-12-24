import { describe, expect, it } from 'vitest';

import { weatherData } from '../../../../../weather-data/weather-data-cache/tests/weatherDataCacheFixture.ts';
import { extractParkPoints } from '../extractParkPoints.ts';

describe('extractParkPoints', () => {
  const emptyParks = structuredClone(weatherData.nationalParks);

  for (const park of Object.values(emptyParks)) {
    park.points = [];
  }

  it('returns a flat list of park and point pairs, keeping shared point IDs distinct', () => {
    const { broads, southDowns } = weatherData.nationalParks;

    const broadsPoint = { ...broads.points[0], id: 'shared-point' };

    const southDownsPoint = { ...southDowns.points[0], id: 'shared-point' };

    const secondSouthDownsPoint = southDowns.points[1];

    const parks = {
      ...emptyParks,
      broads: { ...broads, points: [broadsPoint] },
      southDowns: {
        ...southDowns,
        points: [southDownsPoint, secondSouthDownsPoint],
      },
    };

    expect(extractParkPoints(parks)).toEqual([
      { park: parks.broads, point: broadsPoint },
      { park: parks.southDowns, point: southDownsPoint },
      { park: parks.southDowns, point: secondSouthDownsPoint },
    ]);
  });

  it('returns an empty list when no park has weather points', () => {
    expect(extractParkPoints(emptyParks)).toEqual([]);
  });
});
