import type { NationalParks } from '../types/geoLocationDataTypes.ts';

import { bannauBrycheiniog } from './bannauBrycheiniog.ts';
import { broads } from './broads.ts';
import { cairngorms } from './cairngorms.ts';
import { dartmoor } from './dartmoor.ts';
import { eryri } from './eryri.ts';
import { exmoor } from './exmoor.ts';
import { lakeDistrict } from './lakeDistrict.ts';
import { lochLomondAndTheTrossachs } from './lochLomondAndTheTrossachs.ts';
import { newForest } from './newForest.ts';
import { northumberland } from './northumberland.ts';
import { northYorkMoors } from './northYorkMoors.ts';
import { peakDistrict } from './peakDistrict.ts';
import { pembrokeshireCoast } from './pembrokeshireCoast.ts';
import { southDowns } from './southDowns.ts';
import { yorkshireDales } from './yorkshireDales.ts';

export const nationalParks = {
  bannauBrycheiniog,
  broads,
  cairngorms,
  dartmoor,
  eryri,
  exmoor,
  lakeDistrict,
  lochLomondAndTheTrossachs,
  newForest,
  northumberland,
  northYorkMoors,
  peakDistrict,
  pembrokeshireCoast,
  southDowns,
  yorkshireDales,
} as const satisfies NationalParks;
