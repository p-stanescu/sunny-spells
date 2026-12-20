import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

vi.mock('../nationalParkCard.css.ts', () => ({
  nationalParkCard: 'nationalParkCard',
  nationalParkImage: 'nationalParkImage',
  nationalParkContent: 'nationalParkContent',
  nationalParkHeading: 'nationalParkHeading',
}));

import { NationalParkCard } from '../NationalParkCard.tsx';

describe('NationalParkCard', () => {
  it('renders the park image, title and supplied description', () => {
    const description =
      'The park has mountain lakes. High paths cross the surrounding fells.';

    render(
      <NationalParkCard
        name="Lake District"
        description={description}
        imageSrc="lake-district.webp"
      />,
    );

    expect(
      screen.getByRole('heading', { level: 2, name: 'Lake District' }),
    ).toBeTruthy();
    expect(screen.getByText(description)).toBeTruthy();

    const image = screen.getByRole('img', {
      name: 'Lake District landscape',
    });

    expect(image.getAttribute('src')).toBe('lake-district.webp');
    expect(image.getAttribute('loading')).toBe('lazy');
  });
});
