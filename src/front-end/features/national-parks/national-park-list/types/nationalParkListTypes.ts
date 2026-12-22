import type { NationalParkCardProps } from '../../national-park-card/types/nationalParkCardTypes.ts';

export type NationalParkListProps = Readonly<{
  parks: ReadonlyArray<NationalParkCardProps['park']>;
  shouldDisplayNationalParks: boolean;
}>;
