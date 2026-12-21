import { globalStyle } from '@vanilla-extract/css';
import {
  MOBILE_LANDSCAPE,
  TABLET_LANDSCAPE,
} from '../../global-styles/mediaQueries.ts';

// MapLibre creates the controls, so target its classes inside this map only.
globalStyle(
  '#park-map :is(.maplibregl-ctrl-top-left, .maplibregl-ctrl-bottom-left)',
  { left: 'env(safe-area-inset-left)' },
);

globalStyle('#park-map .maplibregl-ctrl-bottom-left', {
  bottom: '10rem',
  '@media': {
    [`${MOBILE_LANDSCAPE}, ${TABLET_LANDSCAPE}`]: {
      bottom: 'env(safe-area-inset-bottom)',
    },
  },
});

globalStyle('#park-map .maplibregl-ctrl-group button', {
  width: '2.75rem',
  height: '2.75rem',
  '@container': {
    '(max-width: 600px)': { width: '1.75rem', height: '1.75rem' },
  },
});

globalStyle('#park-map .maplibregl-ctrl-icon', {
  backgroundSize: '2.75rem 2.75rem',
  '@container': {
    '(max-width: 600px)': { backgroundSize: '1.25rem 1.25rem' },
  },
});
