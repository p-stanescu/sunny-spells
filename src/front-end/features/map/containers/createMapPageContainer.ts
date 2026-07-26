import {
  createElement,
  type ComponentType,
  type FunctionComponent,
  type ReactElement,
} from 'react';

import * as styles from './mapPageContainer.css.ts';

type MapPageContainerDependencies = {
  MapContainer: ComponentType;
};

/**
 * Creates the page container from its map-container dependency.
 *
 * @param dependencies - The child map container to place in the page layout.
 * @returns A page container component with return type `ReactElement`.
 */
export function createMapPageContainer({
  MapContainer,
}: MapPageContainerDependencies): FunctionComponent {
  /**
   * Renders the map container within the map page layout.
   *
   * @returns A `ReactElement` containing the map page and its child container.
   */
  const MapPageContainer = (): ReactElement => {
    const mapContainer = createElement(MapContainer);

    const mapPage = createElement(
      'main',
      {
        className: styles.page,
      },
      mapContainer,
    );

    return mapPage;
  };

  return MapPageContainer;
}
