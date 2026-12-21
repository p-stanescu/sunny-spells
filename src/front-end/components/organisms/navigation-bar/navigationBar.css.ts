import { style } from '@vanilla-extract/css';

import { cornerRadius } from '../../../global-styles/global.css.ts';
import {
  MOBILE_LANDSCAPE,
  TABLET_LANDSCAPE,
} from '../../../global-styles/mediaQueries.ts';

export const navbar = style({
  // Composition
  position: 'fixed',
  inset: 'auto 0 0',
  display: 'flex',
  zIndex: 1,
  marginInline: '3%',
  marginBottom: 'max(1rem, env(safe-area-inset-bottom))',
  padding: '0.25rem',
  '@media': {
    [`${MOBILE_LANDSCAPE}, ${TABLET_LANDSCAPE}`]: {
      inset: '0 0.5rem 0 auto',
      margin: 'auto 0',
      flexDirection: 'column',
      width: '3.5rem',
      height: '16rem',
    },
    [TABLET_LANDSCAPE]: {
      right: '1rem',
      width: '6.5rem',
      height: 'clamp(384px, 100svh - 2rem, 24rem)',
    },
  },

  // Skin
  viewTransitionName: 'navigation',
  backgroundColor: '#FDFDF8',
  border: '0.0625rem solid #DDE1D6',
  borderRadius: cornerRadius,
});
