import type { NationalPark } from '../../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';

export type NationalParkSummary = Readonly<
  Pick<NationalPark, 'id' | 'name'> & {
    description: string;
    imageSrc: string;
  }
>;
