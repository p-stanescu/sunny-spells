import '@testing-library/jest-dom/vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { weatherData } from '../../../../weather-data/weather-data-cache/tests/weatherDataCacheFixture.ts';
import { NearbyParksCarousel } from '../NearbyParksCarousel.tsx';
import * as styles from '../nearbyParksCarousel.css.ts';

const { lakeDistrict } = weatherData.nationalParks;
const locations = lakeDistrict.points.map((point, index) => ({
  park: lakeDistrict,
  point,
  distanceMiles: index + 1,
}));

function renderCarousel(count = 3) {
  render(<NearbyParksCarousel locations={locations.slice(0, count)} />);
  const carousel = screen.getByRole('region', {
    name: 'Nearby national park locations',
  });
  const track = carousel.getElementsByClassName(styles.track)[0];
  const slides = within(carousel).queryAllByRole('group', {
    name: /^\d+ of \d+$/,
  });

  // JSDOM has no layout. Model 500px slides separated by a 32px gap.
  slides.forEach((slide, index) => {
    Object.defineProperty(slide, 'offsetLeft', { value: 32 + index * 532 });
  });

  return { carousel, slides, track };
}

describe('NearbyParksCarousel', () => {
  it('labels each location as a separate slide even when parks repeat', () => {
    const { carousel, slides } = renderCarousel();
    expect(carousel).toHaveAttribute('aria-roledescription', 'carousel');
    expect(slides).toHaveLength(3);
    slides.forEach((slide, index) => {
      expect(slide).toHaveAccessibleName(`${index + 1} of 3`);
      expect(slide).toHaveAttribute('aria-roledescription', 'slide');
      expect(slide).toHaveTextContent(`Near ${locations[index].point.name}`);
    });
    expect(screen.getByRole('button', { current: true })).toHaveAccessibleName(
      'Show slide 1',
    );
  });

  it('scrolls to the chosen location and waits for scrolling to update the dot', async () => {
    const user = userEvent.setup();
    const { slides, track } = renderCarousel();
    slides[2].scrollIntoView = vi.fn();
    const third = screen.getByRole('button', { name: 'Show slide 3' });

    await user.click(third);
    expect(slides[2].scrollIntoView).toHaveBeenCalledWith({
      block: 'nearest',
      inline: 'start',
    });
    expect(screen.getByRole('button', { current: true })).toHaveAccessibleName(
      'Show slide 1',
    );

    fireEvent.scroll(track, { target: { scrollLeft: 1064 } });
    expect(screen.getByRole('button', { current: true })).toBe(third);
  });

  it('follows the nearest slide when swiping forwards and back', () => {
    const { track } = renderCarousel();
    fireEvent.scroll(track, { target: { scrollLeft: 750 } });
    expect(screen.getByRole('button', { current: true })).toHaveAccessibleName(
      'Show slide 2',
    );
    fireEvent.scroll(track, { target: { scrollLeft: 0 } });
    expect(screen.getByRole('button', { current: true })).toHaveAccessibleName(
      'Show slide 1',
    );
  });

  it.each([1, 2, 5])('tracks the last of %i locations', (count) => {
    const { track } = renderCarousel(count);
    fireEvent.scroll(track, { target: { scrollLeft: (count - 1) * 532 } });
    expect(screen.getAllByRole('button')).toHaveLength(count);
    expect(screen.getByRole('button', { current: true })).toHaveAccessibleName(
      `Show slide ${count}`,
    );
  });

  it('offers no slide buttons when there are no locations', () => {
    const { track } = renderCarousel(0);
    fireEvent.scroll(track, { target: { scrollLeft: 750 } });
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});
