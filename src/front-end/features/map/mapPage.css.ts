import { globalStyle, style } from '@vanilla-extract/css';
import resetMapViewIcon from '../../images/icons/reset-map-view.svg';

import {
  MOBILE_MEDIA_QUERY,
  MOBILE_LANDSCAPE_MEDIA_QUERY,
} from '../../global-styles/mediaQueries.ts';

export const mapPage = style({
  // Structure
  height: '100%',
  selectors: {
    'main&': { position: 'absolute', inset: 0 },
  },
});

globalStyle(`${mapPage} .maplibregl-ctrl-bottom-right`, {
  bottom: '10rem',
  '@media': {
    [MOBILE_LANDSCAPE_MEDIA_QUERY]: { bottom: 0 },
  },
});

globalStyle(`${mapPage} .maplibregl-ctrl-group button`, {
  // Structure
  width: '2.75rem',
  height: '2.75rem',
  '@media': {
    [MOBILE_MEDIA_QUERY]: { width: '1.75rem', height: '1.75rem' },
  },
});

globalStyle(`${mapPage} .maplibregl-ctrl-group button .maplibregl-ctrl-icon`, {
  // Skin
  backgroundSize: '2.75rem 2.75rem',
  '@media': {
    [MOBILE_MEDIA_QUERY]: { backgroundSize: '1.25rem 1.25rem' },
  },
});

globalStyle(`${mapPage} .maplibregl-ctrl-reset-view`, {
  // Structure
  display: 'grid',
  placeItems: 'center',
});

globalStyle(`${mapPage} .maplibregl-ctrl-reset-view-icon`, {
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
