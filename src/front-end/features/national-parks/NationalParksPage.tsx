import type { ReactNode } from 'react';

import { SearchField } from '../../components/atoms/search-field/SearchField.tsx';
import { Heading } from '../../components/atoms/typorgraphy/heading/heading.tsx';
import { NationalParkCard } from '../../components/molecules/national-park-card/NationalParkCard.tsx';
import { NationalParksTemplate } from '../../components/template/national-parks/NationalParksTemplate.tsx';

import * as styles from './nationalParksPage.css.ts';
import { useNationalParksGallerySearch } from './useNationalParksGallerySearch.ts';

export function NationalParksPage(): ReactNode {
  const { nationalParkSearchQuery, setNationalParkSearchQuery, matchingParks } =
    useNationalParksGallerySearch();

  return (
    <NationalParksTemplate>
      <header>
        <Heading headingSize="h1" className={styles.nationalParksHeading}>
          National Parks
        </Heading>
      </header>

      <section className={styles.gallery} aria-label="National park results">
        <SearchField
          label="Search parks"
          placeholder="Search national parks"
          value={nationalParkSearchQuery}
          onSearchQueryChange={setNationalParkSearchQuery}
        />

        {matchingParks.length > 0 ? (
          <ul className={styles.parkGrid}>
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
          <p className={styles.emptySearchState} role="status">
            No national parks match “{nationalParkSearchQuery}”. Try another
            search.
          </p>
        )}
      </section>
    </NationalParksTemplate>
  );
}
