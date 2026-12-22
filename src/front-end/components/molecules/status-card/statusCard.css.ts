import { style } from '@vanilla-extract/css';

import {
  cornerRadius,
  primaryTextColor,
  secondaryTextColor,
} from '../../../global-styles/global.css.ts';

export const card = style({
  // Structure
  display: 'grid',
  alignContent: 'center',
  justifyItems: 'center',
  gap: 'clamp(2rem, 7vw, 3.5rem)',
  padding: 'clamp(2rem, 8vw, 5rem)',

  // Skin
  color: primaryTextColor,
  textAlign: 'center',
});

export const errorCard = style([
  card,
  {
    border: '0.1875rem dashed #243C3247',
    borderRadius: cornerRadius,
    backgroundColor: '#FCFCF8',
  },
]);

export const message = style({
  // Structure
  display: 'grid',
  justifyItems: 'center',
  gap: 'clamp(1.5rem, 5vw, 2.5rem)',

  // Skin
  textWrap: 'balance',
});

export const description = style({
  color: secondaryTextColor,
});

export const errorDescription = style([description, { maxWidth: '27ch' }]);
