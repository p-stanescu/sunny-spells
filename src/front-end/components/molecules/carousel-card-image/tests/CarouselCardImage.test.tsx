import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { nationalParks } from '../../../../../back-end/application/geo-location-data/national-parks/nationalParks.ts';
import { getNationalParkImage } from '../../../../assets/national-parks/getNationalParkImage.ts';
import { CarouselCardImage } from '../CarouselCardImage.tsx';

describe('CarouselCardImage', () => {
  const { lakeDistrict, newForest } = nationalParks;

  const imageSrc = getNationalParkImage(lakeDistrict.id);

  const imageAlt = `${lakeDistrict.name} landscape`;

  it('renders the supplied park image with its accessible description', () => {
    render(
      <CarouselCardImage
        imageSrc={imageSrc}
        imageAlt={imageAlt}
        distanceMiles={1}
      />,
    );

    const actualParkImage = screen.getByRole('img', { name: imageAlt });

    expect(actualParkImage).toHaveAttribute('src', imageSrc);
  });

  const distanceFormattingTestCases = [
    { testParameter: 0, expectedResult: '0 miles away' },
    { testParameter: 0.49, expectedResult: '0 miles away' },
    { testParameter: 0.5, expectedResult: '1 mile away' },
    { testParameter: 1, expectedResult: '1 mile away' },
    { testParameter: 1.49, expectedResult: '1 mile away' },
    { testParameter: 1.5, expectedResult: '2 miles away' },
    { testParameter: 12.49, expectedResult: '12 miles away' },
    { testParameter: 12.5, expectedResult: '13 miles away' },
  ];

  it.each(distanceFormattingTestCases)(
    'displays "$expectedResult" for a distance of $testParameter miles',
    ({ testParameter, expectedResult }) => {
      render(
        <CarouselCardImage
          imageSrc={imageSrc}
          imageAlt={imageAlt}
          distanceMiles={testParameter}
        />,
      );

      const actualDistanceLabel = screen.getByText(expectedResult);

      expect(actualDistanceLabel).toBeInTheDocument();
    },
  );

  it('updates the image and distance when the park data changes', () => {
    const { rerender } = render(
      <CarouselCardImage
        imageSrc={imageSrc}
        imageAlt={imageAlt}
        distanceMiles={1}
      />,
    );

    const updatedImageSrc = getNationalParkImage(newForest.id);

    const updatedImageAlt = `${newForest.name} landscape`;

    const updatedDistanceMiles = 12.5;

    const expectedDistanceLabel = '13 miles away';

    rerender(
      <CarouselCardImage
        imageSrc={updatedImageSrc}
        imageAlt={updatedImageAlt}
        distanceMiles={updatedDistanceMiles}
      />,
    );

    const actualParkImage = screen.getByRole('img', { name: updatedImageAlt });

    const actualDistanceLabel = screen.getByText(expectedDistanceLabel);

    expect(actualParkImage).toHaveAttribute('src', updatedImageSrc);
    expect(actualDistanceLabel).toBeInTheDocument();
    expect(
      screen.queryByRole('img', { name: imageAlt }),
    ).not.toBeInTheDocument();
    expect(screen.queryByText('1 mile away')).not.toBeInTheDocument();
  });
});
