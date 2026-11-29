import type { Dispatch, SetStateAction } from 'react';

import type { NationalParkSummary } from '../nationalParkSummaries.ts';

export type NationalParksGallerySearch = {
  nationalParkSearchQuery: string;
  setNationalParkSearchQuery: Dispatch<SetStateAction<string>>;
  matchingParks: ReadonlyArray<NationalParkSummary>;
};
