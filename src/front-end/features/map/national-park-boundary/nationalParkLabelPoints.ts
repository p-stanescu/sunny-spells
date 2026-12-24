import { createParkLabel } from './createParkLabel.ts';
import type { NationalParkLabelFeatureCollection } from './types/nationalParkRenderingTypes.ts';

export const NATIONAL_PARK_LABEL_POINTS: NationalParkLabelFeatureCollection = {
  type: 'FeatureCollection',
  features: [
    createParkLabel(
      'bannauBrycheiniog',
      [-3.515265, 51.855515],
      7,
      'Bannau\nBrycheiniog',
    ),
    createParkLabel('broads', [1.614296, 52.602946], 9),
    createParkLabel('cairngorms', [-3.490981, 57.076998], 5.25),
    createParkLabel('dartmoor', [-3.913542, 50.593177], 6.25),
    createParkLabel('eryri', [-3.813323, 52.873943], 5.5),
    createParkLabel('exmoor', [-3.600953, 51.131314], 6.5),
    createParkLabel('lakeDistrict', [-3.07864, 54.473388], 6),
    createParkLabel(
      'lochLomondAndTheTrossachs',
      [-4.507436, 56.283904],
      6.5,
      'Loch Lomond &\nThe Trossachs',
    ),
    createParkLabel('newForest', [-1.62739, 50.858897], 7),
    createParkLabel('northumberland', [-2.237922, 55.330629], 7.75),
    createParkLabel(
      'northYorkMoors',
      [-0.863521, 54.405614],
      6.75,
      'North York\nMoors',
    ),
    createParkLabel('peakDistrict', [-1.764597, 53.407159], 7),
    createParkLabel(
      'pembrokeshireCoast',
      [-4.80149, 51.97377],
      8.25,
      'Pembrokeshire\nCoast',
    ),
    createParkLabel('southDowns', [-0.73829, 50.970105], 7),
    createParkLabel(
      'yorkshireDales',
      [-2.243519, 54.266961],
      6,
      'Yorkshire\nDales',
    ),
  ],
};
