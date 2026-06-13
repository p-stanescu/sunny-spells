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

export type LocationData = {
  id: string;
  name: string;
  lat: Latitude;
  lon: Longitude;
  type: LocationType;
  area: ParkArea;
  populationRank?: number;
};

export type NationalPark = {
  id: string;
  name: string;
  locationType: 'national-park';
  locations: readonly LocationData[];
};

export type NationalParkKey =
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

export type NationalParksByKey = Record<NationalParkKey, NationalPark>;

export type CachedDataLocations = {
  nationalParks: NationalParksByKey;
};
