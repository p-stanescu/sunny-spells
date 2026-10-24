import type {
  NationalPark,
  NationalParkId,
} from '../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';

import { getNationalParkImage } from '../../assets/national-parks/getNationalParkImage.ts';

export type NationalParkSummary = Readonly<{
  id: NationalParkId;
  name: NationalPark['name'];
  description: string;
  imageSrc: string;
}>;

function createNationalParkSummary(
  id: NationalParkId,
  name: NationalPark['name'],
  description: string,
): NationalParkSummary {
  return {
    id,
    name,
    description,
    imageSrc: getNationalParkImage(id),
  };
}

export const nationalParkSummaries: ReadonlyArray<NationalParkSummary> = [
  createNationalParkSummary(
    'bannau-brycheiniog',
    'Bannau Brycheiniog',
    'Bannau Brycheiniog is known for broad ridges, waterfalls and dark skies. Its walking routes cross a dramatic landscape in the heart of south Wales.',
  ),
  createNationalParkSummary(
    'broads',
    'The Broads',
    'The Broads is a network of navigable rivers and lakes across Norfolk and Suffolk. Reed beds, windmills and waterside trails shape its low-lying landscape.',
  ),
  createNationalParkSummary(
    'cairngorms',
    'Cairngorms',
    'Cairngorms is the largest national park in the UK, with high plateaus and ancient pinewoods. Its mountain habitats support wildlife adapted to a rugged northern climate.',
  ),
  createNationalParkSummary(
    'dartmoor',
    'Dartmoor',
    'Dartmoor is a sweep of open moorland dotted with granite tors and wooded valleys. Ancient paths and stone circles reveal a landscape shaped by people over millennia.',
  ),
  createNationalParkSummary(
    'eryri',
    'Eryri',
    'Eryri brings together the highest mountains in Wales, glacial valleys and a dramatic coastline. Welsh language and culture are woven through its villages and walking routes.',
  ),
  createNationalParkSummary(
    'exmoor',
    'Exmoor',
    'Exmoor combines heather moorland with wooded combes and towering sea cliffs. Its quiet lanes and open skies make it a haven for wildlife and stargazing.',
  ),
  createNationalParkSummary(
    'lake-district',
    'Lake District',
    'The Lake District is celebrated for its long lakes, steep fells and stone-built villages. Walking trails climb from sheltered valleys to some of England’s highest summits.',
  ),
  createNationalParkSummary(
    'loch-lomond-and-the-trossachs',
    'Loch Lomond & The Trossachs',
    'Loch Lomond and the Trossachs spans tranquil lochs, forested glens and Highland peaks. Its varied routes range from gentle shoreline paths to demanding mountain days.',
  ),
  createNationalParkSummary(
    'new-forest',
    'New Forest',
    'New Forest is a mosaic of ancient woodland, heathland and open lawns grazed by ponies. Its shaded tracks and coastal paths offer easy ways to explore the landscape.',
  ),
  createNationalParkSummary(
    'north-york-moors',
    'North York Moors',
    'North York Moors is shaped by purple heather, deep dales and a wild North Sea coast. Historic abbeys, market towns and woodland trails sit among its sweeping views.',
  ),
  createNationalParkSummary(
    'northumberland',
    'Northumberland',
    'Northumberland is England’s northernmost national park, known for remote hills and clear night skies. Hadrian’s Wall crosses a landscape rich in wildlife and border history.',
  ),
  createNationalParkSummary(
    'peak-district',
    'Peak District',
    'Peak District blends gritstone edges in the north with green limestone dales in the south. Its extensive paths connect open hills, caves and welcoming villages.',
  ),
  createNationalParkSummary(
    'pembrokeshire-coast',
    'Pembrokeshire Coast',
    'Pembrokeshire Coast follows a spectacular shoreline of cliffs, beaches and sheltered coves. The coast path links small harbours with habitats for seabirds and marine life.',
  ),
  createNationalParkSummary(
    'south-downs',
    'South Downs',
    'South Downs rolls from chalk hills and river valleys to bright cliffs above the Channel. The South Downs Way traces its ridgeline through grassland, woodland and historic villages.',
  ),
  createNationalParkSummary(
    'yorkshire-dales',
    'Yorkshire Dales',
    'Yorkshire Dales is a landscape of limestone scars, green valleys and tumbling waterfalls. Dry-stone walls and field barns reflect generations of farming across the uplands.',
  ),
];
