import { describe, expect, it } from 'vitest';

import type { NationalParkSummary } from '../../../../features/national-parks/nationalParkSummaries.ts';
import { searchForParks } from '../searchForParks.ts';

const parks: ReadonlyArray<NationalParkSummary> = [
  {
    id: 'lake-district',
    name: 'Lake District',
    description:
      'Mountain lakes and high fells. Woodland paths circle the water.',
    imageSrc: 'lake.webp',
  },
  {
    id: 'new-forest',
    name: 'New Forest',
    description:
      'Ancient trees shelter roaming ponies. Open heathland reaches the coast.',
    imageSrc: 'forest.webp',
  },
];

describe('searchForParks', () => {
  it('returns every park for an empty or whitespace-only search', () => {
    expect(searchForParks('', parks)).toEqual(parks);
    expect(searchForParks('   ', parks)).toEqual(parks);
  });

  it('matches case-insensitively against the park name', () => {
    expect(searchForParks('LAKE district', parks)).toEqual([parks[0]]);
  });

  it('matches a partial park name', () => {
    expect(searchForParks('fores', parks)).toEqual([parks[1]]);
  });

  it('ignores leading and trailing whitespace on the search', () => {
    expect(searchForParks('  forest  ', parks)).toEqual([parks[1]]);
  });

  it('does not match against the description', () => {
    expect(searchForParks('ponies', parks)).toEqual([]);
  });
});
