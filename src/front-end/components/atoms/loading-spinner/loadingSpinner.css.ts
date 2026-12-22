import { keyframes, style } from '@vanilla-extract/css';

import { accentColor } from '../../../global-styles/global.css.ts';

const rotate = keyframes({
  to: {
    transform: 'rotate(360deg)',
  },
});

export const spinner = style({
  // Structure
  width: 'clamp(5rem, 18vw, 8rem)',
  height: 'clamp(5rem, 18vw, 8rem)',

  // Skin
  border: 'clamp(0.25rem, 0.8vw, 0.45rem) solid #243C321F',
  borderTopColor: accentColor,
  borderRadius: '50%',
  animation: `${rotate} 900ms linear infinite`,
});
