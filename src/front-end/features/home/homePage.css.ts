import { style } from '@vanilla-extract/css';
import {
  HOME_BANNER_MEDIA_QUERY,
  WIDE_MEDIA_QUERY,
} from '../../global-styles/mediaQueries.ts';

// Keep the heading and parks within a centred 80rem column.
export const homeGutter = 'max(2rem, 50% - 40rem)';

export const homePageLayout = style({
  display: 'grid',
  // The introduction fits its content and the parks fill the remaining height.
  gridTemplateRows: 'max-content 1fr',

  '@media': {
    [WIDE_MEDIA_QUERY]: {
      rowGap: '1.5rem',
      paddingBottom: '1rem',
    },
  },
});

export const homeIntroduction = style({
  display: 'grid',
  '@media': {
    [HOME_BANNER_MEDIA_QUERY]: { gridTemplateColumns: '3fr 2fr' },
    [WIDE_MEDIA_QUERY]: {
      gridTemplateColumns: `${homeGutter} 3fr 2fr ${homeGutter}`,
    },
  },
});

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
      minHeight: '100%',
      borderRadius: '0 0 0 1.5rem',
    },
    [WIDE_MEDIA_QUERY]: {
      // Fill the right gutter and extend behind the sidebar.
      gridColumn: 'span 2',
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
    [HOME_BANNER_MEDIA_QUERY]: { order: -1, alignContent: 'center' },
    [WIDE_MEDIA_QUERY]: { gridColumn: 2, paddingInlineStart: 0 },
  },
});

export const introOverlay = style({
  // Structure
  width: '100%',
  marginTop: '0.75rem',
});
