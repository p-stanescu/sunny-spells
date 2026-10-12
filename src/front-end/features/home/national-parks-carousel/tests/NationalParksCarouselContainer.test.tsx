import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useWeatherDataCache } from '../../../../weather-data/weather-data-cache/useWeatherDataCache.ts';
import { weatherData } from '../../../../weather-data/weather-data-cache/tests/weatherDataCacheFixture.ts';
import { useUserLocation } from '../hooks/useUserLocation.ts';
import { NationalParksCarouselContainer } from '../NationalParksCarouselContainer.tsx';

vi.mock(
  '../../../../weather-data/weather-data-cache/useWeatherDataCache.ts',
  () => ({
    useWeatherDataCache: vi.fn(),
  }),
);

vi.mock('../hooks/useUserLocation.ts', () => ({
  useUserLocation: vi.fn(),
}));

vi.mock(
  '../../../../components/molecules/carousel-card/carouselCard.css.ts',
  () => ({
    card: 'card',
    imagePanel: 'imagePanel',
    image: 'image',
    distanceBadge: 'distanceBadge',
    content: 'content',
    summary: 'summary',
    location: 'location',
    heading: 'heading',
    pointName: 'pointName',
    temperature: 'temperature',
  }),
);

vi.mock(
  '../../../../components/organisms/national-parks-carousel/nationalParksCarousel.css.ts',
  () => ({
    carousel: 'carousel',
    cardEdgeShadow: 'cardEdgeShadow',
    viewport: 'viewport',
    slide: 'slide',
    pagination: 'pagination',
    paginationDot: 'paginationDot',
  }),
);

const successfulWeatherQuery = {
  isSuccess: true,
  data: weatherData,
} as ReturnType<typeof useWeatherDataCache>;

const readyLocation = {
  coordinate: { lat: 51.507351, lon: -0.127758 },
  isLoadingUserLocation: false,
  isUserLocationError: null,
} as const;

describe('NationalParksCarouselContainer unit test cases', () => {
  beforeEach(() => {
    vi.mocked(useWeatherDataCache).mockReturnValue(successfulWeatherQuery);
    vi.mocked(useUserLocation).mockReturnValue(readyLocation);
  });

  describe('success test case', () => {
    it('should display nearby parks using the location and weather cache data', () => {
      render(<NationalParksCarouselContainer />);

      const carousel = screen.getByRole('region', {
        name: 'Nearby national park locations',
      });

      expect(carousel.querySelectorAll('article')).toHaveLength(3);
      expect(
        carousel.querySelectorAll('[aria-label^="Current temperature"]'),
      ).toHaveLength(3);
    });
  });

  describe('failure test cases', () => {
    it('should render nothing while location is loading', () => {
      vi.mocked(useUserLocation).mockReturnValue({
        coordinate: null,
        isLoadingUserLocation: true,
        isUserLocationError: null,
      });

      const { container } = render(<NationalParksCarouselContainer />);

      expect(container.childElementCount).toBe(0);
    });

    it('should render nothing when location fails', () => {
      vi.mocked(useUserLocation).mockReturnValue({
        coordinate: null,
        isLoadingUserLocation: false,
        isUserLocationError: 'location-permission-not-granted',
      });

      const { container } = render(<NationalParksCarouselContainer />);

      expect(container.childElementCount).toBe(0);
    });

    it('should render nothing while weather data is loading', () => {
      vi.mocked(useWeatherDataCache).mockReturnValue({
        isSuccess: false,
        isPending: true,
        data: undefined,
      } as ReturnType<typeof useWeatherDataCache>);

      const { container } = render(<NationalParksCarouselContainer />);

      expect(container.childElementCount).toBe(0);
    });

    it('should render nothing when weather data fails', () => {
      vi.mocked(useWeatherDataCache).mockReturnValue({
        isSuccess: false,
        isError: true,
        error: new Error('Weather data is unavailable'),
        data: undefined,
      } as ReturnType<typeof useWeatherDataCache>);

      const { container } = render(<NationalParksCarouselContainer />);

      expect(container.childElementCount).toBe(0);
    });
  });
});
