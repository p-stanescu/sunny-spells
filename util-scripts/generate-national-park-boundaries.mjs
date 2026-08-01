import { readFileSync, writeFileSync } from 'node:fs';

const SOURCE_PATH =
  'src/back-end/application/geo-location-data/source-boundaries/national-parks-dec-2022-bgc-v3.geojson';

const OUTPUT_PATH =
  'src/back-end/application/geo-location-data/national-parks/boundaries/nationalParkBoundaries.ts';

const PARK_KEY_BY_ONS_CODE = new Map([
  ['E26000001', 'dartmoor'],
  ['E26000002', 'exmoor'],
  ['E26000004', 'northumberland'],
  ['E26000005', 'northYorkMoors'],
  ['E26000006', 'peakDistrict'],
  ['E26000007', 'broads'],
  ['E26000009', 'newForest'],
  ['E26000010', 'southDowns'],
  ['E26000011', 'lakeDistrict'],
  ['E26000012', 'yorkshireDales'],
  ['S21000002', 'lochLomondAndTheTrossachs'],
  ['S21000003', 'cairngorms'],
  ['W18000001', 'bannauBrycheiniog'],
  ['W18000002', 'pembrokeshireCoast'],
  ['W18000003', 'eryri'],
]);

/**
 * Determines whether a value is a non-null object.
 *
 * @param {unknown} value - The value to inspect.
 * @returns {value is Record<string, unknown>} Whether the value is an object.
 */
function isObject(value) {
  const valueIsObject = typeof value === 'object';

  if (!valueIsObject) {
    return false;
  }

  const valueIsNotNull = value !== null;

  return valueIsNotNull;
}

/**
 * Reads and validates the official GeoJSON feature array.
 *
 * @returns {unknown[]} The official national-park features.
 */
function readOfficialFeatures() {
  const sourceText = readFileSync(SOURCE_PATH, 'utf8');

  const sourceData = JSON.parse(sourceText);

  if (!isObject(sourceData)) {
    throw new Error('The official national-park source must be an object');
  }

  const { features, type } = sourceData;

  if (type !== 'FeatureCollection') {
    throw new Error('The official national-park source must be GeoJSON');
  }

  if (!Array.isArray(features)) {
    throw new Error('The official national-park source has no features');
  }

  if (features.length !== PARK_KEY_BY_ONS_CODE.size) {
    throw new Error('The official national-park feature count is incorrect');
  }

  return features;
}

/**
 * Validates one official feature and resolves its authored park key.
 *
 * @param {unknown} feature - The source GeoJSON feature.
 * @returns {{key: string, geometry: Record<string, unknown>}} The keyed geometry.
 */
function createBoundaryEntry(feature) {
  if (!isObject(feature)) {
    throw new Error('A national-park feature must be an object');
  }

  const { geometry, properties } = feature;

  if (!isObject(properties)) {
    throw new Error('A national-park feature must have properties');
  }

  const onsCode = properties.NPARK22CD;

  if (typeof onsCode !== 'string') {
    throw new Error('A national-park feature must have an ONS code');
  }

  const parkKey = PARK_KEY_BY_ONS_CODE.get(onsCode);

  if (parkKey === undefined) {
    throw new Error(`The ONS code ${onsCode} has no authored park mapping`);
  }

  if (!isObject(geometry)) {
    throw new Error(`The ONS feature ${onsCode} has no geometry`);
  }

  const geometryTypeIsPolygon = geometry.type === 'Polygon';

  const geometryTypeIsMultiPolygon = geometry.type === 'MultiPolygon';

  if (!geometryTypeIsPolygon) {
    if (!geometryTypeIsMultiPolygon) {
      throw new Error(`The ONS feature ${onsCode} is not polygon geometry`);
    }
  }

  if (!Array.isArray(geometry.coordinates)) {
    throw new Error(`The ONS feature ${onsCode} has no coordinates`);
  }

  const boundaryEntry = {
    key: parkKey,
    geometry,
  };

  return boundaryEntry;
}

/**
 * Creates deterministic boundary entries and checks every park is represented.
 *
 * @param {unknown[]} features - The official GeoJSON features.
 * @returns {Array<{key: string, geometry: Record<string, unknown>}>} Sorted entries.
 */
function createBoundaryEntries(features) {
  const boundaryEntries = features.map(createBoundaryEntry);

  const parkKeys = boundaryEntries.map(({ key }) => key);

  const uniqueParkKeys = new Set(parkKeys);

  if (uniqueParkKeys.size !== PARK_KEY_BY_ONS_CODE.size) {
    throw new Error('The official national-park source contains duplicate parks');
  }

  const sortedBoundaryEntries = boundaryEntries.sort((left, right) => {
    const keyComparison = left.key.localeCompare(right.key);

    return keyComparison;
  });

  return sortedBoundaryEntries;
}

/**
 * Creates the TypeScript module containing every official park boundary.
 *
 * @param {Array<{key: string, geometry: Record<string, unknown>}>} entries - Boundaries.
 * @returns {string} The generated TypeScript module source.
 */
function createModuleSource(entries) {
  const moduleLines = [
    "import type { GeographicBoundary, NationalParkKey } from '../../types/geoLocationDataTypes.ts';",
    '',
    '// Official source: ONS National Parks (December 2022) Boundaries GB BGC (V3).',
    '// Generalised to 20 metres and clipped to the Mean High Water coastline.',
    '// https://www.data.gov.uk/dataset/6c0403ff-83ff-4f45-90c6-fa166a4c8f0f',
    'export const nationalParkBoundaries: Readonly<',
    '  Record<NationalParkKey, GeographicBoundary>',
    '> = {',
  ];

  for (const { geometry, key } of entries) {
    const geometryText = JSON.stringify(geometry, null, 2);

    const indentedGeometryText = geometryText
      .split('\n')
      .map((line) => `  ${line}`)
      .join('\n');

    moduleLines.push(`  ${key}: ${indentedGeometryText.trimStart()},`);
  }

  moduleLines.push('};', '');

  const moduleSource = moduleLines.join('\n');

  return moduleSource;
}

const officialFeatures = readOfficialFeatures();

const boundaryEntries = createBoundaryEntries(officialFeatures);

const moduleSource = createModuleSource(boundaryEntries);

writeFileSync(OUTPUT_PATH, moduleSource);
