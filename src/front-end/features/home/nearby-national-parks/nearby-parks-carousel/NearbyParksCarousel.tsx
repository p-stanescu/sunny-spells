import { NearbyParkCard } from '../nearby-park-card/NearbyParkCard.tsx';
import * as styles from './nearbyParksCarousel.css.ts';
import type { NearbyParksCarouselProps } from './types/nearbyParksCarouselTypes.ts';
import { useCarousel } from './useCarousel.ts';

export function NearbyParksCarousel({ locations }: NearbyParksCarouselProps) {
  const {
    carouselTrackRef,
    activeSlideIndex,
    handleSlideClick,
    handleSlideScroll,
  } = useCarousel();

  return (
    <section
      className={styles.carouselContainer}
      aria-label="Nearby national park locations"
      aria-roledescription="carousel"
    >
      <div
        ref={carouselTrackRef}
        className={styles.track}
        onScroll={handleSlideScroll}
      >
        {locations.map((location, index) => (
          <NearbyParkCard
            key={`${location.park.id}-${location.point.id}`}
            {...location}
            slideLabel={`${index + 1} of ${locations.length}`}
          />
        ))}
      </div>

      <div
        className={styles.controls}
        role="group"
        aria-label="Choose carousel slide"
      >
        {locations.map((_, index) => (
          <button
            key={index}
            type="button"
            className={
              index === activeSlideIndex ? styles.activeDot : styles.dot
            }
            aria-label={`Show slide ${index + 1}`}
            aria-current={index === activeSlideIndex}
            onClick={() => handleSlideClick(index)}
          />
        ))}
      </div>
    </section>
  );
}
