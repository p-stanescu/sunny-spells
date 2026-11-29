import type { ReactNode } from 'react';

import { getNationalParkImage } from '../../../assets/national-parks/getNationalParkImage.ts';
import { Image } from '../../../components/atoms/image/Image.tsx';
import { Heading } from '../../../components/atoms/typorgraphy/heading/heading.tsx';
import { formatTemperatureCelsius } from '../../../utilities/formatTemperatureCelsius.ts';
import * as styles from './nearbyParkCard.css.ts';
import type { NearbyParkCardProps } from './types/nearbyParkCardTypes.ts';

function formatDistanceUnit(value: number): string {
  const roundedDistance = Math.round(value);

  const distanceUnit = roundedDistance === 1 ? 'mile' : 'miles';

  return `${roundedDistance} ${distanceUnit} away`;
}

export function NearbyParkCard({
  park,
  point,
  distanceMiles,
}: NearbyParkCardProps): ReactNode {
  const temperature = formatTemperatureCelsius(point.weather.temperature.value);

  return (
    <article className={styles.card}>
      <div className={styles.imagePanel}>
        <Image
          className={styles.image}
          src={getNationalParkImage(park.id)}
          alt={`${park.name} landscape`}
          loading="eager"
        />
        <p className={styles.distanceBadge}>
          {formatDistanceUnit(distanceMiles)}
        </p>
      </div>
      <div className={styles.summary}>
        <Heading headingSize="h3" className={styles.parkName}>
          {park.name}
        </Heading>
        <p className={styles.pointName}>Near {point.name}</p>
        <p
          className={styles.temperature}
          aria-label={`Current temperature ${temperature}`}
        >
          {temperature}
        </p>
      </div>
    </article>
  );
}
