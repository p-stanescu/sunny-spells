import { style } from '@vanilla-extract/css';

import { MOBILE_MEDIA_QUERY } from '../../../global-styles/mediaQueries.ts';

export const content = style({
  padding: '0 clamp(1rem, 4vw, 2rem) clamp(1rem, 3vw, 1.5rem)',
  '@media': {
    [MOBILE_MEDIA_QUERY]: { padding: '0 0.5rem 0.5rem' },
  },
});

export const summary = style({
  // Structure
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'start',
  gap: '1rem',

  // Skin
  fontSize: 'clamp(1.25rem, 4.5vw, 2.5rem)',
  fontWeight: 400,
});

export const location = style({
  display: 'grid',
  gap: '0.5rem',
  minWidth: 0,
});
