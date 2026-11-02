import type { ReactNode } from 'react';

import { Heading } from '../../components/atoms/typorgraphy/heading/heading.tsx';
import { NationalParksGallery } from '../../components/organisms/national-parks-gallery/NationalParksGallery.tsx';

import * as styles from './nationalParksPage.css.ts';
import { nationalParkSummaries } from './nationalParkSummaries.ts';

export function NationalParksPage(): ReactNode {
  return (
    <main className={styles.nationalParksPage}>
      <header>
        <Heading headingSize="h1" className={styles.nationalParksHeading}>
          National Parks
        </Heading>
      </header>

      <NationalParksGallery parks={nationalParkSummaries} />
    </main>
  );
}
