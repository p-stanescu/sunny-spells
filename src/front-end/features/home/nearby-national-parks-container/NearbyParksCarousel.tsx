import type { NearbyNationalParkPoint } from './find-nearby-national-park-points/types/findNearbyNationalParkPointsTypes.ts';
import { NearbyParkCard } from './NearbyParkCard.tsx';
import * as styles from './nearbyParksCarousel.css.ts';
import { useCarousel } from './use-carousel/useCarousel.ts';

type NearbyParksCarouselProps = {
  locations: readonly NearbyNationalParkPoint[];
};

export function NearbyParksCarousel({ locations }: NearbyParksCarouselProps) {
  const { trackRef, activeSlideIndex, handleSlideClick, handleSlideScroll } =
    useCarousel();

  return (
    <section
      className={styles.carousel}
      aria-label="Nearby national park locations"
      aria-roledescription="carousel"
    >
      <div ref={trackRef} className={styles.track} onScroll={handleSlideScroll}>
        {locations.map((location, index) => (
          <div
            key={`${location.park.id}-${location.point.id}`}
            className={styles.slide}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${locations.length}`}
          >
            <NearbyParkCard {...location} />
          </div>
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
