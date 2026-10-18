import { describe, expect, it } from 'vitest';

import { createPopulationRankFilter } from '../../adapters/map-libre/temperatures/utilities/createPopulationRankFilter.ts';

describe('createPopulationRankFilter', () => {
  it('creates a filter using the supplied maximum population rank', () => {
    const populationRankFilter = createPopulationRankFilter(3);

    expect(populationRankFilter).toEqual(['<=', ['get', 'populationRank'], 3]);
  });
});
