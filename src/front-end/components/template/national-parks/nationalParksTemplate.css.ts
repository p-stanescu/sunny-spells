import { style } from '@vanilla-extract/css';
import { GALLERY_WIDE_MEDIA_QUERY } from '../../../global-styles/mediaQueries.ts';

export const layout = style({
  // Structure
  flexShrink: 0,
  width: 'calc(100% - 2rem)',
  maxWidth: '80rem',
  marginInline: 'auto',
  paddingTop: 'clamp(2rem, 6vw, 4rem)',
  paddingBottom: '1.25rem',
  '@media': {
    '(min-width: 768px)': {
      paddingBottom: '1.5rem',
      width: 'calc(100% - 4rem)',
    },
    [GALLERY_WIDE_MEDIA_QUERY]: {
      paddingTop: 'clamp(2rem, 4vw, 4rem)',
    },
  },
});
