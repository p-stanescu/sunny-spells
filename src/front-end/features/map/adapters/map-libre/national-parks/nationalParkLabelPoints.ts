import { getNationalParkIdentity } from '../../../../../utilities/getNationalParkIdentity.ts';
// Interior label anchors derived from the official park polygons in Web Mercator.
// Visibility is brought forward one zoom level from the interior-fit estimate.
import type { NationalParkLabelFeatureCollection } from './types/nationalParkRenderingTypes.ts';

export const NATIONAL_PARK_LABEL_POINTS: NationalParkLabelFeatureCollection = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: {
        ...getNationalParkIdentity('bannauBrycheiniog'),
        label: 'Bannau\nBrycheiniog',
        minZoom: 7.0,
      },
      geometry: {
        type: 'Point',
        coordinates: [-3.515265, 51.855515],
      },
    },
    {
      type: 'Feature',
      properties: {
        ...getNationalParkIdentity('broads'),
        label: 'The Broads',
        minZoom: 9.0,
      },
      geometry: {
        type: 'Point',
        coordinates: [1.614296, 52.602946],
      },
    },
    {
      type: 'Feature',
      properties: {
        ...getNationalParkIdentity('cairngorms'),
        label: 'Cairngorms',
        minZoom: 5.25,
      },
      geometry: {
        type: 'Point',
        coordinates: [-3.490981, 57.076998],
      },
    },
    {
      type: 'Feature',
      properties: {
        ...getNationalParkIdentity('dartmoor'),
        label: 'Dartmoor',
        minZoom: 6.25,
      },
      geometry: {
        type: 'Point',
        coordinates: [-3.913542, 50.593177],
      },
    },
    {
      type: 'Feature',
      properties: {
        ...getNationalParkIdentity('eryri'),
        label: 'Eryri',
        minZoom: 5.5,
      },
      geometry: {
        type: 'Point',
        coordinates: [-3.813323, 52.873943],
      },
    },
    {
      type: 'Feature',
      properties: {
        ...getNationalParkIdentity('exmoor'),
        label: 'Exmoor',
        minZoom: 6.5,
      },
      geometry: {
        type: 'Point',
        coordinates: [-3.600953, 51.131314],
      },
    },
    {
      type: 'Feature',
      properties: {
        ...getNationalParkIdentity('lakeDistrict'),
        label: 'Lake District',
        minZoom: 6.0,
      },
      geometry: {
        type: 'Point',
        coordinates: [-3.07864, 54.473388],
      },
    },
    {
      type: 'Feature',
      properties: {
        ...getNationalParkIdentity('lochLomondAndTheTrossachs'),
        label: 'Loch Lomond &\nThe Trossachs',
        minZoom: 6.5,
      },
      geometry: {
        type: 'Point',
        coordinates: [-4.507436, 56.283904],
      },
    },
    {
      type: 'Feature',
      properties: {
        ...getNationalParkIdentity('newForest'),
        label: 'New Forest',
        minZoom: 7.0,
      },
      geometry: {
        type: 'Point',
        coordinates: [-1.62739, 50.858897],
      },
    },
    {
      type: 'Feature',
      properties: {
        ...getNationalParkIdentity('northumberland'),
        label: 'Northumberland',
        minZoom: 7.75,
      },
      geometry: {
        type: 'Point',
        coordinates: [-2.237922, 55.330629],
      },
    },
    {
      type: 'Feature',
      properties: {
        ...getNationalParkIdentity('northYorkMoors'),
        label: 'North York\nMoors',
        minZoom: 6.75,
      },
      geometry: {
        type: 'Point',
        coordinates: [-0.863521, 54.405614],
      },
    },
    {
      type: 'Feature',
      properties: {
        ...getNationalParkIdentity('peakDistrict'),
        label: 'Peak District',
        minZoom: 7.0,
      },
      geometry: {
        type: 'Point',
        coordinates: [-1.764597, 53.407159],
      },
    },
    {
      type: 'Feature',
      properties: {
        ...getNationalParkIdentity('pembrokeshireCoast'),
        label: 'Pembrokeshire\nCoast',
        minZoom: 8.25,
      },
      geometry: {
        type: 'Point',
        coordinates: [-4.80149, 51.97377],
      },
    },
    {
      type: 'Feature',
      properties: {
        ...getNationalParkIdentity('southDowns'),
        label: 'South Downs',
        minZoom: 7.0,
      },
      geometry: {
        type: 'Point',
        coordinates: [-0.73829, 50.970105],
      },
    },
    {
      type: 'Feature',
      properties: {
        ...getNationalParkIdentity('yorkshireDales'),
        label: 'Yorkshire\nDales',
        minZoom: 6.0,
      },
      geometry: {
        type: 'Point',
        coordinates: [-2.243519, 54.266961],
      },
    },
  ],
};
