import { useState } from 'react';

import { nationalParkSummaries } from './nationalParkSummaries.ts';
import type { NationalParksGallerySearch } from './types/nationalParksGallerySearchTypes.ts';

export function useNationalParksGallerySearch(): NationalParksGallerySearch {
  const [nationalParkSearchQuery, setNationalParkSearchQuery] = useState('');

  const normalisedQuery = nationalParkSearchQuery.trim().toLowerCase();

  const matchingParks = nationalParkSummaries.filter(({ name }) =>
    name.toLowerCase().includes(normalisedQuery),
  );

  return { nationalParkSearchQuery, setNationalParkSearchQuery, matchingParks };
}
