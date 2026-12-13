import { style } from '@vanilla-extract/css';

import nationalParkIcon from '../../../images/icons/adventure-ecology-forest-svgrepo-com.svg';
import mapPinIcon from '../../../images/icons/map-pin-svgrepo-com.svg';
import tentIcon from '../../../images/icons/tent-1-svgrepo-com.svg';

const icon = style({
  // Structure
  width: 'clamp(1.75rem, 7.5vw, 3rem)',
  '@container': {
    '(max-width: 7rem)': { width: 'clamp(1.75rem, 3.5vw, 2.25rem)' },
  },
  aspectRatio: '1',

  // Skin
  backgroundColor: 'currentColor',
  maskPosition: 'center',
  maskRepeat: 'no-repeat',
  maskSize: 'contain',
  transform: 'scale(1.15)',
});

export const tent = style([icon, { maskImage: `url("${tentIcon}")` }]);
export const mapPin = style([icon, { maskImage: `url("${mapPinIcon}")` }]);
export const forest = style([
  icon,
  { maskImage: `url("${nationalParkIcon}")` },
]);
