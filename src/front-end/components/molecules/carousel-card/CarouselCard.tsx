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
      <div className={styles.imagePanel}>
        <img className={styles.image} src={imageSrc} alt={imageAlt} />
        <p className={styles.distanceBadge}>{formatDistance(distanceMiles)}</p>
      </div>

      <div className={styles.content}>
        <div className={styles.summary}>
          <div className={styles.location}>
            <h3 className={styles.heading}>{parkName}</h3>
            <p className={styles.pointName}>Near {pointName}</p>
          </div>

          <p
            className={styles.temperature}
            aria-label={`Current temperature ${formatTemperature(temperatureCelsius)}`}
          >
            {formatTemperature(temperatureCelsius)}
          </p>
        </div>
      </div>
    </article>
  );
}
