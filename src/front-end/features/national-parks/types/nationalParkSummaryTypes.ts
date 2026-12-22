import type { NationalPark } from '../../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';

export type NationalParkSummary = Readonly<{
  id: NationalPark['id'];
  name: NationalPark['name'];
  description: string;
  imageSrc: string;
}>;
