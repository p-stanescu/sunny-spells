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

export const nationalParkSummaries: ReadonlyArray<NationalParkSummary> = [
  {
    id: 'bannau-brycheiniog',
    name: 'Bannau Brycheiniog',
    description:
      'Bannau Brycheiniog is known for broad ridges, waterfalls and dark skies. Its walking routes cross a dramatic landscape in the heart of south Wales.',
    imageSrc: getNationalParkImage('bannau-brycheiniog'),
  },
  {
    id: 'broads',
    name: 'The Broads',
    description:
      'The Broads is a network of navigable rivers and lakes across Norfolk and Suffolk. Reed beds, windmills and waterside trails shape its low-lying landscape.',
    imageSrc: getNationalParkImage('broads'),
  },
  {
    id: 'cairngorms',
    name: 'Cairngorms',
    description:
      'Cairngorms is the largest national park in the UK, with high plateaus and ancient pinewoods. Its mountain habitats support wildlife adapted to a rugged northern climate.',
    imageSrc: getNationalParkImage('cairngorms'),
  },
  {
    id: 'dartmoor',
    name: 'Dartmoor',
    description:
      'Dartmoor is a sweep of open moorland dotted with granite tors and wooded valleys. Ancient paths and stone circles reveal a landscape shaped by people over millennia.',
    imageSrc: getNationalParkImage('dartmoor'),
  },
  {
    id: 'eryri',
    name: 'Eryri',
    description:
      'Eryri brings together the highest mountains in Wales, glacial valleys and a dramatic coastline. Welsh language and culture are woven through its villages and walking routes.',
    imageSrc: getNationalParkImage('eryri'),
  },
  {
    id: 'exmoor',
    name: 'Exmoor',
    description:
      'Exmoor combines heather moorland with wooded combes and towering sea cliffs. Its quiet lanes and open skies make it a haven for wildlife and stargazing.',
    imageSrc: getNationalParkImage('exmoor'),
  },
  {
    id: 'lake-district',
    name: 'Lake District',
    description:
      'The Lake District is celebrated for its long lakes, steep fells and stone-built villages. Walking trails climb from sheltered valleys to some of England’s highest summits.',
    imageSrc: getNationalParkImage('lake-district'),
  },
  {
    id: 'loch-lomond-and-the-trossachs',
    name: 'Loch Lomond & The Trossachs',
    description:
      'Loch Lomond and the Trossachs spans tranquil lochs, forested glens and Highland peaks. Its varied routes range from gentle shoreline paths to demanding mountain days.',
    imageSrc: getNationalParkImage('loch-lomond-and-the-trossachs'),
  },
  {
    id: 'new-forest',
    name: 'New Forest',
    description:
      'New Forest is a mosaic of ancient woodland, heathland and open lawns grazed by ponies. Its shaded tracks and coastal paths offer easy ways to explore the landscape.',
    imageSrc: getNationalParkImage('new-forest'),
  },
  {
    id: 'north-york-moors',
    name: 'North York Moors',
    description:
      'North York Moors is shaped by purple heather, deep dales and a wild North Sea coast. Historic abbeys, market towns and woodland trails sit among its sweeping views.',
    imageSrc: getNationalParkImage('north-york-moors'),
  },
  {
    id: 'northumberland',
    name: 'Northumberland',
    description:
      'Northumberland is England’s northernmost national park, known for remote hills and clear night skies. Hadrian’s Wall crosses a landscape rich in wildlife and border history.',
    imageSrc: getNationalParkImage('northumberland'),
  },
  {
    id: 'peak-district',
    name: 'Peak District',
    description:
      'Peak District blends gritstone edges in the north with green limestone dales in the south. Its extensive paths connect open hills, caves and welcoming villages.',
    imageSrc: getNationalParkImage('peak-district'),
  },
  {
    id: 'pembrokeshire-coast',
    name: 'Pembrokeshire Coast',
    description:
      'Pembrokeshire Coast follows a spectacular shoreline of cliffs, beaches and sheltered coves. The coast path links small harbours with habitats for seabirds and marine life.',
    imageSrc: getNationalParkImage('pembrokeshire-coast'),
  },
  {
    id: 'south-downs',
    name: 'South Downs',
    description:
      'South Downs rolls from chalk hills and river valleys to bright cliffs above the Channel. The South Downs Way traces its ridgeline through grassland, woodland and historic villages.',
    imageSrc: getNationalParkImage('south-downs'),
  },
  {
    id: 'yorkshire-dales',
    name: 'Yorkshire Dales',
    description:
      'Yorkshire Dales is a landscape of limestone scars, green valleys and tumbling waterfalls. Dry-stone walls and field barns reflect generations of farming across the uplands.',
    imageSrc: getNationalParkImage('yorkshire-dales'),
  },
];
