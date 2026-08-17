import { globalStyle, style } from '@vanilla-extract/css';

import { MOBILE_LANDSCAPE_MEDIA_QUERY } from '../../global-styles/tools/mediaQueries.ts';

export const page = style({
  position: 'relative',
  width: '100%',
  height: 'calc(100dvh - 9rem)',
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
  width: '70px',
  height: '70px',
});

globalStyle(`${map} .maplibregl-ctrl-group button .maplibregl-ctrl-icon`, {
  backgroundSize: '70px 70px',
});

globalStyle(`${map} .maplibregl-ctrl-reset-view`, {
  display: 'grid',
  placeItems: 'center',
});

globalStyle(`${map} .maplibregl-ctrl-reset-view-icon`, {
  boxSizing: 'border-box',
  width: '30px',
  height: '30px',
  border: '5px solid #333333',
  backgroundColor: '#00000000',
});
