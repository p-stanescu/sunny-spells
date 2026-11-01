import { describe, expect, it } from 'vitest';

import bannauBrycheiniogImage from '../../../../assets/national-parks/bannau-brycheiniog.webp';
import broadsImage from '../../../../assets/national-parks/broads.webp';
import cairngormsImage from '../../../../assets/national-parks/cairngorms.webp';
import dartmoorImage from '../../../../assets/national-parks/dartmoor.webp';
import eryriImage from '../../../../assets/national-parks/eryri.webp';
import exmoorImage from '../../../../assets/national-parks/exmoor.webp';
import lakeDistrictImage from '../../../../assets/national-parks/lake-district.webp';
import lochLomondAndTheTrossachsImage from '../../../../assets/national-parks/loch-lomond-and-the-trossachs.webp';
import newForestImage from '../../../../assets/national-parks/new-forest.webp';
import northYorkMoorsImage from '../../../../assets/national-parks/north-york-moors.webp';
import northumberlandImage from '../../../../assets/national-parks/northumberland.webp';
import peakDistrictImage from '../../../../assets/national-parks/peak-district.webp';
import pembrokeshireCoastImage from '../../../../assets/national-parks/pembrokeshire-coast.webp';
import southDownsImage from '../../../../assets/national-parks/south-downs.webp';
import yorkshireDalesImage from '../../../../assets/national-parks/yorkshire-dales.webp';
import type { NationalParkId } from '../../../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';
import { getNationalParkImage } from '../../../../assets/national-parks/getNationalParkImage.ts';

const nationalParkImageExpectations: ReadonlyArray<{
  nationalParkId: NationalParkId;
  expectedImage: string;
}> = [
  {
    nationalParkId: 'bannau-brycheiniog',
    expectedImage: bannauBrycheiniogImage,
  },
  { nationalParkId: 'broads', expectedImage: broadsImage },
  { nationalParkId: 'cairngorms', expectedImage: cairngormsImage },
  { nationalParkId: 'dartmoor', expectedImage: dartmoorImage },
  { nationalParkId: 'eryri', expectedImage: eryriImage },
  { nationalParkId: 'exmoor', expectedImage: exmoorImage },
  { nationalParkId: 'lake-district', expectedImage: lakeDistrictImage },
  {
    nationalParkId: 'loch-lomond-and-the-trossachs',
    expectedImage: lochLomondAndTheTrossachsImage,
  },
  { nationalParkId: 'new-forest', expectedImage: newForestImage },
  { nationalParkId: 'north-york-moors', expectedImage: northYorkMoorsImage },
  { nationalParkId: 'northumberland', expectedImage: northumberlandImage },
  { nationalParkId: 'peak-district', expectedImage: peakDistrictImage },
  {
    nationalParkId: 'pembrokeshire-coast',
    expectedImage: pembrokeshireCoastImage,
  },
  { nationalParkId: 'south-downs', expectedImage: southDownsImage },
  { nationalParkId: 'yorkshire-dales', expectedImage: yorkshireDalesImage },
];

describe('getNationalParkImage unit test cases', () => {
  describe('success test case', () => {
    it.each(nationalParkImageExpectations)(
      'returns the matching image for $nationalParkId',
      ({ nationalParkId, expectedImage }) => {
        const nationalParkImage = getNationalParkImage(nationalParkId);

        expect(nationalParkImage).toBe(expectedImage);
      },
    );
  });
});
