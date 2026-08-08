import bannauBrycheiniogImage from '../../../assets/national-parks/bannau-brycheiniog.webp';
import broadsImage from '../../../assets/national-parks/broads.webp';
import cairngormsImage from '../../../assets/national-parks/cairngorms.webp';
import dartmoorImage from '../../../assets/national-parks/dartmoor.webp';
import eryriImage from '../../../assets/national-parks/eryri.webp';
import exmoorImage from '../../../assets/national-parks/exmoor.webp';
import lakeDistrictImage from '../../../assets/national-parks/lake-district.webp';
import lochLomondAndTheTrossachsImage from '../../../assets/national-parks/loch-lomond-and-the-trossachs.webp';
import newForestImage from '../../../assets/national-parks/new-forest.webp';
import northYorkMoorsImage from '../../../assets/national-parks/north-york-moors.webp';
import northumberlandImage from '../../../assets/national-parks/northumberland.webp';
import peakDistrictImage from '../../../assets/national-parks/peak-district.webp';
import pembrokeshireCoastImage from '../../../assets/national-parks/pembrokeshire-coast.webp';
import southDownsImage from '../../../assets/national-parks/south-downs.webp';
import yorkshireDalesImage from '../../../assets/national-parks/yorkshire-dales.webp';
import type { NationalParkId } from '../../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';

const nationalParkImages: Readonly<Record<NationalParkId, string>> = {
  'bannau-brycheiniog': bannauBrycheiniogImage,
  broads: broadsImage,
  cairngorms: cairngormsImage,
  dartmoor: dartmoorImage,
  eryri: eryriImage,
  exmoor: exmoorImage,
  'lake-district': lakeDistrictImage,
  'loch-lomond-and-the-trossachs': lochLomondAndTheTrossachsImage,
  'new-forest': newForestImage,
  'north-york-moors': northYorkMoorsImage,
  northumberland: northumberlandImage,
  'peak-district': peakDistrictImage,
  'pembrokeshire-coast': pembrokeshireCoastImage,
  'south-downs': southDownsImage,
  'yorkshire-dales': yorkshireDalesImage,
};

/**
 * Selects the image belonging to one national park using its stable geographic
 * identifier.
 *
 * @param nationalParkId - The stable identifier of the national park.
 * @returns The bundled image URL associated with that national park.
 */
export function getNationalParkImage(nationalParkId: NationalParkId): string {
  const nationalParkImage = nationalParkImages[nationalParkId];

  return nationalParkImage;
}
