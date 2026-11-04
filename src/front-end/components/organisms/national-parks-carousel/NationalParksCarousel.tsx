import type { ReactNode } from 'react';

import type { NationalParksCarouselProps } from './types/nationalParksCarouselTypes.ts';

import { getNationalParkImage } from '../../../assets/national-parks/getNationalParkImage.ts';
import { CarouselSlide } from '../../atoms/carousel-slide/CarouselSlide.tsx';
import { CarouselCard } from '../../molecules/carousel-card/CarouselCard.tsx';
import { CarouselSlideSelectors } from '../../molecules/carousel-slide-selectors/CarouselSlideSelectors.tsx';
import * as styles from './nationalParksCarousel.css.ts';
import { useNationalParksCarousel } from './useNationalParksCarousel.ts';

export function NationalParksCarousel({
  className,
  nearestParkPoints,
  ariaLabel,
}: NationalParksCarouselProps): ReactNode {
  const slideCount = nearestParkPoints.length;

  const { viewportRef, activeSlideIndex, handleSlideSelection, handleScroll } =
    useNationalParksCarousel();

  if (slideCount === 0) {
    return null;
  }

  return (
    <section
      className={`${styles.carouselContainer} ${className}`}
      aria-label={ariaLabel}
      aria-roledescription="carousel"
    >
      <div
        ref={viewportRef}
        className={styles.viewport}
        onScroll={handleScroll}
      >
        {nearestParkPoints.map(({ park, point, distanceMiles }, index) => {
          const nationalParkImage = getNationalParkImage(park.id);

          const nationalParkImageAlt = `${park.name} landscape`;

          return (
            <CarouselSlide
              key={index}
              slideIndex={index}
              slideCount={slideCount}
            >
              <CarouselCard
                key={`${park.id}-${point.id}`}
                parkName={park.name}
                pointName={point.name}
                imageSrc={nationalParkImage}
                imageAlt={nationalParkImageAlt}
                temperatureCelsius={point.weather.temperature.value}
                distanceMiles={distanceMiles}
              />
            </CarouselSlide>
          );
        })}
      </div>

      <div className={styles.cardEdgeShadow} aria-hidden="true" />

      <CarouselSlideSelectors
        slideCount={slideCount}
        activeSlideIndex={activeSlideIndex}
        onSelectSlide={handleSlideSelection}
      />
    </section>
  );
}
