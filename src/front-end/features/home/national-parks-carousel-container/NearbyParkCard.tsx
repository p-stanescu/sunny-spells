import type { ReactNode } from 'react';

import { getNationalParkImage } from '../../../assets/national-parks/getNationalParkImage.ts';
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
        <img
          src={getNationalParkImage(park.id)}
          alt={`${park.name} landscape`}
          loading="eager"
          draggable={false}
        />
        <p className={styles.distanceBadge}>
          {formatDistanceUnit(distanceMiles)}
        </p>
      </div>
      <div className={styles.summary}>
        <div className={styles.location}>
          <h3>{park.name}</h3>
          <p className={styles.pointName}>Near {point.name}</p>
        </div>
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
