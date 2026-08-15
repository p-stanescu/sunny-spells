import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import type { NationalParkSummary } from '../../nationalParkSummaries.ts';
import { useNationalParkSearch } from '../useNationalParkSearch.ts';

const parks: ReadonlyArray<NationalParkSummary> = [
  {
    id: 'lake-district',
    name: 'Lake District',
    description:
      'Mountain lakes and high fells. Woodland paths circle the water.',
    imageSrc: 'lake.webp',
  },
  {
    id: 'new-forest',
    name: 'New Forest',
    description:
      'Ancient trees shelter roaming ponies. Open heathland reaches the coast.',
    imageSrc: 'forest.webp',
  },
];

describe('useNationalParkSearch', () => {
  it('shows every park by default and filters by name', () => {
    const { result } = renderHook(() => useNationalParkSearch(parks));

    expect(result.current.query).toBe('');
    expect(result.current.filteredParks).toEqual(parks);

    act(() => {
      result.current.setQuery('forest');
    });

    expect(result.current.query).toBe('forest');
    expect(result.current.filteredParks).toEqual([parks[1]]);
  });

  it('does not filter by description', () => {
    const { result } = renderHook(() => useNationalParkSearch(parks));

    act(() => {
      result.current.setQuery('ponies');
    });

    expect(result.current.filteredParks).toEqual([]);
  });
});
