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

vi.mock('../../../../components/atoms/error-icon/errorIcon.css.ts', () => ({
  icon: 'icon',
}));

vi.mock(
  '../../../../components/atoms/location-services-disabled-icon/locationServicesDisabledIcon.css.ts',
  () => ({ icon: 'icon' }),
);

vi.mock(
  '../../../../components/molecules/error-status-card/errorStatusCard.css.ts',
  () => ({
    card: 'card',
    description: 'description',
    heading: 'heading',
    message: 'message',
  }),
);

vi.mock(
  '../../../../components/molecules/loading-status-card/loadingStatusCard.css.ts',
  () => ({
    card: 'card',
    description: 'description',
    heading: 'heading',
    message: 'message',
  }),
);

vi.mock(
  '../../../../components/atoms/loading-spinner/loadingSpinner.css.ts',
  () => ({
    spinner: 'spinner',
  }),
);

vi.mock(
  '../../../../components/molecules/carousel-card/carouselCard.css.ts',
  () => ({
    card: 'card',
  }),
);

vi.mock(
  '../../../../components/molecules/carousel-card-image/carouselCardImage.css.ts',
  () => ({
    imagePanel: 'imagePanel',
    image: 'image',
  }),
);

vi.mock(
  '../../../../components/molecules/carousel-card-image/carouselDistanceBadge.css.ts',
  () => ({
    distanceBadge: 'distanceBadge',
  }),
);

vi.mock(
  '../../../../components/molecules/carousel-card-summary/carouselCardSummary.css.ts',
  () => ({
    content: 'content',
    summary: 'summary',
    location: 'location',
  }),
);

vi.mock(
  '../../../../components/molecules/carousel-card-summary/carouselLocation.css.ts',
  () => ({
    heading: 'heading',
    pointName: 'pointName',
  }),
);

vi.mock(
  '../../../../components/molecules/carousel-card-summary/carouselTemperature.css.ts',
  () => ({
    temperature: 'temperature',
  }),
);

vi.mock(
  '../../../../components/atoms/carousel-pagination-button/carouselPaginationButton.css.ts',
  () => ({
    paginationDot: 'paginationDot',
  }),
);

vi.mock(
  '../../../../components/atoms/carousel-slide/carouselSlide.css.ts',
  () => ({
    slide: 'slide',
  }),
);

vi.mock(
  '../../../../components/molecules/carousel-pagination/carouselPagination.css.ts',
  () => ({
    pagination: 'pagination',
  }),
);

vi.mock(
  '../../../../components/organisms/national-parks-carousel/nationalParksCarousel.css.ts',
  () => ({
    carouselContainer: 'carousel',
    cardEdgeShadow: 'cardEdgeShadow',
    viewport: 'viewport',
  }),
);

const successfulWeatherQuery = {
  isSuccess: true,
  isError: false,
  isPending: false,
  data: weatherData,
  error: null,
} as ReturnType<typeof useWeatherDataCache>;

const readyLocation = {
  userLocationStatus: 'success',
  coordinate: { lat: 51.507351, lon: -0.127758 },
  error: null,
} as const;

describe('NationalParksCarouselContainer unit test cases', () => {
  beforeEach(() => {
    vi.mocked(useWeatherDataCache).mockReturnValue(successfulWeatherQuery);
    vi.mocked(useUserLocation).mockReturnValue(readyLocation);
  });

  describe('success test case', () => {
    it('should display nearby parks using the location and weather cache data', () => {
      render(<NationalParksCarouselContainer className="nearbyParks" />);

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
    it('should display the loading card while location is loading', () => {
      vi.mocked(useUserLocation).mockReturnValue({
        userLocationStatus: 'loading',
        coordinate: null,
        error: null,
      });

      render(<NationalParksCarouselContainer className="nearbyParks" />);

      expect(
        screen.getByRole('status', { name: 'Loading nearby parks' }),
      ).toBeDefined();
    });

    it('should display permission guidance when location access is denied', () => {
      vi.mocked(useUserLocation).mockReturnValue({
        userLocationStatus: 'error',
        coordinate: null,
        error: 'location-permission-not-granted',
      });

      render(<NationalParksCarouselContainer className="nearbyParks" />);

      expect(
        screen.getByRole('alert', { name: 'Location access is off' }),
      ).toBeDefined();
      expect(
        screen.getByText(
          'Allow location access for this site in your browser settings, then reload the page to see nearby national parks.',
        ),
      ).toBeDefined();
    });

    it('should display the location error card when the geolocation API cannot get coordinates', () => {
      vi.mocked(useUserLocation).mockReturnValue({
        userLocationStatus: 'error',
        coordinate: null,
        error: 'location-unavailable',
      });

      render(<NationalParksCarouselContainer className="nearbyParks" />);

      expect(
        screen.getByRole('alert', { name: 'Location is unavailable' }),
      ).toBeDefined();
      expect(
        screen.getByText('Your device could not provide its current location.'),
      ).toBeDefined();
    });

    it('should display the general error card for an unexpected location exception', () => {
      vi.mocked(useUserLocation).mockReturnValue({
        userLocationStatus: 'error',
        coordinate: null,
        error: new Error('Unexpected geolocation failure'),
      });

      render(<NationalParksCarouselContainer className="nearbyParks" />);

      expect(
        screen.getByRole('alert', { name: 'Nearby parks are unavailable' }),
      ).toBeDefined();
      expect(
        screen.getByText(
          "We couldn't load the information needed to show nearby parks.",
        ),
      ).toBeDefined();
    });

    it('should display the loading card while weather data is loading', () => {
      vi.mocked(useWeatherDataCache).mockReturnValue({
        isSuccess: false,
        isError: false,
        isPending: true,
        data: undefined,
        error: null,
      } as ReturnType<typeof useWeatherDataCache>);

      render(<NationalParksCarouselContainer className="nearbyParks" />);

      expect(
        screen.getByRole('status', { name: 'Loading nearby parks' }),
      ).toBeDefined();
    });

    it('should display the general error card when weather data fails', () => {
      vi.mocked(useWeatherDataCache).mockReturnValue({
        isSuccess: false,
        isError: true,
        isPending: false,
        error: new Error('Weather data is unavailable'),
        data: undefined,
      } as ReturnType<typeof useWeatherDataCache>);

      render(<NationalParksCarouselContainer className="nearbyParks" />);

      expect(
        screen.getByRole('alert', { name: 'Nearby parks are unavailable' }),
      ).toBeDefined();
    });
  });
});
