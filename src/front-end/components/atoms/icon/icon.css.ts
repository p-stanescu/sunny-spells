import { style } from '@vanilla-extract/css';

import { MOBILE_LANDSCAPE_MEDIA_QUERY } from '../../../global-styles/mediaQueries.ts';

import nationalParkIcon from '../../../assets/icons/adventure-ecology-forest-svgrepo-com.svg';
import mapPinIcon from '../../../assets/icons/map-pin-svgrepo-com.svg';
import tentIcon from '../../../assets/icons/tent-1-svgrepo-com.svg';

export const icon = style({
  // Structure
  display: 'grid',
  width: 'clamp(2rem, 6vw, 4.75rem)',
  height: 'clamp(2rem, 6vw, 4.75rem)',

  '@media': {
    [MOBILE_LANDSCAPE_MEDIA_QUERY]: {
      width: '2rem',
      height: '2rem',
    },
  },
});

const svgIcon = style({
  // Structure
  width: '100%',
  height: '100%',

  // Skin
  backgroundColor: 'currentColor',
  maskPosition: 'center',
  maskRepeat: 'no-repeat',
  maskSize: 'contain',
});

export const tent = style([
  svgIcon,
  {
    maskImage: `url("${tentIcon}")`,
  },
]);

export const mapPin = style([
  svgIcon,
  {
    maskImage: `url("${mapPinIcon}")`,
  },
]);

export const forest = style([
  svgIcon,
  {
    maskImage: `url("${nationalParkIcon}")`,
  },
]);
