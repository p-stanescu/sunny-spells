import type { ReactNode } from 'react';

import { SearchField } from '../../components/atoms/search-field/SearchField.tsx';
import { Heading } from '../../components/atoms/typorgraphy/heading/heading.tsx';
import { NationalParkList } from './national-park-list/NationalParkList.tsx';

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

      <NationalParkList
        parks={matchingParks}
        shouldDisplayNationalParks={shouldDisplayNationalParks}
      />
    </main>
  );
}
