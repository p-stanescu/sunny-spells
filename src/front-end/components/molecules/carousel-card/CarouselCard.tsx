import type { ReactNode } from 'react';
import type { NationalParkId } from '../../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';
import type {
  Temperature,
  WeatherDataNationalPark,
  WeatherDataPoint,
} from '../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';

import { getNationalParkImage } from '../../../assets/national-parks/getNationalParkImage.ts';

import { CarouselCardImage } from '../carousel-card-image/CarouselCardImage.tsx';
import { CarouselCardSummary } from '../carousel-card-summary/CarouselCardSummary.tsx';
import * as styles from './carouselCard.css.ts';
import * as slideStyles from './carouselCardSlide.css.ts';

type CarouselCardProps = {
  slideIndex: number;
  slideCount: number;
  parkId: NationalParkId;
  parkName: WeatherDataNationalPark['name'];
  pointName: WeatherDataPoint['name'];
  temperatureCelsius: Temperature['value'];
  distanceMiles: number;
};

export function CarouselCard({
  slideIndex,
  slideCount,
  parkId,
  parkName,
  pointName,
  temperatureCelsius,
  distanceMiles,
}: CarouselCardProps): ReactNode {
  const slideLabel = `${slideIndex + 1} of ${slideCount}`;

  const nationalParkImage = getNationalParkImage(parkId);

  const nationalParkImageAlt = `${parkName} landscape`;

  return (
    <div
      className={slideStyles.carouselCardSlide}
      role="group"
      aria-roledescription="slide"
      aria-label={slideLabel}
    >
      <article className={styles.carouselCard}>
        <CarouselCardImage
          imageSrc={nationalParkImage}
          imageAlt={nationalParkImageAlt}
          distanceMiles={distanceMiles}
        />
        <CarouselCardSummary
          parkName={parkName}
          pointName={pointName}
          temperatureCelsius={temperatureCelsius}
        />
      </article>
    </div>
  );
}
