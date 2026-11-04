import { useState, type ReactNode } from 'react';

import type { NationalParkSummary } from '../../../features/national-parks/nationalParkSummaries.ts';
import { searchForParks } from '../../../features/national-parks/searchForParks.ts';
import { SearchField } from '../../atoms/search-field/SearchField.tsx';
import { NationalParkCard } from '../../molecules/national-park-card/NationalParkCard.tsx';

import * as styles from './nationalParksGallery.css.ts';

type NationalParksGalleryProps = Readonly<{
  parks: ReadonlyArray<NationalParkSummary>;
}>;

export function NationalParksGallery({
  parks,
}: NationalParksGalleryProps): ReactNode {
  const [nationalParkSearchQuery, setNationalParkSearchQuery] =
    useState<string>('');

  const filteredParks = searchForParks(nationalParkSearchQuery, parks);

  return (
    <section className={styles.gallery} aria-label="National park results">
      <SearchField
        label="Search parks"
        placeholder="Search national parks"
        value={nationalParkSearchQuery}
        onSearchQueryChange={setNationalParkSearchQuery}
      />

      {filteredParks.length > 0 ? (
        <ul className={styles.parkGrid}>
          {filteredParks.map((park) => (
            <li key={park.id}>
              <NationalParkCard
                name={park.name}
                description={park.description}
                imageSrc={park.imageSrc}
              />
            </li>
          ))}
        </ul>
      ) : (
        <p className={styles.emptySearchState} role="status">
          No national parks match “{nationalParkSearchQuery}”. Try another
          search.
        </p>
      )}
    </section>
  );
}
