import type { ReactNode } from 'react';
import { findNearestParkPoints } from './find-nearest-park-points/findNearestParkPoints.ts';

import type { NationalParksCarouselProps } from './types/nationalParksCarouselTypes.ts';

import { CarouselCard } from '../../molecules/carousel-card/CarouselCard.tsx';
import { CarouselSlideSelectors } from '../../molecules/carousel-slide-selectors/CarouselSlideSelectors.tsx';
import * as styles from './nationalParksCarousel.css.ts';
import { useNationalParksCarousel } from './use-national-parks-carousel/useNationalParksCarousel.ts';

export function NationalParksCarousel({
  className,
  userCoordinate,
  weatherData,
}: NationalParksCarouselProps): ReactNode {
  const nearestParkPoints = findNearestParkPoints({
    userCoordinate,
    weatherData,
  });

  const slideCount = nearestParkPoints.length;

  const { viewportRef, activeSlideIndex, handleSlideSelection, handleScroll } =
    useNationalParksCarousel();

  return (
    <section
      className={`${styles.carouselContainer} ${className}`}
      aria-label="Nearby national park locations"
      aria-roledescription="carousel"
    >
      <div
        ref={viewportRef}
        className={styles.viewport}
        onScroll={handleScroll}
      >
        {nearestParkPoints.map(({ park, point, distanceMiles }, index) => (
          <CarouselCard
            key={`${park.id}-${point.id}`}
            slideIndex={index}
            slideCount={slideCount}
            parkId={park.id}
            parkName={park.name}
            pointName={point.name}
            temperatureCelsius={point.weather.temperature.value}
            distanceMiles={distanceMiles}
          />
        ))}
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
