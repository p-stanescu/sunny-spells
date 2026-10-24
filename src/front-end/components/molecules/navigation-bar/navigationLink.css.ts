import { style } from '@vanilla-extract/css';

import { MOBILE_LANDSCAPE_MEDIA_QUERY } from '../../../global-styles/mediaQueries.ts';

import nationalParkIcon from '../../../assets/icons/adventure-ecology-forest-svgrepo-com.svg';
import mapPinIcon from '../../../assets/icons/map-pin-svgrepo-com.svg';
import tentIcon from '../../../assets/icons/tent-1-svgrepo-com.svg';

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
