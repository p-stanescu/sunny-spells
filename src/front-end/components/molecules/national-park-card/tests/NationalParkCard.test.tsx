import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

vi.mock('../nationalParkCard.css.ts', () => ({
  card: 'card',
  image: 'image',
  content: 'content',
  heading: 'heading',
  description: 'description',
}));

import { NationalParkCard } from '../NationalParkCard.tsx';

describe('NationalParkCard', () => {
  it('renders only the park image, title and supplied description', () => {
    const description =
      'The park has mountain lakes. High paths cross the surrounding fells.';

    const { container } = render(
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
    expect(container.querySelector('article')?.children).toHaveLength(2);
  });
});
