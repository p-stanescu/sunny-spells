import { createFileRoute } from '@tanstack/react-router';

import { NationalParksPage } from '../features/national-parks/NationalParksPage.tsx';

export const Route = createFileRoute('/national-parks')({
  component: NationalParksPage,
});
