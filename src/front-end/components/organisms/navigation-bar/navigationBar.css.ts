import { style } from '@vanilla-extract/css';

import { cornerRadius } from '../../../global-styles/global.css.ts';
import { MOBILE_LANDSCAPE_MEDIA_QUERY } from '../../../global-styles/mediaQueries.ts';

export const navbar = style({
  // Structure
  position: 'sticky',
  bottom: 'max(1rem, env(safe-area-inset-bottom))',
  flexShrink: 0,
  zIndex: 1,
  viewTransitionName: 'navigation',
  containerType: 'inline-size',
  width: 'min(48rem, calc(100% - 1.5rem))',
  margin: 'auto auto 0',
  marginBottom: 'max(1rem, env(safe-area-inset-bottom))',

  // Skin
  backgroundColor: '#FDFDF8',
  border: '0.0625rem solid #DDE1D6',
  borderRadius: cornerRadius,

  '@media': {
    [MOBILE_LANDSCAPE_MEDIA_QUERY]: {
      order: -1,
      width: '4rem',
      height: 'calc((100dvh - 1.5rem) * 0.9025)',
      top: 'calc(0.75rem + (100dvh - 1.5rem) * 0.04875)',
      margin: 'calc(0.75rem + (100dvh - 1.5rem) * 0.04875) 0.5rem',
    },
  },
});

export const navigationList = style({
  // Structure
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  margin: 0,
  padding: 'clamp(0.25rem, 0.7cqi, 0.375rem) 0.25rem',

  // Skin
  listStyle: 'none',

  '@media': {
    [MOBILE_LANDSCAPE_MEDIA_QUERY]: {
      height: '100%',
      gridTemplateColumns: 'minmax(0, 1fr)',
      gridTemplateRows: 'repeat(3, 1fr)',
    },
  },
});
