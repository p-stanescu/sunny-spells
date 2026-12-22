import type { ReactNode } from 'react';

import { SearchField } from '../../components/atoms/search-field/SearchField.tsx';
import { Heading } from '../../components/atoms/typorgraphy/heading/heading.tsx';
import { NationalParkCard } from '../../components/molecules/national-park-card/NationalParkCard.tsx';

import { pageHeading } from '../../global-styles/global.css.ts';
import * as styles from './nationalParksPage.css.ts';
import { useNationalParksGallerySearch } from './useNationalParksGallerySearch.ts';

export function NationalParksPage(): ReactNode {
  const { nationalParkSearchQuery, setNationalParkSearchQuery, matchingParks } =
    useNationalParksGallerySearch();

  const shouldDisplayNationalParks = matchingParks.length > 0;

  return (
    <main className={styles.nationalParkLayout}>
      <header className={styles.nationalParkHeader}>
        <Heading headingSize="h1" className={pageHeading}>
          National Parks
        </Heading>
        <SearchField
          label="Search parks"
          placeholder="Search national parks"
          value={nationalParkSearchQuery}
          onSearchQueryChange={setNationalParkSearchQuery}
        />
      </header>

      {shouldDisplayNationalParks ? (
        <ul className={styles.nationalParkList}>
          {matchingParks.map(
            ({ id, name, description, imageSrc }, parkIndex) => {
              const isFirstPark = parkIndex === 0;

              return (
                <li key={id}>
                  <NationalParkCard
                    name={name}
                    description={description}
                    imageSrc={imageSrc}
                    loading={isFirstPark ? 'eager' : 'lazy'}
                    fetchPriority={isFirstPark ? 'high' : 'auto'}
                  />
                </li>
              );
            },
          )}
        </ul>
      ) : (
        <p role="status">No national parks found. Try another search.</p>
      )}
    </main>
  );
}
