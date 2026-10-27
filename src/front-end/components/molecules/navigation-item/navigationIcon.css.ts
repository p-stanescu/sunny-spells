import { style } from '@vanilla-extract/css';

import nationalParkIcon from '../../../assets/icons/adventure-ecology-forest-svgrepo-com.svg';
import mapPinIcon from '../../../assets/icons/map-pin-svgrepo-com.svg';
import tentIcon from '../../../assets/icons/tent-1-svgrepo-com.svg';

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
