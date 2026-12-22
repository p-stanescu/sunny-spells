import { style } from '@vanilla-extract/css';

import {
  cornerRadius,
  pillRadius,
  primaryTextColor,
  secondaryTextColor,
} from '../../../global-styles/global.css.ts';

export const navigationLink = style({
  // Structure
  flex: 1,
  containerType: 'inline-size',
  display: 'grid',
  alignContent: 'center',
  justifyItems: 'center',
  gap: 'clamp(0.25rem, 1vw, 0.5rem)',
  paddingBlock: '0.25rem',

  // Skin
  color: secondaryTextColor,
  textDecoration: 'none',
  borderRadius: cornerRadius,
  ':focus-visible': {
    outline: '0.1875rem solid',
    outlineOffset: '0.125rem',
  },
  selectors: {
    '&[aria-current="page"]': { color: primaryTextColor },
  },
});

export const iconSurface = style({
  display: 'grid',
  placeItems: 'center',
  padding: 'clamp(0.25rem, 1vw, 0.375rem)',
  '@container': {
    '(width > 7rem)': {
      width: 'clamp(4.5rem, 17vw, 9rem)',
      padding: '0.25rem',
    },
  },
  borderRadius: pillRadius,
  selectors: {
    '[aria-current="page"] &': { backgroundColor: '#DEE6D8' },
  },
});
