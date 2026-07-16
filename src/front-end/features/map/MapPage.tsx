import { useEffect, useRef } from 'react';

import maplibregl, { type ExpressionSpecification } from 'maplibre-gl';

import 'maplibre-gl/dist/maplibre-gl.css';
import { useWeatherDataCache } from '../home/nearby-parks/hooks/useWeatherDataCache.ts';
import * as styles from './mapPage.css.ts';

type MapLabelStyle = {
  minZoom?: number;
  maxZoom?: number;
  textSize?: ExpressionSpecification | number;
  iconSize?: ExpressionSpecification | number;
};

const MAP_LABEL_STYLES: Readonly<Record<string, MapLabelStyle>> = {
  label_other: {
    minZoom: 11,
    textSize: ['interpolate', ['linear'], ['zoom'], 11, 24, 14, 29, 17, 34],
  },

  label_village: {
    minZoom: 9,
    textSize: ['interpolate', ['linear'], ['zoom'], 9, 24, 12, 29, 16, 34],
  },

  label_town: {
    minZoom: 7,
    textSize: ['interpolate', ['linear'], ['zoom'], 7, 26, 11, 31, 16, 36],
  },

  label_city: {
    minZoom: 5,
    textSize: ['interpolate', ['linear'], ['zoom'], 5, 29, 9, 34, 14, 41],
  },

  label_city_capital: {
    minZoom: 5,
    textSize: ['interpolate', ['linear'], ['zoom'], 5, 31, 9, 36, 14, 43],
  },

  'highway-name-path': {
    minZoom: 12,
    textSize: [
      'interpolate',
      ['linear'],
      ['zoom'],
      12,
      20,
      14,
      24,
      16,
      28,
      18,
      32,
    ],
  },

  'highway-name-minor': {
    minZoom: 11,
    textSize: [
      'interpolate',
      ['linear'],
      ['zoom'],
      11,
      20,
      13,
      24,
      16,
      29,
      18,
      33,
    ],
  },

  'highway-name-major': {
    minZoom: 8,
    textSize: [
      'interpolate',
      ['linear'],
      ['zoom'],
      8,
      20,
      11,
      24,
      14,
      29,
      18,
      34,
    ],
  },

  poi_transit: {
    minZoom: 13,
    textSize: ['interpolate', ['linear'], ['zoom'], 13, 18, 16, 22, 19, 26],
    iconSize: ['interpolate', ['linear'], ['zoom'], 13, 1.4, 16, 1.7, 19, 2],
  },

  poi_r1: {
    minZoom: 14,
    textSize: ['interpolate', ['linear'], ['zoom'], 14, 18, 16, 22, 19, 26],
    iconSize: ['interpolate', ['linear'], ['zoom'], 14, 1.4, 16, 1.7, 19, 2],
  },

  poi_r7: {
    minZoom: 15,
    textSize: ['interpolate', ['linear'], ['zoom'], 15, 18, 17, 22, 19, 26],
    iconSize: ['interpolate', ['linear'], ['zoom'], 15, 1.4, 17, 1.7, 19, 2],
  },

  poi_r20: {
    minZoom: 16,
    textSize: ['interpolate', ['linear'], ['zoom'], 16, 18, 18, 22, 20, 26],
    iconSize: ['interpolate', ['linear'], ['zoom'], 16, 1.4, 18, 1.7, 20, 2],
  },
};

function applyMapLabelStyles(map: maplibregl.Map): void {
  Object.entries(MAP_LABEL_STYLES).forEach(([layerId, labelStyle]) => {
    if (!map.getLayer(layerId)) {
      return;
    }

    if (labelStyle.textSize !== undefined) {
      map.setLayoutProperty(layerId, 'text-size', labelStyle.textSize);
    }

    if (labelStyle.iconSize !== undefined) {
      map.setLayoutProperty(layerId, 'icon-size', labelStyle.iconSize);
    }

    map.setLayerZoomRange(
      layerId,
      labelStyle.minZoom ?? 0,
      labelStyle.maxZoom ?? 24,
    );
  });
}

export function MapPage() {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);

  const { data: weatherData } = useWeatherDataCache();

  useEffect(() => {
    const mapContainer = mapContainerRef.current;

    if (!mapContainer || mapRef.current) {
      return;
    }

    const map = new maplibregl.Map({
      container: mapContainer,
      style: 'https://tiles.openfreemap.org/styles/liberty',
      center: [-3.2, 55.2],
      zoom: 6,
    });

    map.on('load', () => {
      applyMapLabelStyles(map);
    });

    map.addControl(
      new maplibregl.NavigationControl({
        showCompass: false,
      }),
      'bottom-right',
    );

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;

    if (!map || !weatherData) {
      return;
    }

    const markers = Object.values(weatherData.nationalParks).flatMap((park) =>
      park.points.map((point) => {
        const popup = new maplibregl.Popup({
          offset: 24,
        }).setHTML(`
          <strong>${point.name}</strong>
          <br />
          ${park.name}
          <br />
          ${Math.round(point.weather.temperature.value)}°C
        `);

        return new maplibregl.Marker()
          .setLngLat([point.coordinate.lon, point.coordinate.lat])
          .setPopup(popup)
          .addTo(map);
      }),
    );

    return () => {
      markers.forEach((marker) => {
        marker.remove();
      });
    };
  }, [weatherData]);

  return (
    <main className={styles.page}>
      <div
        ref={mapContainerRef}
        className={styles.map}
        aria-label="Interactive map of UK national parks"
      />
    </main>
  );
}
