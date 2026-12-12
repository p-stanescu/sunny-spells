import { style } from '@vanilla-extract/css';

import { secondaryTextColor } from '../../../global-styles/global.css.ts';

export const label = style({
  // Structure
  position: 'absolute',
  width: '0.0625rem',
  height: '0.0625rem',
  clip: 'rect(0 0 0 0)',
  whiteSpace: 'nowrap',
});

export const input = style({
  // Structure
  width: '100%',
  minHeight: '3rem',
  scrollMarginBlock: '0.25rem',
  padding: 'clamp(0.75rem, 2vw, 1rem) clamp(1rem, 2.5vw, 1.25rem)',

  // Skin
  border: '0.0625rem solid #757E7147',
  borderRadius: '1.75rem',
  backgroundColor: '#FFFEFA',
  boxShadow: '0 0.125rem 0.25rem #243C320A, 0 0.65rem 1.5rem #243C3214',

  color: '#243C32',
  '::placeholder': { color: secondaryTextColor, opacity: 1 },

  selectors: {
    '&:focus-visible': {
      // Skin
      outline: '0.1875rem solid #476756',
    },
  },
});
