/**
 * Latitude in decimal degrees.
 *
 * This represents the north–south position of a point on the earth’s
 * surface and forms one half of a GeographicCoordinate.
 */
type Latitude = number;

/**
 * Longitude in decimal degrees.
 *
 * This represents the east–west position of a point on the earth’s
 * surface and forms one half of a GeographicCoordinate.
 */
type Longitude = number;

/**
 * A geographic coordinate pair.
 *
 * Latitude and longitude combine to identify one precise point on the
 * earth’s surface. A GeographicCoordinate is the spatial foundation
 * of a GeoLocationPoint.
 */
export type GeographicCoordinate = Readonly<{
  lat: Latitude;
  lon: Longitude;
}>;

type GeoJsonPosition = Readonly<[Longitude, Latitude]>;

type GeoJsonLinearRing = ReadonlyArray<GeoJsonPosition>;

type GeoJsonPolygonCoordinates = ReadonlyArray<GeoJsonLinearRing>;

type GeoJsonMultiPolygonCoordinates = ReadonlyArray<GeoJsonPolygonCoordinates>;

export type GeographicBoundary = Readonly<
  | {
      type: 'Polygon';
      coordinates: GeoJsonPolygonCoordinates;
    }
  | {
      type: 'MultiPolygon';
      coordinates: GeoJsonMultiPolygonCoordinates;
    }
>;

/**
 * Describes the real-world feature represented by a GeoLocationPoint.
 *
 * A point may represent an official weather station or a settlement.
 * The coordinate describes where the feature is located; this type
 * describes what the feature is.
 */
export type GeoLocationPointType =
  | 'metoffice-auto-weather-station'
  | 'metoffice-manual-weather-station'
  | 'settlement';

/**
 * A directional zone within a larger geographic area.
 *
 * Used to divide a geographic area into broad zones based on compass
 * directions, such as north, south-west or central. A GeoLocationPoint
 * is assigned to one of these zones to describe which part of the
 * larger area it belongs.
 */
export type GeoLocationZone =
  | 'north'
  | 'north-east'
  | 'east'
  | 'south-east'
  | 'south'
  | 'south-west'
  | 'west'
  | 'north-west'
  | 'central';

/**
 * A named geographic point.
 *
 * A GeoLocationPoint is built from a name, identifier, coordinate,
 * feature type and directional zone. It represents a geographic
 * feature at a specific point location.
 *
 * Multiple points are associated with a larger designated area such
 * as a National Park.
 */
export type GeoLocationPoint = Readonly<{
  id: string;
  name: string;
  coordinate: GeographicCoordinate;
  type: GeoLocationPointType;
  zone: GeoLocationZone;
  populationRank: number;
}>;

/**
 * The formal designation of a larger geographic area.
 *
 * This describes what kind of recognised area the object represents.
 * At present this is limited to National Parks.
 */
export type AreaDesignation = 'national-park';

/**
 * Stable geographic identifier for a National Park.
 *
 * This identifies the real-world park as data. It is separate from the
 * display name and from the NationalParkKey used to reference the park
 * inside the authored collection.
 */
export type NationalParkId =
  | 'bannau-brycheiniog'
  | 'broads'
  | 'cairngorms'
  | 'dartmoor'
  | 'eryri'
  | 'exmoor'
  | 'lake-district'
  | 'loch-lomond-and-the-trossachs'
  | 'new-forest'
  | 'north-york-moors'
  | 'northumberland'
  | 'peak-district'
  | 'pembrokeshire-coast'
  | 'south-downs'
  | 'yorkshire-dales';

/**
 * A National Park as a named designated geographic area.
 *
 * A NationalPark is built from a stable geographic identifier, display
 * name, formal designation and a collection of GeoLocationPoints.
 *
 */
export type NationalPark = Readonly<{
  id: NationalParkId;
  name: string;
  designation: AreaDesignation;
  boundary?: GeographicBoundary;
  points: ReadonlyArray<GeoLocationPoint>;
}>;

/**
 * A named reference to one National Park in the authored collection.
 *
 * This identifies which NationalPark entry is being referred to within
 * the NationalParks collection. It is separate from NationalParkId,
 * which identifies the real-world park as data.
 */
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

/**
 * A collection of National Park areas.
 *
 * The NationalParks type groups multiple NationalPark objects under named
 * references, so each park can be addressed as one complete designated
 * geographic area.
 */
export type NationalParks = Readonly<Record<NationalParkKey, NationalPark>>;

/**
 * Root collection of authored geographic location points.
 *
 * GeoLocationData is built from collections of larger geographic
 * areas.
 */
export type GeoLocationData = Readonly<{
  nationalParks: NationalParks;
}>;
