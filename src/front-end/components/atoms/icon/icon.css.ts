import { style } from '@vanilla-extract/css';

import { MOBILE_LANDSCAPE_MEDIA_QUERY } from '../../../global-styles/mediaQueries.ts';

import nationalParkIcon from '../../../images/icons/adventure-ecology-forest-svgrepo-com.svg';
import mapPinIcon from '../../../images/icons/map-pin-svgrepo-com.svg';
import tentIcon from '../../../images/icons/tent-1-svgrepo-com.svg';

export const icon = style({
  // Structure
  display: 'grid',
  width: 'clamp(1.75rem, 8cqi, 3rem)',
  aspectRatio: '1',

  '@media': {
    [MOBILE_LANDSCAPE_MEDIA_QUERY]: {
      width: '2rem',
    },
  },
});

const svgIcon = style({
  // Skin
  backgroundColor: 'currentColor',
  maskPosition: 'center',
  maskRepeat: 'no-repeat',
  maskSize: 'contain',
  transform: 'scale(1.15)',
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
