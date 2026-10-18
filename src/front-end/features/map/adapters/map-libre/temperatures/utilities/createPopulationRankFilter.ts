import type { PopulationRankFilter } from '../types/temperatureRenderingTypes.ts';

/**
 * Creates the shared MapLibre expression that includes points up to a
 * population-rank threshold.
 *
 * @param maximumPopulationRank - The highest population rank to display.
 * @returns A population-rank filter shared by circle and label layers.
 */
export function createPopulationRankFilter(
  maximumPopulationRank: number,
): PopulationRankFilter {
  const populationRankFilter: PopulationRankFilter = [
    '<=',
    ['get', 'populationRank'],
    maximumPopulationRank,
  ];

  return populationRankFilter;
}
