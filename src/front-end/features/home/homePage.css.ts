import { style } from '@vanilla-extract/css';
import { largeNavbarSpace } from '../../components/template/app-layout/appLayout.css.ts';
import {
  HOME_BANNER_MEDIA_QUERY,
  WIDE_MEDIA_QUERY,
} from '../../global-styles/mediaQueries.ts';

const widePagePadding = '2rem';

export const homePageLayout = style({
  display: 'grid',
  gridTemplateRows: 'auto 1fr',

  '@media': {
    [WIDE_MEDIA_QUERY]: {
      paddingInline: widePagePadding,
      rowGap: '1.5rem',
      paddingBottom: '1rem',
    },
  },
});

export const homeIntroduction = style({
  display: 'grid',
  '@media': {
    [HOME_BANNER_MEDIA_QUERY]: { gridTemplateColumns: '3fr 2fr' },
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
      width: `calc(100% + ${widePagePadding} + ${largeNavbarSpace})`,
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
    [WIDE_MEDIA_QUERY]: { paddingInlineStart: 0 },
  },
});

export const introOverlay = style({
  // Structure
  width: '100%',
  marginTop: '0.75rem',
});
