import { style } from '@vanilla-extract/css';

import { MOBILE_MEDIA_QUERY } from '../../../global-styles/mediaQueries.ts';

export const content = style({
  display: 'grid',
  gridTemplateRows: 'auto',
  gap: '1.75rem',

  width: '100%',
  minHeight: 0,
  padding: '0 clamp(1rem, 4vw, 2rem) clamp(1rem, 3vw, 1.5rem)',
  '@media': {
    [MOBILE_MEDIA_QUERY]: { gap: '1rem', padding: '0 0.5rem 0.5rem' },
  },
});

export const summary = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'start',
  gap: '1rem',
});

export const location = style({
  display: 'grid',
  gap: '0.5rem',
  minWidth: 0,
});
