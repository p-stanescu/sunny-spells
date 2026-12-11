import { globalStyle, style } from '@vanilla-extract/css';
import {
  MOBILE_MEDIA_QUERY,
  WIDE_MEDIA_QUERY,
} from '../../global-styles/mediaQueries.ts';

export { homeHeading } from '../../global-styles/blocks/headings.css.ts';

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
      // Reach the page edge beyond the centred content's gutter.
      width: 'calc(100% + max(2rem, (100vw - 80rem) / 2))',
      aspectRatio: '5 / 2',
      borderRadius: '0 0 0 1.5rem',
    },
  },
});

export const header = style({
  // Structure
  display: 'grid',
  minWidth: 0,
  paddingTop: '2rem',
  paddingLeft: '1.5rem',
  paddingRight: '1.5rem',
  '@media': {
    [MOBILE_MEDIA_QUERY]: { paddingTop: '1rem' },
    [WIDE_MEDIA_QUERY]: {
      gridArea: 'intro',
      padding: 0,
      alignContent: 'center',
    },
  },
});

export const headerContent = style({
  // Skin
  fontSize: 'clamp(1rem, 4.5vw, 2.5rem)',
  lineHeight: 1.45,
  '@media': {
    [WIDE_MEDIA_QUERY]: { fontSize: 'clamp(1.25rem, 2vw, 1.75rem)' },
  },
});

globalStyle(`${headerContent} > *`, {
  margin: 0,
});

export const introOverlay = style({
  // Structure
  width: '100%',
  marginTop: '0.75rem',
});
