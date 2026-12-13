import type { ReactNode } from 'react';

import { SearchField } from '../../components/atoms/search-field/SearchField.tsx';
import { Heading } from '../../components/atoms/typorgraphy/heading/heading.tsx';
import { NationalParkCard } from '../../components/molecules/national-park-card/NationalParkCard.tsx';
import { NationalParksTemplate } from '../../components/template/national-parks/NationalParksTemplate.tsx';

import { pageHeading } from '../../global-styles/global.css.ts';
import * as styles from './nationalParksPage.css.ts';
import { useNationalParksGallerySearch } from './useNationalParksGallerySearch.ts';

const maxQueryLengthInMessage = 50;

export function NationalParksPage(): ReactNode {
  const { nationalParkSearchQuery, setNationalParkSearchQuery, matchingParks } =
    useNationalParksGallerySearch();

  return (
    <NationalParksTemplate>
      <section className={styles.gallery} aria-label="National park results">
        <header className={styles.header}>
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
            {nationalParkSearchQuery.length > maxQueryLengthInMessage
              ? 'No national parks found. Try a shorter search.'
              : `No national parks match “${nationalParkSearchQuery}”. Try another search.`}
          </p>
        )}
      </section>
    </NationalParksTemplate>
  );
}
