import '@testing-library/jest-dom/vitest';
import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Carousel } from '../Carousel.tsx';

describe('Carousel', () => {
  it('labels supplied content as slides and skips empty children', () => {
    render(
      <Carousel className="" label="Trip ideas">
        <h2>Walking routes</h2>
        {null}
        {false}
        {[
          <p key="camping">Camping spots</p>,
          <button key="save">Save trip</button>,
        ]}
      </Carousel>,
    );

    const actualCarousel = screen.getByRole('region', { name: 'Trip ideas' });

    const actualSlides = within(actualCarousel).getAllByRole('group');

    expect(actualCarousel).toHaveAttribute('aria-roledescription', 'carousel');
    expect(actualSlides).toHaveLength(3);
    expect(actualSlides[0]).toHaveAccessibleName('1 of 3');
    expect(within(actualSlides[0]).getByRole('heading')).toHaveTextContent(
      'Walking routes',
    );
    expect(actualSlides[1]).toHaveAccessibleName('2 of 3');
    expect(actualSlides[1]).toHaveTextContent('Camping spots');
    expect(actualSlides[2]).toHaveAccessibleName('3 of 3');
    expect(
      within(actualSlides[2]).getByRole('button', { name: 'Save trip' }),
    ).toBeVisible();
    expect(
      within(actualCarousel).getAllByRole('button', { name: /^Show slide/ }),
    ).toHaveLength(3);
  });
});
