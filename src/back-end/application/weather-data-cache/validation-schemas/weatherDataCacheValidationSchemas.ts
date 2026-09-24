import { z } from 'zod';

import {
  areaDesignations,
  geoLocationPointTypes,
  geoLocationZones,
  nationalParkIds,
  nationalParkKeys,
} from '../../geo-location-data/geoLocationDataValues.ts';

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
  points: z.array(WeatherDataPointSchema).readonly(),
});

const WeatherDataNationalParksSchema = z.record(
  z.enum(nationalParkKeys),
  WeatherDataNationalParkSchema,
);

export const GeoLocationWeatherDataSchema = z.object({
  generatedAt: z.string(),
  nationalParks: WeatherDataNationalParksSchema,
});
