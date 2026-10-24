import { style } from '@vanilla-extract/css';

import {
  MOBILE_MEDIA_QUERY,
  MOBILE_LANDSCAPE_MEDIA_QUERY,
} from '../../../global-styles/mediaQueries.ts';

import nationalParkIcon from '../../../assets/icons/adventure-ecology-forest-svgrepo-com.svg';
import mapPinIcon from '../../../assets/icons/map-pin-svgrepo-com.svg';
import tentIcon from '../../../assets/icons/tent-1-svgrepo-com.svg';

export const navigationIcon = style({
  // Structure
  display: 'grid',
  placeItems: 'center',
  width: '4.8rem',
  height: '4.8rem',

  // Skin
  fontSize: '4.8rem',

  '@media': {
    [MOBILE_MEDIA_QUERY]: { width: '2rem', height: '2rem', fontSize: '2rem' },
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
