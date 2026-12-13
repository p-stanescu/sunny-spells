import { style } from '@vanilla-extract/css';
import {
  HOME_BANNER_MEDIA_QUERY,
  WIDE_MEDIA_QUERY,
} from '../../global-styles/mediaQueries.ts';

export const bannerImage = style({
  // Structure
  justifySelf: 'stretch',
  minWidth: 0,
  height: 'clamp(5rem, 25vw, 12rem)',
  objectFit: 'cover',

  // Skin
  borderRadius: '0 0 0.25rem 0.25rem',
  '@media': {
    [HOME_BANNER_MEDIA_QUERY]: {
      gridArea: 'banner',
      minHeight: '100%',
      borderRadius: '0 0 0 1.5rem',
    },
    [WIDE_MEDIA_QUERY]: {
      // Extend behind the sidebar.
      marginInlineEnd: '-8.5rem',
    },
  },
});

export const header = style({
  // Structure
  display: 'grid',
  padding: 'clamp(1rem, 4vw, 1.5rem) 1.5rem 0',
  textWrap: 'balance',
  '@media': {
    [HOME_BANNER_MEDIA_QUERY]: {
      gridArea: 'intro',
      alignContent: 'center',
    },
    [WIDE_MEDIA_QUERY]: { paddingInlineStart: 0 },
  },
});

export const introOverlay = style({
  // Structure
  width: '100%',
  marginTop: '0.75rem',
});
