import type { FeatureCollection, Point } from 'geojson';

export const temperatures: FeatureCollection<Point> = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: {
        populationRank: 0,
        temperatureLabel: '15°C',
      },
      geometry: { type: 'Point', coordinates: [-0.67, 54.36] },
    },
  ],
};
