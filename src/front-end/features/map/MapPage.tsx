import { useEffect, useRef } from 'react';

import maplibregl, { type ExpressionSpecification } from 'maplibre-gl';

import type { GeoLocationWeatherData } from '../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import 'maplibre-gl/dist/maplibre-gl.css';
import { useWeatherDataCache } from '../home/nearby-parks/hooks/useWeatherDataCache.ts';
import * as styles from './mapPage.css.ts';

const NATIONAL_PARK_BOUNDARIES_SOURCE_ID = 'national-park-boundaries';

const NATIONAL_PARK_BOUNDARIES_FILL_LAYER_ID = 'national-park-boundaries-fill';

const NATIONAL_PARK_BOUNDARIES_OUTLINE_LAYER_ID =
  'national-park-boundaries-outline';

type MapLabelStyle = {
  minZoom?: number;
  maxZoom?: number;
  textSize?: ExpressionSpecification | number;
  iconSize?: ExpressionSpecification | number;
};

const MAP_LABEL_STYLES: Readonly<Record<string, MapLabelStyle>> = {
  label_other: {
    minZoom: 14,
    textSize: ['interpolate', ['linear'], ['zoom'], 14, 24, 17, 34],
  },

  label_village: {
    minZoom: 11,
    textSize: ['interpolate', ['linear'], ['zoom'], 11, 24, 14, 29, 17, 34],
  },

  label_town: {
    minZoom: 8,
    textSize: ['interpolate', ['linear'], ['zoom'], 8, 26, 12, 31, 16, 36],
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
    minZoom: 15,
    textSize: ['interpolate', ['linear'], ['zoom'], 15, 20, 17, 28, 19, 34],
  },

  'highway-name-minor': {
    minZoom: 13,
    textSize: ['interpolate', ['linear'], ['zoom'], 13, 20, 16, 29, 19, 34],
  },

  'highway-name-major': {
    minZoom: 9,
    textSize: [
      'interpolate',
      ['linear'],
      ['zoom'],
      9,
      20,
      13,
      24,
      16,
      29,
      19,
      34,
    ],
  },

  poi_transit: {
    minZoom: 15,
    textSize: ['interpolate', ['linear'], ['zoom'], 15, 18, 18, 24],
    iconSize: ['interpolate', ['linear'], ['zoom'], 15, 1.4, 18, 1.8],
  },

  poi_r1: {
    minZoom: 16,
    textSize: ['interpolate', ['linear'], ['zoom'], 16, 18, 19, 24],
    iconSize: ['interpolate', ['linear'], ['zoom'], 16, 1.4, 19, 1.8],
  },

  poi_r7: {
    minZoom: 17,
    textSize: ['interpolate', ['linear'], ['zoom'], 17, 18, 20, 24],
    iconSize: ['interpolate', ['linear'], ['zoom'], 17, 1.4, 20, 1.8],
  },

  poi_r20: {
    minZoom: 18,
    textSize: ['interpolate', ['linear'], ['zoom'], 18, 18, 21, 24],
    iconSize: ['interpolate', ['linear'], ['zoom'], 18, 1.4, 21, 1.8],
  },
};

type NationalParkBoundaryFeatureCollection = Readonly<{
  type: 'FeatureCollection';
  features: ReadonlyArray<{
    type: 'Feature';
    properties: {
      id: string;
      name: string;
    };
    geometry: NonNullable<
      GeoLocationWeatherData['nationalParks'][string]['boundary']
    >;
  }>;
}>;

type NationalParkWithBoundary =
  GeoLocationWeatherData['nationalParks'][string] & {
    boundary: NonNullable<
      GeoLocationWeatherData['nationalParks'][string]['boundary']
    >;
  };

function hasBoundary(
  park: GeoLocationWeatherData['nationalParks'][string],
): park is NationalParkWithBoundary {
  return park.boundary !== undefined;
}

function createNationalParkBoundaryFeatureCollection(
  weatherData: GeoLocationWeatherData,
): NationalParkBoundaryFeatureCollection {
  return {
    type: 'FeatureCollection',
    features: Object.values(weatherData.nationalParks)
      .filter((park) => park.id === 'north-york-moors')
      .filter(hasBoundary)
      .map((park) => ({
        type: 'Feature',
        properties: {
          id: park.id,
          name: park.name,
        },
        geometry: park.boundary,
      })),
  };
}

function createEmptyNationalParkBoundaryFeatureCollection(): NationalParkBoundaryFeatureCollection {
  return {
    type: 'FeatureCollection',
    features: [],
  };
}

function initializeNationalParkBoundaryLayers(map: maplibregl.Map): void {
  if (map.getSource(NATIONAL_PARK_BOUNDARIES_SOURCE_ID)) {
    return;
  }

  map.addSource(NATIONAL_PARK_BOUNDARIES_SOURCE_ID, {
    type: 'geojson',
    data: createEmptyNationalParkBoundaryFeatureCollection(),
  });

  map.addLayer({
    id: NATIONAL_PARK_BOUNDARIES_FILL_LAYER_ID,
    type: 'fill',
    source: NATIONAL_PARK_BOUNDARIES_SOURCE_ID,
    paint: {
      'fill-color': '#6f8f63',
      'fill-opacity': 0.18,
    },
  });

  map.addLayer({
    id: NATIONAL_PARK_BOUNDARIES_OUTLINE_LAYER_ID,
    type: 'line',
    source: NATIONAL_PARK_BOUNDARIES_SOURCE_ID,
    paint: {
      'line-color': '#1f5f2a',
      'line-opacity': 1,
      'line-width': ['interpolate', ['linear'], ['zoom'], 5, 3, 10, 5],
    },
    layout: {
      'line-cap': 'round',
      'line-join': 'round',
    },
  });
}

function updateNationalParkBoundarySource({
  map,
  weatherData,
}: {
  map: maplibregl.Map;
  weatherData: GeoLocationWeatherData;
}): void {
  const boundaryFeatureCollection =
    createNationalParkBoundaryFeatureCollection(weatherData);

  const source = map.getSource(NATIONAL_PARK_BOUNDARIES_SOURCE_ID) as
    | maplibregl.GeoJSONSource
    | undefined;

  if (!source) {
    return;
  }

  source.setData(boundaryFeatureCollection);
}

function createWeatherMarkerElement(temperature: number): HTMLElement {
  const markerElement = document.createElement('div');
  markerElement.className = styles.weatherMarker;

  const pinElement = document.createElementNS(
    'http://www.w3.org/2000/svg',
    'svg',
  );
  pinElement.setAttribute('class', styles.weatherMarkerPin);
  pinElement.setAttribute('viewBox', '0 0 27 41');
  pinElement.setAttribute('aria-hidden', 'true');

  const pinPathElement = document.createElementNS(
    'http://www.w3.org/2000/svg',
    'path',
  );
  pinPathElement.setAttribute(
    'd',
    'M13.5 0C6.04 0 0 6.04 0 13.5c0 10.13 13.5 27.5 13.5 27.5S27 23.63 27 13.5C27 6.04 20.96 0 13.5 0Z',
  );
  pinPathElement.setAttribute('fill', '#35a6c8');
  pinPathElement.setAttribute('stroke', '#ffffff');
  pinPathElement.setAttribute('stroke-width', '3');

  const pinDotElement = document.createElementNS(
    'http://www.w3.org/2000/svg',
    'circle',
  );
  pinDotElement.setAttribute('cx', '13.5');
  pinDotElement.setAttribute('cy', '13.5');
  pinDotElement.setAttribute('r', '4');
  pinDotElement.setAttribute('fill', '#ffffff');
  pinElement.append(pinPathElement, pinDotElement);

  const temperatureElement = document.createElement('div');
  temperatureElement.className = styles.weatherMarkerTemperature;

  const temperatureValueElement = document.createElement('span');
  temperatureValueElement.textContent = `${Math.round(temperature)}`;

  const temperatureUnitElement = document.createElement('strong');
  temperatureUnitElement.textContent = '°C';

  temperatureElement.append(temperatureValueElement, temperatureUnitElement);
  markerElement.append(pinElement, temperatureElement);

  return markerElement;
}

function applyMapLabelStyles(map: maplibregl.Map): void {
  Object.entries(MAP_LABEL_STYLES).forEach(([layerId, labelStyle]) => {
    if (!map.getLayer(layerId)) {
      return;
    }

    if (labelStyle.textSize !== undefined) {
      map.setLayoutProperty(layerId, 'text-size', labelStyle.textSize);
      map.setLayoutProperty(layerId, 'text-allow-overlap', false);
      map.setLayoutProperty(layerId, 'text-ignore-placement', false);
    }

    if (labelStyle.iconSize !== undefined) {
      map.setLayoutProperty(layerId, 'icon-size', labelStyle.iconSize);
      map.setLayoutProperty(layerId, 'icon-allow-overlap', false);
      map.setLayoutProperty(layerId, 'icon-ignore-placement', false);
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
      initializeNationalParkBoundaryLayers(map);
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
      updateNationalParkBoundarySource({ map, weatherData });
    } else {
      map.once('load', () => {
        initializeNationalParkBoundaryLayers(map);
        updateNationalParkBoundarySource({ map, weatherData });
      });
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

        return new maplibregl.Marker({
          anchor: 'bottom',
          element: createWeatherMarkerElement(point.weather.temperature.value),
        })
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
