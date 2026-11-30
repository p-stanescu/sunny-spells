import type { Page } from '@playwright/test';
import type { MapState } from '../types/mapStateTypes.ts';

export async function readMapState(page: Page): Promise<MapState> {
  const readMapStateFromBrowser = (): MapState => {
    const map = globalThis.__mapPageE2EMap;

    if (map === undefined) {
      throw new Error('The MapLibre instance has not been captured');
    }

    const { layers } = map.getStyle();

    const configuredCityLayerIds = ['label_city', 'label_city_capital'];

    const cityLayerIds = configuredCityLayerIds.filter((layerId) => {
      const cityLayerExists = layers.some(({ id }) => {
        const layerIdMatches = id === layerId;

        return layerIdMatches;
      });

      return cityLayerExists;
    });

    const configuredTownLayerIds = ['label_town'];

    const townLayerIds = configuredTownLayerIds.filter((layerId) => {
      const townLayerExists = layers.some(({ id }) => {
        const layerIdMatches = id === layerId;

        return layerIdMatches;
      });

      return townLayerExists;
    });

    const temperatureLayers = layers.filter(({ id }) => {
      const isTemperatureLayer = id.startsWith('weather-points-');

      return isTemperatureLayer;
    });

    const temperatureLayerIds = temperatureLayers.map(({ id }) => id);

    const boundaryLayerIds = [
      'national-park-boundaries-fill',
      'national-park-boundaries-outline',
    ];

    const cityFeatureQuery = {
      layers: cityLayerIds,
    };

    const townFeatureQuery = {
      layers: townLayerIds,
    };

    const boundaryFeatureQuery = {
      layers: boundaryLayerIds,
    };

    const temperatureFeatureQuery = {
      layers: temperatureLayerIds,
    };

    const renderedCityFeatures = map.queryRenderedFeatures(cityFeatureQuery);

    const renderedTownFeatures = map.queryRenderedFeatures(townFeatureQuery);

    const renderedBoundaryFeatures =
      map.queryRenderedFeatures(boundaryFeatureQuery);

    const renderedTemperatureFeatures = map.queryRenderedFeatures(
      temperatureFeatureQuery,
    );

    const mapState: MapState = {
      zoom: map.getZoom(),
      renderedBoundaryFeatures,
      renderedTemperatureFeatures,
      renderedCityFeatures,
      renderedTownFeatures,
    };

    return mapState;
  };

  const mapState = await page.evaluate(readMapStateFromBrowser);

  return mapState;
}
