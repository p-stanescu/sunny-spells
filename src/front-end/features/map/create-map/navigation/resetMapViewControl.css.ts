import { style } from '@vanilla-extract/css';
import resetMapViewIcon from '../../../../images/icons/reset-map-view.svg';

export const resetIcon = style({
  // Structure
  display: 'block',
  marginInline: 'auto',
  width: '1.25rem',
  height: '1.25rem',

  // Skin
  backgroundColor: '#333333',
  maskImage: `url("${resetMapViewIcon}")`,
  maskSize: 'contain',
  maskPosition: 'center',
  maskRepeat: 'no-repeat',
});
