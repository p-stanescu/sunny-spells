import * as z from 'zod/mini';

import { nationalParks } from '../../geo-location-data/national-parks/nationalParks.ts';
import type { GeoLocationPoint } from '../../geo-location-data/types/geoLocationDataTypes.ts';

/*
Object.keys returns string[] because TypeScript cannot assume an object has no
additional runtime keys. These keys come directly from the closed authored
nationalParks object, so the assertion restores its exact key union for Zod.
*/
const nationalParkKeys = Object.keys(nationalParks) as Array<
  keyof typeof nationalParks
>;

const nationalParkValues = Object.values(nationalParks);

const nationalParkIds = nationalParkValues.map(({ id }) => id);

const areaDesignations = nationalParkValues.map(
  ({ designation }) => designation,
);

const geoLocationPoints = nationalParkValues.flatMap<GeoLocationPoint>(
  ({ points }) => points,
);

const geoLocationPointTypes = geoLocationPoints.map(({ type }) => type);

const geoLocationZones = geoLocationPoints.map(({ zone }) => zone);

const NationalParkIdSchema = z.enum(nationalParkIds);

const GeoLocationPointTypeSchema = z.enum(geoLocationPointTypes);

const GeoLocationZoneSchema = z.enum(geoLocationZones);

const AreaDesignationSchema = z.enum(areaDesignations);

const TemperatureSchema = z.object({
  value: z.number(),
  unit: z.literal('celsius'),
});

const WeatherConditionsSchema = z.object({
  temperature: TemperatureSchema,
});

const WeatherDataPointSchema = z.object({
  id: z.string(),
  name: z.string(),
  coordinate: z.object({
    lat: z.number(),
    lon: z.number(),
  }),
  type: GeoLocationPointTypeSchema,
  zone: GeoLocationZoneSchema,
  populationRank: z.number(),
  weather: WeatherConditionsSchema,
});

const WeatherDataNationalParkSchema = z.object({
  id: NationalParkIdSchema,
  name: z.string(),
  designation: AreaDesignationSchema,
  points: z.readonly(z.array(WeatherDataPointSchema)),
});

const WeatherDataNationalParksSchema = z.record(
  z.enum(nationalParkKeys),
  WeatherDataNationalParkSchema,
);

export const GeoLocationWeatherDataSchema = z.object({
  generatedAt: z.string(),
  nationalParks: WeatherDataNationalParksSchema,
});
