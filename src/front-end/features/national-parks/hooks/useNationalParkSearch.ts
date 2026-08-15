import { useState } from 'react';

import type { NationalParkSummary } from '../nationalParkSummaries.ts';
import { searchForParks } from '../searchForParks.ts';

type UseNationalParkSearchResult = Readonly<{
  query: string;
  setQuery: (query: string) => void;
  filteredParks: ReadonlyArray<NationalParkSummary>;
}>;

/** Keeps search state and derived park results together. */
export function useNationalParkSearch(
  parks: ReadonlyArray<NationalParkSummary>,
): UseNationalParkSearchResult {
  const [query, setQuery] = useState('');

  const filteredParks = searchForParks(query, parks);

  return { query, setQuery, filteredParks };
}
