import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { NationalParkList } from '../NationalParkList.tsx';
import { nationalParkSummaries } from '../../nationalParkSummaries.ts';

describe('NationalParkList', () => {
  it('prioritises only the first image in the results', () => {
    render(
      <NationalParkList
        parks={nationalParkSummaries.slice(1, 3)}
        shouldDisplayNationalParks
      />,
    );

    const [first, second] = screen.getAllByRole('img');
    expect(first).toHaveAttribute('loading', 'eager');
    expect(first).toHaveAttribute('fetchpriority', 'high');
    expect(second).toHaveAttribute('loading', 'lazy');
    expect(second).toHaveAttribute('fetchpriority', 'auto');
  });

  it('shows a search message instead of an empty list', () => {
    render(<NationalParkList parks={[]} shouldDisplayNationalParks={false} />);

    expect(screen.getByRole('status')).toHaveTextContent(
      'No national parks found. Try another search.',
    );
    expect(screen.queryByRole('list')).toBeNull();
  });
});
