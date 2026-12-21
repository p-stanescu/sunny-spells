import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { weatherData } from '../../../../weather-data/weather-data-cache/tests/weatherDataCacheFixture.ts';
import { getNationalParkImage } from '../../../../images/national-parks/getNationalParkImage.ts';
import { NearbyParkCard } from '../NearbyParkCard.tsx';

describe('NearbyParkCard', () => {
  const { lakeDistrict, newForest } = weatherData.nationalParks;

  const imageSrc = getNationalParkImage(lakeDistrict.id);

  const imageAlt = `${lakeDistrict.name} landscape`;

  it('renders the park image, location and temperature from the supplied weather data', () => {
    render(
      <NearbyParkCard
        park={lakeDistrict}
        point={lakeDistrict.points[0]}
        distanceMiles={1}
        slideLabel="1 of 1"
      />,
    );

    const actualParkImage = screen.getByRole('img', { name: imageAlt });

    expect(actualParkImage).toHaveAttribute('src', imageSrc);
    expect(
      screen.getByRole('heading', { level: 2, name: lakeDistrict.name }),
    ).toBeVisible();
    expect(
      screen.getByText(`Near ${lakeDistrict.points[0].name}`),
    ).toBeVisible();
    expect(screen.getByLabelText('Current temperature 14°C')).toHaveTextContent(
      '14°C',
    );
  });

  const distanceFormattingTestCases = [
    { testParameter: 0, expectedResult: '0 miles away' },
    { testParameter: 0.49, expectedResult: '0 miles away' },
    { testParameter: 0.5, expectedResult: 'Less than 1 mile away' },
    { testParameter: 0.99, expectedResult: 'Less than 1 mile away' },
    { testParameter: 1, expectedResult: 'Less than 1 mile away' },
    { testParameter: 1.49, expectedResult: 'Less than 1 mile away' },
    { testParameter: 1.5, expectedResult: '2 miles away' },
    { testParameter: 12.49, expectedResult: '12 miles away' },
    { testParameter: 12.5, expectedResult: '13 miles away' },
  ];

  it.each(distanceFormattingTestCases)(
    'displays "$expectedResult" for a distance of $testParameter miles',
    ({ testParameter, expectedResult }) => {
      render(
        <NearbyParkCard
          park={lakeDistrict}
          point={lakeDistrict.points[0]}
          distanceMiles={testParameter}
          slideLabel="1 of 1"
        />,
      );

      const actualDistanceLabel = screen.getByText(expectedResult);

      expect(actualDistanceLabel).toBeInTheDocument();
    },
  );

  it('updates the park image, location and distance when the supplied park changes', () => {
    const { rerender } = render(
      <NearbyParkCard
        park={lakeDistrict}
        point={lakeDistrict.points[0]}
        distanceMiles={1}
        slideLabel="1 of 1"
      />,
    );

    const updatedImageSrc = getNationalParkImage(newForest.id);

    const updatedImageAlt = `${newForest.name} landscape`;

    const updatedDistanceMiles = 12.5;

    const expectedDistanceLabel = '13 miles away';

    rerender(
      <NearbyParkCard
        park={newForest}
        point={newForest.points[0]}
        distanceMiles={updatedDistanceMiles}
        slideLabel="1 of 1"
      />,
    );

    const actualParkImage = screen.getByRole('img', { name: updatedImageAlt });

    const actualDistanceLabel = screen.getByText(expectedDistanceLabel);

    expect(actualParkImage).toHaveAttribute('src', updatedImageSrc);
    expect(screen.getByRole('heading', { name: newForest.name })).toBeVisible();
    expect(screen.getByText(`Near ${newForest.points[0].name}`)).toBeVisible();
    expect(actualDistanceLabel).toBeInTheDocument();
    expect(
      screen.queryByRole('img', { name: imageAlt }),
    ).not.toBeInTheDocument();
    expect(screen.queryByText('Less than 1 mile away')).not.toBeInTheDocument();
  });
});
