import { globalStyle, style } from '@vanilla-extract/css';
import resetMapViewIcon from '../../assets/icons/reset-map-view.svg';

import { MOBILE_MEDIA_QUERY } from '../../global-styles/mediaQueries.ts';

export const page = style({
  // Structure
  height: '100%',
});

export const map = style({
  // Structure
  height: '100%',
});

globalStyle(`${map} .maplibregl-ctrl-group button`, {
  // Structure
  width: '2.75rem',
  height: '2.75rem',
  '@media': {
    [MOBILE_MEDIA_QUERY]: { width: '1.75rem', height: '1.75rem' },
  },
});

globalStyle(`${map} .maplibregl-ctrl-group button .maplibregl-ctrl-icon`, {
  // Skin
  backgroundSize: '2.75rem 2.75rem',
  '@media': {
    [MOBILE_MEDIA_QUERY]: { backgroundSize: '1.25rem 1.25rem' },
  },
});

globalStyle(`${map} .maplibregl-ctrl-reset-view`, {
  // Structure
  display: 'grid',
  placeItems: 'center',
});

globalStyle(`${map} .maplibregl-ctrl-reset-view-icon`, {
  // Structure
  width: '1.25rem',
  height: '1.25rem',

  // Skin
  backgroundColor: '#333333',
  maskImage: `url("${resetMapViewIcon}")`,
  maskSize: 'contain',
  maskPosition: 'center',
  maskRepeat: 'no-repeat',
});
