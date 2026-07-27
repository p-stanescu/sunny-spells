import { northYorkMoors } from '../../../../../back-end/application/geo-location-data/national-parks/northYorkMoors.ts';

const { boundary, id, name } = northYorkMoors;

if (boundary === undefined) {
  throw new Error('The North York Moors boundary fixture is unavailable');
}

export const mapBoundaryData = {
  id,
  name,
  boundary,
};

export const mapBoundaryCacheResponse = {
  cacheHit: true,
  data: {
    nationalParks: {
      northYorkMoors: mapBoundaryData,
    },
  },
};
