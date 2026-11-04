import type { ReactNode } from 'react';
import type {
  Temperature,
  WeatherDataNationalPark,
  WeatherDataPoint,
} from '../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { formatTemperatureCelsius } from '../../../utilities/formatTemperatureCelsius.ts';

import { Heading } from '../../atoms/typorgraphy/heading/heading.tsx';
import * as styles from './carouselCardSummary.css.ts';
import * as locationStyles from './carouselLocation.css.ts';
import * as temperatureStyles from './carouselTemperature.css.ts';

type CarouselCardSummaryProps = {
  parkName: WeatherDataNationalPark['name'];
  pointName: WeatherDataPoint['name'];
  temperatureCelsius: Temperature['value'];
};

export function CarouselCardSummary({
  parkName,
  pointName,
  temperatureCelsius,
}: CarouselCardSummaryProps): ReactNode {
  const temperature = formatTemperatureCelsius(temperatureCelsius);

  const temperatureLabel = `Current temperature ${temperature}`;

  const carouselCardSummary = (
    <div className={styles.content}>
      <div className={styles.summary}>
        <div className={styles.location}>
          <Heading headingSize="h3" className={locationStyles.heading}>
            {parkName}
          </Heading>
          <p className={locationStyles.pointName}>Near {pointName}</p>
        </div>
        <p
          className={temperatureStyles.temperature}
          aria-label={temperatureLabel}
        >
          {temperature}
        </p>
      </div>
    </div>
  );

  return carouselCardSummary;
}
