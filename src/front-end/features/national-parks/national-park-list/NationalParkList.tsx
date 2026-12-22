import type { ReactNode } from 'react';

import { NationalParkCard } from '../national-park-card/NationalParkCard.tsx';
import type { NationalParkListProps } from './types/nationalParkListTypes.ts';

import * as styles from './nationalParkList.css.ts';

export function NationalParkList({
  parks,
  shouldDisplayNationalParks,
}: NationalParkListProps): ReactNode {
  if (shouldDisplayNationalParks === false) {
    return <p role="status">No national parks found. Try another search.</p>;
  }

  return (
    <ul className={styles.nationalParkList}>
      {parks.map((park, index) => {
        const isFirstPark = index === 0;

        return (
          <li key={park.id}>
            <NationalParkCard
              park={park}
              loading={isFirstPark ? 'eager' : 'lazy'}
              fetchPriority={isFirstPark ? 'high' : 'auto'}
            />
          </li>
        );
      })}
    </ul>
  );
}
