import type { ReactNode } from 'react';

import { CarouselCardImage } from '../carousel-card-image/CarouselCardImage.tsx';
import { CarouselCardSummary } from '../carousel-card-summary/CarouselCardSummary.tsx';
import * as styles from './carouselCard.css.ts';

type CarouselCardProps = {
  parkName: string;
  pointName: string;
  imageSrc: string;
  imageAlt: string;
  temperatureCelsius: number;
  distanceMiles: number;
};

export function CarouselCard({
  parkName,
  pointName,
  imageSrc,
  imageAlt,
  temperatureCelsius,
  distanceMiles,
}: CarouselCardProps): ReactNode {
  const carouselCard = (
    <article className={styles.card}>
      <CarouselCardImage
        imageSrc={imageSrc}
        imageAlt={imageAlt}
        distanceMiles={distanceMiles}
      />
      <CarouselCardSummary
        parkName={parkName}
        pointName={pointName}
        temperatureCelsius={temperatureCelsius}
      />
    </article>
  );

  return carouselCard;
}
