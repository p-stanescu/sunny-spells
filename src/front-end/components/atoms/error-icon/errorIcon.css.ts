import { style } from '@vanilla-extract/css';

import { accentColor } from '../../../global-styles/global.css.ts';

export const icon = style({
  // Structure
  display: 'grid',
  placeItems: 'center',
  width: 'clamp(5rem, 18vw, 8rem)',
  height: 'clamp(5rem, 18vw, 8rem)',

  // Skin
  border: 'clamp(0.25rem, 0.8vw, 0.45rem) solid #243C3247',
  borderRadius: '50%',
  color: accentColor,
  fontSize: 'clamp(3rem, 10vw, 5rem)',
  fontWeight: 700,
});
