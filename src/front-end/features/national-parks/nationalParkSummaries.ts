import { getNationalParkIdentity } from '../../utilities/getNationalParkIdentity.ts';
import type {
  NationalPark,
  NationalParkKey,
} from '../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';

import { getNationalParkImage } from '../../assets/national-parks/getNationalParkImage.ts';

export type NationalParkSummary = Readonly<
  Pick<NationalPark, 'id' | 'name'> & {
    description: string;
    imageSrc: string;
  }
>;

const parkDescriptions: ReadonlyArray<{
  parkKey: NationalParkKey;
  description: string;
}> = [
  {
    parkKey: 'bannauBrycheiniog',
    description:
      'Bannau Brycheiniog is known for broad ridges, waterfalls and dark skies. Its walking routes cross a dramatic landscape in the heart of south Wales.',
  },
  {
    parkKey: 'broads',
    description:
      'The Broads is a network of navigable rivers and lakes across Norfolk and Suffolk. Reed beds, windmills and waterside trails shape its low-lying landscape.',
  },
  {
    parkKey: 'cairngorms',
    description:
      'Cairngorms is the largest national park in the UK, with high plateaus and ancient pinewoods. Its mountain habitats support wildlife adapted to a rugged northern climate.',
  },
  {
    parkKey: 'dartmoor',
    description:
      'Dartmoor is a sweep of open moorland dotted with granite tors and wooded valleys. Ancient paths and stone circles reveal a landscape shaped by people over millennia.',
  },
  {
    parkKey: 'eryri',
    description:
      'Eryri brings together the highest mountains in Wales, glacial valleys and a dramatic coastline. Welsh language and culture are woven through its villages and walking routes.',
  },
  {
    parkKey: 'exmoor',
    description:
      'Exmoor combines heather moorland with wooded valleys and towering sea cliffs. Its quiet lanes and open skies make it a haven for wildlife and stargazing.',
  },
  {
    parkKey: 'lakeDistrict',
    description:
      'The Lake District is celebrated for its long lakes, steep fells and stone-built villages. Walking trails climb from sheltered valleys to some of England’s highest summits.',
  },
  {
    parkKey: 'lochLomondAndTheTrossachs',
    description:
      'Loch Lomond and the Trossachs spans tranquil lochs, forested glens and Highland peaks. Its varied routes range from gentle shoreline paths to demanding mountain days.',
  },
  {
    parkKey: 'newForest',
    description:
      'New Forest is a mosaic of ancient woodland, heathland and open lawns grazed by ponies. Its shaded tracks and coastal paths offer easy ways to explore the landscape.',
  },
  {
    parkKey: 'northYorkMoors',
    description:
      'North York Moors is shaped by purple heather, deep dales and a wild North Sea coast. Historic abbeys, market towns and woodland trails sit among its sweeping views.',
  },
  {
    parkKey: 'northumberland',
    description:
      'Northumberland is England’s northernmost national park, known for remote hills and clear night skies. Hadrian’s Wall crosses a landscape rich in wildlife and border history.',
  },
  {
    parkKey: 'peakDistrict',
    description:
      'Peak District blends gritstone edges in the north with green limestone dales in the south. Its extensive paths connect open hills, caves and welcoming villages.',
  },
  {
    parkKey: 'pembrokeshireCoast',
    description:
      'Pembrokeshire Coast follows a spectacular shoreline of cliffs, beaches and sheltered coves. The coast path links small harbours with habitats for seabirds and marine life.',
  },
  {
    parkKey: 'southDowns',
    description:
      'South Downs rolls from chalk hills and river valleys to bright cliffs above the Channel. The South Downs Way traces its ridgeline through grassland, woodland and historic villages.',
  },
  {
    parkKey: 'yorkshireDales',
    description:
      'Yorkshire Dales is a landscape of limestone scars, green valleys and tumbling waterfalls. Dry-stone walls and field barns reflect generations of farming across the uplands.',
  },
];

export const nationalParkSummaries: ReadonlyArray<NationalParkSummary> =
  parkDescriptions.map(({ parkKey, description }) => {
    const identity = getNationalParkIdentity(parkKey);

    const imageSrc = getNationalParkImage(identity.id);

    const summary = { ...identity, description, imageSrc };

    return summary;
  });
