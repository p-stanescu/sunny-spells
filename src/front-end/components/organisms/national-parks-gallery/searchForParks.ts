import type { NationalParkSummary } from '../../../features/national-parks/nationalParkSummaries.ts';

export function searchForParks(
  query: string,
  parks: ReadonlyArray<NationalParkSummary>,
): ReadonlyArray<NationalParkSummary> {
  const normalisedQuery = query.trim().toLowerCase();

  const matchingParks = parks.filter((park) => {
    const normalisedName = park.name.toLowerCase();

    const isMatch = normalisedName.includes(normalisedQuery);

    return isMatch;
  });

  return matchingParks;
}
