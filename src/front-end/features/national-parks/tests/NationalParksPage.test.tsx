import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

vi.mock('../nationalParksPage.css.ts', () => ({
  page: 'page',
  pageContent: 'page-content',
  heading: 'heading',
}));

vi.mock(
  '../../../components/organisms/national-parks-gallery/nationalParksGallery.css.ts',
  () => ({
    gallery: 'gallery',
    parkGrid: 'park-grid',
    parkGridItem: 'park-grid-item',
    emptySearchState: 'empty-state',
  }),
);

vi.mock('../../../components/atoms/search-field/searchField.css.ts', () => ({
  field: 'field',
  input: 'input',
  label: 'label',
}));

vi.mock(
  '../../../components/molecules/national-park-card/nationalParkCard.css.ts',
  () => ({
    card: 'card',
    image: 'image',
    content: 'content',
    heading: 'heading',
    description: 'description',
  }),
);

import { NationalParksPage } from '../NationalParksPage.tsx';
import { nationalParkSummaries } from '../nationalParkSummaries.ts';

describe('NationalParksPage', () => {
  it('renders the page title, search bar and every authored park by default', () => {
    render(<NationalParksPage />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'National Parks' }),
    ).toBeTruthy();
    expect(
      screen.getByRole('searchbox', { name: 'Search parks' }),
    ).toBeTruthy();

    for (const park of nationalParkSummaries) {
      expect(
        screen.getByRole('heading', { level: 2, name: park.name }),
      ).toBeTruthy();
    }
  });
});
