import { describe, expect, it } from 'vitest';

import { weatherData } from '../../../../../weather-data/weather-data-cache/tests/weatherDataCacheFixture.ts';
import { extractParkPoints } from '../extractParkPoints.ts';

describe('extractParkPoints', () => {
  it('pairs every weather point with its park, retaining shared point IDs and skipping parks without points', () => {
    const southDowns = weatherData.nationalParks.southDowns;

    const broads = weatherData.nationalParks.broads;

    const sharedPointId = 'shared-point';

    const southDownsPoint = { ...southDowns.points[0], id: sharedPointId };

    const secondSouthDownsPoint = {
      ...southDowns.points[0],
      id: 'second-point',
    };

    const broadsPoint = { ...broads.points[0], id: sharedPointId };

    const testNationalParks = {
      ...weatherData.nationalParks,
      southDowns: {
        ...southDowns,
        points: [southDownsPoint, secondSouthDownsPoint],
      },
      newForest: { ...weatherData.nationalParks.newForest, points: [] },
      broads: { ...broads, points: [broadsPoint] },
    };

    const actualExtractedParkPoints = extractParkPoints(testNationalParks);

    const actualSouthDownsPoints = actualExtractedParkPoints.filter(
      ({ park }) => park.id === southDowns.id,
    );

    const expectedSouthDownsPoints = [
      { park: testNationalParks.southDowns, point: southDownsPoint },
      { park: testNationalParks.southDowns, point: secondSouthDownsPoint },
    ];

    const expectedBroadsPoint = {
      park: testNationalParks.broads,
      point: broadsPoint,
    };

    const actualHasNewForestPoints = actualExtractedParkPoints.some(
      ({ park }) => park.id === testNationalParks.newForest.id,
    );

    expect(actualSouthDownsPoints).toEqual(expectedSouthDownsPoints);
    expect(actualExtractedParkPoints).toContainEqual(expectedBroadsPoint);
    expect(actualHasNewForestPoints).toBe(false);
  });
});
