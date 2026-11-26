import type { NationalParkSummary } from '../../../features/national-parks/nationalParkSummaries.ts';

export function searchForParks(
  query: string,
  parks: ReadonlyArray<NationalParkSummary>,
): ReadonlyArray<NationalParkSummary> {
  const normalisedQuery = query.trim().toLowerCase();

  const matchingParks = parks.filter(({ name }) => {
    const normalisedName = name.toLowerCase();

    const isMatch = normalisedName.includes(normalisedQuery);

    return isMatch;
  });

  return matchingParks;
}
