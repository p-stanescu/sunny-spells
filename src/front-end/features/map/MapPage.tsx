import { useEffect, useRef } from 'react';

import maplibregl from 'maplibre-gl';

import 'maplibre-gl/dist/maplibre-gl.css';
import { useWeatherDataCache } from '../home/nearby-parks/hooks/useWeatherDataCache.ts';
import * as styles from './mapPage.css.ts';
import { applyMapLabelStyles } from './utilities/applyMapLabelStyles.ts';
import { initializeNationalParkBoundaryLayers } from './utilities/initializeNationalParkBoundaryLayers.ts';
import { initializeWeatherPointLayers } from './utilities/initializeWeatherPointLayers.ts';
import { updateNationalParkBoundarySource } from './utilities/updateNationalParkBoundarySource.ts';
import { updateWeatherPointSource } from './utilities/updateWeatherPointSource.ts';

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
      initializeNationalParkBoundaryLayers(map);
      initializeWeatherPointLayers(map);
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

    if (map.isStyleLoaded()) {
      initializeNationalParkBoundaryLayers(map);
      updateNationalParkBoundarySource({
        source: map.getSource<maplibregl.GeoJSONSource>(
          'national-park-boundaries',
        ),
        weatherData,
      });
      initializeWeatherPointLayers(map);
      updateWeatherPointSource({
        source: map.getSource<maplibregl.GeoJSONSource>('weather-points'),
        weatherData,
      });
    } else {
      map.once('load', () => {
        initializeNationalParkBoundaryLayers(map);
        updateNationalParkBoundarySource({
          source: map.getSource<maplibregl.GeoJSONSource>(
            'national-park-boundaries',
          ),
          weatherData,
        });
        initializeWeatherPointLayers(map);
        updateWeatherPointSource({
          source: map.getSource<maplibregl.GeoJSONSource>('weather-points'),
          weatherData,
        });
      });
    }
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
