import type { ReactNode } from 'react';

import { UnderConstructionIcon } from '../../components/atoms/under-construction-icon/UnderConstructionIcon.tsx';
import { ConstructionStatusCard } from '../../components/molecules/construction-status-card/ConstructionStatusCard.tsx';
import * as styles from './nationalParksPage.css.ts';

export function NationalParksPage(): ReactNode {
  return (
    <main className={styles.page}>
      <ConstructionStatusCard
        heading="Under construction"
        description="We're still working on some great content for you, please check again later."
        icon={<UnderConstructionIcon />}
      />
    </main>
  );
}
