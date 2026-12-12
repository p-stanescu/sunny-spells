import { style } from '@vanilla-extract/css';
import {
  HOME_BANNER_MEDIA_QUERY,
  MOBILE_MEDIA_QUERY,
  WIDE_MEDIA_QUERY,
} from '../../global-styles/mediaQueries.ts';

export { pageHeading as homeHeading } from '../../global-styles/global.css.ts';

export const bannerImage = style({
  // Structure
  width: '100%',
  // Scale from 80px at 375px wide to 192px at 768px wide.
  height: 'clamp(5rem, 28.5vw - 1.68rem, 12rem)',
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
      width: 'calc(100% + 8.5rem)',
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
    [HOME_BANNER_MEDIA_QUERY]: {
      gridArea: 'intro',
      paddingBlock: '1.5rem',
      alignContent: 'center',
    },
    [WIDE_MEDIA_QUERY]: { padding: '1.5rem 1.5rem 0 0' },
  },
});

export const introOverlay = style({
  // Structure
  width: '100%',
  marginTop: '0.75rem',
});
