import { useMemo, useState } from 'react';

import { fuzzyMatch } from '../fuzzyMatch.ts';
import type { NationalParkSummary } from '../nationalParkSummaries.ts';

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

  const filteredParks = useMemo(
    () =>
      parks.filter((park) =>
        fuzzyMatch(query, `${park.name} ${park.description}`),
      ),
    [parks, query],
  );

  return { query, setQuery, filteredParks };
}
