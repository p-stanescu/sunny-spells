import { style } from '@vanilla-extract/css';

import nationalParkIcon from '../../../images/icons/adventure-ecology-forest-svgrepo-com.svg';
import mapPinIcon from '../../../images/icons/map-pin-svgrepo-com.svg';
import tentIcon from '../../../images/icons/tent-1-svgrepo-com.svg';

export const icon = style({
  // Structure
  display: 'grid',
  width: 'clamp(1.75rem, 7.5vw, 3rem)',
  '@container': {
    '(max-width: 7rem)': { width: 'clamp(1.75rem, 3.5vw, 2.25rem)' },
  },
  aspectRatio: '1',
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
