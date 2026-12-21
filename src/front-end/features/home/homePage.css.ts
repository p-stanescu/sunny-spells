import { style } from '@vanilla-extract/css';
import { cornerRadius } from '../../global-styles/global.css.ts';
import {
  HOME_BANNER_MEDIA_QUERY,
  WIDE_MEDIA_QUERY,
} from '../../global-styles/mediaQueries.ts';

const shortLandscape = '(orientation: landscape) and (max-height: 30rem)';

export const homePageLayout = style({
  display: 'grid',
  gridColumn: '1 / -1',
  gridTemplateColumns: 'subgrid',
  gridTemplateRows: 'auto 1fr',
  '@media': {
    [WIDE_MEDIA_QUERY]: {
      paddingBottom: '1rem',
      rowGap: '1.5rem',
    },
  },
});

export const homeIntroduction = style({
  display: 'grid',
  gridColumn: '1 / -1',
  '@media': {
    [HOME_BANNER_MEDIA_QUERY]: {
      gridTemplateColumns: '55% 45%',
      minHeight: '18svh',
    },
    [shortLandscape]: { gridTemplateColumns: '50% 50%' },
  },
});

export const bannerImage = style({
  width: '100%',
  height: 'clamp(4rem, 22vmin, 9rem)',
  objectFit: 'cover',
  borderRadius: '0 0 0.25rem 0.25rem',
  '@media': {
    [HOME_BANNER_MEDIA_QUERY]: {
      order: 1,
      minHeight: '100%',
      borderRadius: `0 0 0 ${cornerRadius}`,
    },
  },
});

export const header = style({
  alignContent: 'center',
  paddingTop: 'clamp(0.5rem, 2vh, 1rem)',
  paddingInline: 'clamp(0.75rem, 3vh, 1.5rem)',
  textWrap: 'balance',
  '@media': {
    [WIDE_MEDIA_QUERY]: { paddingInlineStart: '2rem' },
  },
});

export const riverOverlay = style({
  display: 'block',
  width: 'min(100%, 34rem)',
  maxHeight: 'clamp(1.5rem, 6vh, 4.25rem)',
  objectFit: 'cover',
  marginTop: '0.25rem',
});
