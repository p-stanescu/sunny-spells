import type { ReactNode } from 'react';

import * as styles from './carouselCard.css.ts';

type CarouselCardProps = {
  parkName: string;
  pointName: string;
  imageSrc: string;
  imageAlt: string;
  temperatureCelsius: number;
  distanceMiles: number;
  className?: string;
};

function formatTemperature(value: number): string {
  return `${Math.round(value)}°C`;
}

function formatDistance(value: number): string {
  const roundedDistance = Math.round(value);

  return `${roundedDistance} ${roundedDistance === 1 ? 'mile' : 'miles'} away`;
}

export function CarouselCard({
  parkName,
  pointName,
  imageSrc,
  imageAlt,
  temperatureCelsius,
  distanceMiles,
  className,
}: CarouselCardProps): ReactNode {
  const cardClassName = [styles.card, className].filter(Boolean).join(' ');

  return (
    <article className={cardClassName}>
      <img className={styles.image} src={imageSrc} alt={imageAlt} />

      <div className={styles.imageOverlay} aria-hidden="true" />

      <div className={styles.content}>
        <h3 className={styles.heading}>{parkName}</h3>
        <p className={styles.pointName}>Near {pointName}</p>

        <dl className={styles.conditions}>
          <div className={styles.condition}>
            <dt className={styles.conditionLabel}>Current temperature</dt>
            <dd className={styles.temperature}>
              {formatTemperature(temperatureCelsius)}
            </dd>
          </div>

          <div className={styles.condition}>
            <dt className={styles.conditionLabel}>Distance</dt>
            <dd className={styles.distance}>{formatDistance(distanceMiles)}</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}
