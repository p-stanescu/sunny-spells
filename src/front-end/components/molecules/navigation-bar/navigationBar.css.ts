import { style } from '@vanilla-extract/css';

import { MOBILE_LANDSCAPE_MEDIA_QUERY } from '../../../global-styles/tools/mediaQueries.ts';

import nationalParkIcon from '../../../assets/icons/adventure-ecology-forest-svgrepo-com.svg';
import mapPinIcon from '../../../assets/icons/map-pin-svgrepo-com.svg';
import tentIcon from '../../../assets/icons/tent-1-svgrepo-com.svg';

// Each layout owns its direct children: the list arranges links, and each link
// arranges its icon and label. Keep structure before skin within each rule.
export const navigation = style({
  // Structure
  position: 'fixed',
  right: 0,
  bottom: 0,
  left: 0,
  zIndex: 10,

  // Skin
  backgroundColor: '#FFFFFF',
  boxShadow: '0 -0.125rem 0.75rem #37413C1F',

  '@media': {
    [MOBILE_LANDSCAPE_MEDIA_QUERY]: {
      top: 0,
      right: 'auto',

      // Skin
      boxShadow: '0.125rem 0 0.75rem #37413C1F',
    },
  },
});

export const navigationList = style({
  // Structure
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  margin: 0,
  padding: '1.25rem 0 max(1.25rem, env(safe-area-inset-bottom))',

  // Skin
  listStyle: 'none',

  '@media': {
    '(max-width: 600px)': {
      padding: '0.25rem 0 calc(0.25rem + env(safe-area-inset-bottom))',
    },
    [MOBILE_LANDSCAPE_MEDIA_QUERY]: {
      height: '100%',
      gridTemplateColumns: '1fr',
      gridTemplateRows: 'repeat(3, 1fr)',
      padding: '0.5rem 0.5rem 0.5rem max(0.5rem, env(safe-area-inset-left))',
    },
  },
});

export const navigationItem = style({
  // Structure
  minWidth: 0,

  '@media': {
    [MOBILE_LANDSCAPE_MEDIA_QUERY]: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
  },

  // Skin: separators belong between neighbouring navigation items.
  selectors: {
    '&:not(:first-child)': {
      borderLeft: '0.0625rem solid #243C328B',
      '@media': {
        [MOBILE_LANDSCAPE_MEDIA_QUERY]: {
          borderLeft: 'none',
          borderTop: '0.0625rem solid #243C328B',
        },
      },
    },
  },
});

export const navigationLink = style({
  // Structure
  display: 'grid',
  gridTemplateRows: '4.8rem auto',
  justifyItems: 'center',
  alignItems: 'end',
  gap: '0.5rem',
  padding: '0.75rem 0.5rem',

  // Skin
  color: '#68736D',
  textDecoration: 'none',

  '@media': {
    '(max-width: 600px)': {
      gridTemplateRows: '2rem auto',
      gap: '0.25rem',
      padding: '0.5rem 0.25rem',
      minHeight: '4.5rem',
    },
    [MOBILE_LANDSCAPE_MEDIA_QUERY]: {
      gridTemplateRows: '1fr',
      alignItems: 'center',
    },
  },
});

export const activeNavigationLink = style({
  color: '#243C32',
});

export const navigationIcon = style({
  // Structure
  display: 'grid',
  placeItems: 'center',
  width: '4.8rem',
  height: '4.8rem',

  // Skin
  fontSize: '4.8rem',

  '@media': {
    '(max-width: 600px)': { width: '2rem', height: '2rem', fontSize: '2rem' },
    [MOBILE_LANDSCAPE_MEDIA_QUERY]: {
      width: '2rem',
      height: '2rem',
      fontSize: '2rem',
    },
  },
});

const navigationSvgIcon = style({
  // Structure
  width: '100%',
  height: '100%',

  // Skin
  backgroundColor: 'currentColor',
  maskPosition: 'center',
  maskRepeat: 'no-repeat',
  maskSize: 'contain',
});

export const homeNavigationIcon = style([
  navigationSvgIcon,
  {
    maskImage: `url("${tentIcon}")`,
  },
]);

export const mapNavigationIcon = style([
  navigationSvgIcon,
  {
    maskImage: `url("${mapPinIcon}")`,
  },
]);

export const nationalParkNavigationIcon = style([
  navigationSvgIcon,
  {
    maskImage: `url("${nationalParkIcon}")`,
  },
]);

export const navigationLabel = style({
  // Skin
  fontSize: '2.5rem',
  lineHeight: 1.1,
  textAlign: 'center',
  fontWeight: 600,

  '@media': {
    '(max-width: 600px)': { fontSize: '0.875rem', lineHeight: 1.25 },
    [MOBILE_LANDSCAPE_MEDIA_QUERY]: {
      display: 'none',
    },
  },
});
