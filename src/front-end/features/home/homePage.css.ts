import { style } from '@vanilla-extract/css';
import {
  MOBILE_MEDIA_QUERY,
  WIDE_MEDIA_QUERY,
} from '../../global-styles/mediaQueries.ts';

export { pageHeading as homeHeading } from '../../global-styles/global.css.ts';

export const bannerImage = style({
  // Structure
  width: '100%',
  aspectRatio: '4 / 1',
  objectFit: 'cover',
  objectPosition: 'center 55%',

  // Skin
  borderRadius: '0 0 0.25rem 0.25rem',
  '@media': {
    [MOBILE_MEDIA_QUERY]: { maxHeight: '12dvh' },
    [WIDE_MEDIA_QUERY]: {
      gridArea: 'banner',
      alignSelf: 'stretch',
      marginTop: '-1.5rem',
      // Extend across the centred content's gutter and the sidebar.
      width: 'calc(100% + 8.5rem + max(2rem, (100vw - 80rem - 8.5rem) / 2))',
      aspectRatio: '3 / 1',
      borderRadius: '0 0 0 1.5rem',
    },
  },
});

export const header = style({
  // Structure
  display: 'grid',
  minWidth: 0,
  paddingTop: '2rem',
  paddingInline: '1.5rem',
  '@media': {
    [MOBILE_MEDIA_QUERY]: { paddingTop: '1rem' },
    [WIDE_MEDIA_QUERY]: {
      gridArea: 'intro',
      padding: 0,
      alignContent: 'center',
    },
  },
});

export const introOverlay = style({
  // Structure
  width: '100%',
  marginTop: '0.75rem',
});
