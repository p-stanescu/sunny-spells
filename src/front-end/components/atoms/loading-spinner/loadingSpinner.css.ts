import { keyframes, style } from '@vanilla-extract/css';

import { accentColor } from '../../../global-styles/global.css.ts';

const spin = keyframes({ to: { rotate: '360deg' } });

export const spinner = style({
  // Structure
  width: 'clamp(5rem, 18vw, 8rem)',
  aspectRatio: '1',

  // Skin
  border: 'clamp(0.25rem, 0.8vw, 0.45rem) solid #243C321F',
  borderTopColor: accentColor,
  borderRadius: '50%',
  animation: `${spin} 900ms linear infinite`,
});
