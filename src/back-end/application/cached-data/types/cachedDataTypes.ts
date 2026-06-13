export type Latitude = number;

export type Longitude = number;

export type LocationType =
  | 'metoffice-auto-weather-station'
  | 'metoffice-manual-weather-station'
  | 'settlement'
  | 'gateway-settlement'
  | 'visitor-location';

export type ParkArea =
  | 'north'
  | 'north-east'
  | 'east'
  | 'south-east'
  | 'south'
  | 'south-west'
  | 'west'
  | 'north-west'
  | 'central';

export type CachedDataLocation = {
  id: string;
  name: string;
  lat: Latitude;
  lon: Longitude;
  type: LocationType;
  area: ParkArea;
  insidePark: boolean;
};

export type CachedDataNationalPark = {
  id: string;
  name: string;
  locations: readonly CachedDataLocation[];
};

export type CachedDataNationalParkKey =
  | 'bannauBrycheiniog'
  | 'broads'
  | 'cairngorms'
  | 'dartmoor'
  | 'eryri'
  | 'exmoor'
  | 'lakeDistrict'
  | 'lochLomondAndTheTrossachs'
  | 'newForest'
  | 'northYorkMoors'
  | 'northumberland'
  | 'peakDistrict'
  | 'pembrokeshireCoast'
  | 'southDowns'
  | 'yorkshireDales';

export type CachedDataNationalParks = Record<
  CachedDataNationalParkKey,
  CachedDataNationalPark
>;

export type CachedDataLocations = {
  nationalParks: CachedDataNationalParks;
};
