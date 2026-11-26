import { useState, type ReactNode } from 'react';

import { SearchField } from '../../atoms/search-field/SearchField.tsx';
import { NationalParkCard } from '../../molecules/national-park-card/NationalParkCard.tsx';
import { searchForParks } from './searchForParks.ts';
import type { NationalParksGalleryProps } from './types/nationalParksGalleryTypes.ts';

import * as styles from './nationalParksGallery.css.ts';

export function NationalParksGallery({
  parks,
}: NationalParksGalleryProps): ReactNode {
  const [nationalParkSearchQuery, setNationalParkSearchQuery] =
    useState<string>('');

  const searchForParksResults = searchForParks(nationalParkSearchQuery, parks);

  const parkCardsToDisplay = searchForParksResults.map(
    ({ id, name, description, imageSrc }) => (
      <li key={id}>
        <NationalParkCard
          name={name}
          description={description}
          imageSrc={imageSrc}
        />
      </li>
    ),
  );

  return (
    <section className={styles.gallery} aria-label="National park results">
      <SearchField
        label="Search parks"
        placeholder="Search national parks"
        value={nationalParkSearchQuery}
        onSearchQueryChange={setNationalParkSearchQuery}
      />

      {parkCardsToDisplay.length > 0 ? (
        <ul className={styles.parkGrid}>{parkCardsToDisplay}</ul>
      ) : (
        <p className={styles.emptySearchState} role="status">
          No national parks match “{nationalParkSearchQuery}”. Try another
          search.
        </p>
      )}
    </section>
  );
}
