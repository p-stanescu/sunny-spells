import { readFileSync } from 'node:fs';

import { describe, expect, it } from 'vitest';
import { z } from 'zod';

import { nationalParkBoundaries } from '../national-parks/boundaries/nationalParkBoundaries.ts';
import { nationalParks } from '../national-parks/nationalParks.ts';
import type {
  NationalParkKey,
  GeographicBoundary,
} from '../types/geoLocationDataTypes.ts';

const geoJsonPositionSchema = z.tuple([z.number(), z.number()]);

const geoJsonLinearRingSchema = z.array(geoJsonPositionSchema);

const geoJsonPolygonCoordinatesSchema = z.array(geoJsonLinearRingSchema);

const geoJsonMultiPolygonCoordinatesSchema = z.array(
  geoJsonPolygonCoordinatesSchema,
);

const geographicBoundarySchema = z.discriminatedUnion('type', [
  z.object({
    type: z.literal('Polygon'),
    coordinates: geoJsonPolygonCoordinatesSchema,
  }),
  z.object({
    type: z.literal('MultiPolygon'),
    coordinates: geoJsonMultiPolygonCoordinatesSchema,
  }),
]);

const officialBoundarySourceSchema = z.object({
  type: z.literal('FeatureCollection'),
  features: z.array(
    z.object({
      properties: z.object({
        NPARK22CD: z.string(),
      }),
      geometry: geographicBoundarySchema,
    }),
  ),
});

type OfficialBoundarySource = z.infer<typeof officialBoundarySourceSchema>;

const NATIONAL_PARK_KEYS: NationalParkKey[] = [
  'bannauBrycheiniog',
  'broads',
  'cairngorms',
  'dartmoor',
  'eryri',
  'exmoor',
  'lakeDistrict',
  'lochLomondAndTheTrossachs',
  'newForest',
  'northYorkMoors',
  'northumberland',
  'peakDistrict',
  'pembrokeshireCoast',
  'southDowns',
  'yorkshireDales',
];

const NATIONAL_PARK_KEY_BY_ONS_CODE: Readonly<Record<string, NationalParkKey>> =
  {
    E26000001: 'dartmoor',
    E26000002: 'exmoor',
    E26000004: 'northumberland',
    E26000005: 'northYorkMoors',
    E26000006: 'peakDistrict',
    E26000007: 'broads',
    E26000009: 'newForest',
    E26000010: 'southDowns',
    E26000011: 'lakeDistrict',
    E26000012: 'yorkshireDales',
    S21000002: 'lochLomondAndTheTrossachs',
    S21000003: 'cairngorms',
    W18000001: 'bannauBrycheiniog',
    W18000002: 'pembrokeshireCoast',
    W18000003: 'eryri',
  };

/**
 * Resolves an official ONS national-park code to its authored park key.
 *
 * @param onsCode - The official December 2022 national-park code.
 * @returns The corresponding authored national-park key.
 */
function resolveNationalParkKey(onsCode: string): NationalParkKey {
  const parkKey = NATIONAL_PARK_KEY_BY_ONS_CODE[onsCode];

  if (parkKey === undefined) {
    throw new Error(`Unexpected ONS national-park code: ${onsCode}`);
  }

  return parkKey;
}

/**
 * Reads and validates the committed official ONS source fixture.
 *
 * @returns The validated official national-park feature collection.
 */
function readOfficialBoundarySource(): OfficialBoundarySource {
  const sourcePath =
    'src/back-end/application/geo-location-data/source-boundaries/national-parks-dec-2022-bgc-v3.geojson';

  const sourceText = readFileSync(sourcePath, 'utf8');

  const sourceData: unknown = JSON.parse(sourceText);

  const officialBoundarySource = officialBoundarySourceSchema.parse(sourceData);

  return officialBoundarySource;
}

describe('nationalParkBoundaries', () => {
  it('reproduces every geometry in the official ONS source exactly', () => {
    const officialBoundarySource = readOfficialBoundarySource();

    expect(officialBoundarySource.features).toHaveLength(15);

    for (const feature of officialBoundarySource.features) {
      const parkKey = resolveNationalParkKey(feature.properties.NPARK22CD);

      const officialGeometry: GeographicBoundary = feature.geometry;

      expect(nationalParkBoundaries[parkKey]).toEqual(officialGeometry);
    }
  });

  it('attaches the corresponding official boundary to every authored park', () => {
    expect(NATIONAL_PARK_KEYS).toHaveLength(15);

    for (const parkKey of NATIONAL_PARK_KEYS) {
      const nationalPark = nationalParks[parkKey];

      expect(nationalPark.boundary).toEqual(nationalParkBoundaries[parkKey]);
    }
  });
});
