import { z } from 'zod';

const NationalParkIdSchema = z.enum([
  'bannau-brycheiniog',
  'broads',
  'cairngorms',
  'dartmoor',
  'eryri',
  'exmoor',
  'lake-district',
  'loch-lomond-and-the-trossachs',
  'new-forest',
  'north-york-moors',
  'northumberland',
  'peak-district',
  'pembrokeshire-coast',
  'south-downs',
  'yorkshire-dales',
]);

const GeoLocationPointTypeSchema = z.enum([
  'metoffice-auto-weather-station',
  'metoffice-manual-weather-station',
  'settlement',
]);

const GeoLocationZoneSchema = z.enum([
  'north',
  'north-east',
  'east',
  'south-east',
  'south',
  'south-west',
  'west',
  'north-west',
  'central',
]);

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
  designation: z.literal('national-park'),
  points: z.array(WeatherDataPointSchema).readonly(),
});

const WeatherDataNationalParksSchema = z.record(
  z.string(),
  WeatherDataNationalParkSchema,
);

export const GeoLocationWeatherDataSchema = z.object({
  generatedAt: z.string(),
  nationalParks: WeatherDataNationalParksSchema,
});
