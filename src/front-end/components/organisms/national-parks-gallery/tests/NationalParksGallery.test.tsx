import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import type { NationalParkSummary } from '../../../../features/national-parks/nationalParkSummaries.ts';

vi.mock('../nationalParksGallery.css.ts', () => ({
  gallery: 'gallery',
  parkGrid: 'park-grid',
  parkGridItem: 'park-grid-item',
  emptySearchState: 'empty-state',
}));

vi.mock('../../../atoms/search-field/searchField.css.ts', () => ({
  field: 'field',
  input: 'input',
  label: 'label',
}));

vi.mock(
  '../../../molecules/national-park-card/nationalParkCard.css.ts',
  () => ({
    card: 'card',
    image: 'image',
    content: 'content',
    heading: 'heading',
    description: 'description',
  }),
);

import { NationalParksGallery } from '../NationalParksGallery.tsx';

const parks: ReadonlyArray<NationalParkSummary> = [
  {
    id: 'lake-district',
    name: 'Lake District',
    description:
      'Mountain lakes fill the valleys. High fells rise above the water.',
    imageSrc: 'lake.webp',
  },
  {
    id: 'new-forest',
    name: 'New Forest',
    description:
      'Ponies graze beneath ancient trees. Heathland paths lead to the coast.',
    imageSrc: 'forest.webp',
  },
];

describe('NationalParksGallery', () => {
  it('shows every park before searching and narrows results by partial name', () => {
    render(<NationalParksGallery parks={parks} />);

    expect(screen.getAllByRole('article')).toHaveLength(2);

    fireEvent.change(screen.getByRole('searchbox', { name: 'Search parks' }), {
      target: { value: 'fores' },
    });

    expect(screen.getAllByRole('article')).toHaveLength(1);
    expect(
      screen.getByRole('heading', { level: 2, name: 'New Forest' }),
    ).toBeTruthy();
    expect(screen.queryByText('Lake District')).toBeNull();
  });

  it('announces an empty result without rendering cards', () => {
    render(<NationalParksGallery parks={parks} />);

    fireEvent.change(screen.getByRole('searchbox', { name: 'Search parks' }), {
      target: { value: 'volcano' },
    });

    expect(screen.queryByRole('article')).toBeNull();
    expect(screen.getByRole('status').textContent).toBe(
      'No national parks match “volcano”. Try another search.',
    );
  });
});
