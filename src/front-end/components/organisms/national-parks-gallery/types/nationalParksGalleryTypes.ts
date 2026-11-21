import type { NationalParkSummary } from '../../../../features/national-parks/nationalParkSummaries.ts';

export type NationalParksGalleryProps = Readonly<{
  parks: ReadonlyArray<NationalParkSummary>;
}>;
