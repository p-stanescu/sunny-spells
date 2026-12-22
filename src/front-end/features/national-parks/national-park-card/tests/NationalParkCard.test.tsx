import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { getNationalParkIdentity } from '../../../../utilities/getNationalParkIdentity.ts';
import { NationalParkCard } from '../NationalParkCard.tsx';

describe('NationalParkCard', () => {
  it('renders the park image, title and supplied description', () => {
    const park = {
      ...getNationalParkIdentity('lakeDistrict'),
      description:
        'The park has mountain lakes. High paths cross the surrounding fells.',
      imageSrc: 'lake-district.webp',
    };

    render(<NationalParkCard park={park} />);

    expect(
      screen.getByRole('heading', { level: 2, name: 'Lake District' }),
    ).toBeTruthy();
    expect(screen.getByText(park.description)).toBeTruthy();

    const image = screen.getByRole('img', {
      name: 'Lake District landscape',
    });

    expect(image.getAttribute('src')).toBe('lake-district.webp');
    expect(image.getAttribute('loading')).toBe('lazy');
  });
});
