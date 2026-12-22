import type { Dispatch, SetStateAction } from 'react';

import type { NationalParkSummary } from './nationalParkSummaryTypes.ts';

export type NationalParksGallerySearch = {
  nationalParkSearchQuery: string;
  setNationalParkSearchQuery: Dispatch<SetStateAction<string>>;
  matchingParks: ReadonlyArray<NationalParkSummary>;
};
