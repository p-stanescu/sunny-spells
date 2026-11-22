import { describe, expect, it } from 'vitest';

import { weatherData } from '../../../../../weather-data/weather-data-cache/tests/weatherDataCacheFixture.ts';
import { extractParkPoints } from '../extractParkPoints.ts';

describe('extractParkPoints', () => {
  it('returns each weather point with its park key', () => {
    const southDowns = weatherData.nationalParks.southDowns;

    const broads = weatherData.nationalParks.broads;

    const sharedPointId = 'shared-point';

    const southDownsPoint = { ...southDowns.points[0], id: sharedPointId };

    const secondSouthDownsPoint = {
      ...southDowns.points[0],
      id: 'second-point',
    };

    const broadsPoint = { ...broads.points[0], id: sharedPointId };

    const extractedParkPoints = extractParkPoints({
      ...weatherData.nationalParks,
      southDowns: {
        ...southDowns,
        points: [southDownsPoint, secondSouthDownsPoint],
      },
      newForest: { ...weatherData.nationalParks.newForest, points: [] },
      broads: { ...broads, points: [broadsPoint] },
    });

    expect(
      extractedParkPoints.filter(({ parkKey }) => parkKey === 'southDowns'),
    ).toEqual([
      { parkKey: 'southDowns', weatherDataPoint: southDownsPoint },
      { parkKey: 'southDowns', weatherDataPoint: secondSouthDownsPoint },
    ]);

    expect(extractedParkPoints).toContainEqual({
      parkKey: 'broads',
      weatherDataPoint: broadsPoint,
    });

    expect(
      extractedParkPoints.some(({ parkKey }) => parkKey === 'newForest'),
    ).toBe(false);
  });
});
