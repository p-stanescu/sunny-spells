import type { ReactElement } from 'react';
import * as styles from './mapPage.css.ts';
import { useMapViewModel } from './presentation/hooks/useMapViewModel.ts';
import { useDisplayNationalParkBoundaries } from './national-park-boundary/useDisplayNationalParkBoundaries.ts';
import { useDisplayTemperaturePoints } from './temperature-points/useDisplayTemperaturePoints.ts';

export function MapPage(): ReactElement {
  const { initializedMap, mapContainerRef } = useMapViewModel();

  useDisplayNationalParkBoundaries(initializedMap);

  useDisplayTemperaturePoints(initializedMap);

  const mapPage = (
    <main className={styles.page}>
      <div
        ref={mapContainerRef}
        className={styles.map}
        aria-label="Interactive map of UK national parks"
      />
    </main>
  );

  return mapPage;
}
