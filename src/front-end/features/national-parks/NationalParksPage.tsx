import type { ReactNode } from 'react';

import { Heading } from '../../components/atoms/typorgraphy/heading/heading.tsx';
import { NationalParksGallery } from '../../components/organisms/national-parks-gallery/NationalParksGallery.tsx';

import * as styles from './nationalParksPage.css.ts';
import { nationalParkSummaries } from './nationalParkSummaries.ts';

export function NationalParksPage(): ReactNode {
  return (
    <main className={styles.page}>
      <div className={styles.pageContent}>
        <header>
          <Heading headingSize="h1" className={styles.heading}>
            National Parks
          </Heading>
        </header>

        <NationalParksGallery parks={nationalParkSummaries} />
      </div>
    </main>
  );
}
