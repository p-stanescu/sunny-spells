import type { ReactNode } from 'react';

import { Image } from '../../atoms/image/Image.tsx';

import * as styles from './carouselCardImage.css.ts';
import * as badgeStyles from './carouselDistanceBadge.css.ts';

type CarouselCardImageProps = {
  imageSrc: string;
  imageAlt: string;
  distanceMiles: number;
};

function formatDistance(value: number): string {
  const roundedDistance = Math.round(value);
  let distanceUnit = 'miles';

  if (roundedDistance === 1) {
    distanceUnit = 'mile';
  }

  const distance = `${roundedDistance} ${distanceUnit} away`;
  return distance;
}

export function CarouselCardImage({
  imageSrc,
  imageAlt,
  distanceMiles,
}: CarouselCardImageProps): ReactNode {
  const distance = formatDistance(distanceMiles);

  const carouselCardImage = (
    <div className={styles.imagePanel}>
      <Image
        className={styles.image}
        src={imageSrc}
        alt={imageAlt}
        loading="eager"
      />
      <p className={badgeStyles.distanceBadge}>{distance}</p>
    </div>
  );

  return carouselCardImage;
}
