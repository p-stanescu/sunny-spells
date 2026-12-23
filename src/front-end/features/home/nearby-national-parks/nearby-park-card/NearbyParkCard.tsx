import { getNationalParkImage } from '../../../../images/national-parks/getNationalParkImage.ts';
import { Image } from '../../../../components/atoms/image/Image.tsx';
import { Heading } from '../../../../components/atoms/typorgraphy/heading/heading.tsx';
import { cardTitle } from '../../../../global-styles/global.css.ts';
import { formatTemperatureCelsius } from '../../../../utilities/formatTemperatureCelsius.ts';
import * as styles from './nearbyParkCard.css.ts';
import type { NearbyParkCardProps } from './types/nearbyParkCardTypes.ts';

export function NearbyParkCard({
  park,
  point,
  distanceMiles,
  slideLabel,
}: NearbyParkCardProps) {
  const temperature = formatTemperatureCelsius(point.weather.temperature.value);

  const roundedDistance = Math.round(distanceMiles);

  const distanceLabel =
    roundedDistance === 1
      ? 'Less than 1 mile away'
      : `${roundedDistance} miles away`;

  return (
    <article
      className={styles.card}
      aria-roledescription="slide"
      aria-label={slideLabel}
    >
      <Image
        className={styles.image}
        src={getNationalParkImage(park.id)}
        alt={`${park.name} landscape`}
        loading="eager"
      />
      <div className={styles.summary}>
        <Heading headingSize="h2" className={cardTitle}>
          {park.name}
        </Heading>
        <p>Near {point.name}</p>
        <div className={styles.details}>
          <p className={styles.distance}>{distanceLabel}</p>
          <p aria-label={`Current temperature ${temperature}`}>{temperature}</p>
        </div>
      </div>
    </article>
  );
}
