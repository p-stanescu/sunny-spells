import { pageHeight } from '../../components/template/appLayoutVariables.css.ts';
import { globalStyle, style } from '@vanilla-extract/css';
import resetMapViewIcon from '../../assets/icons/reset-map-view.svg';

import {
  MOBILE_MEDIA_QUERY,
  MOBILE_LANDSCAPE_MEDIA_QUERY,
} from '../../global-styles/mediaQueries.ts';

export const page = style({
  position: 'relative',
  width: '100%',
  height: pageHeight,
  minHeight: 0,

  '@media': {
    [MOBILE_LANDSCAPE_MEDIA_QUERY]: {
      height: '100dvh',
    },
  },
});

export const map = style({
  width: '100%',
  height: '100%',
});

globalStyle(`${map} .maplibregl-ctrl-group button`, {
  '@media': { [MOBILE_MEDIA_QUERY]: { width: '28.6px', height: '28.6px' } },
  width: '45.5px',
  height: '45.5px',
});

globalStyle(`${map} .maplibregl-ctrl-group button .maplibregl-ctrl-icon`, {
  backgroundSize: '45.5px 45.5px',
  '@media': { [MOBILE_MEDIA_QUERY]: { backgroundSize: '20.8px 20.8px' } },
});

globalStyle(`${map} .maplibregl-ctrl-reset-view`, {
  display: 'grid',
  placeItems: 'center',
});

globalStyle(`${map} .maplibregl-ctrl-reset-view-icon`, {
  boxSizing: 'border-box',
  width: '19.5px',
  height: '19.5px',
  backgroundColor: '#333333',
  maskImage: `url("${resetMapViewIcon}")`,
  maskSize: 'contain',
  maskPosition: 'center',
  maskRepeat: 'no-repeat',
});
