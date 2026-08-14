import { globalStyle, keyframes, style } from '@vanilla-extract/css';

export const page = style({
  position: 'relative',
  width: '100%',
  height: 'calc(100dvh - 9rem)',
  minHeight: 0,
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

const rotateBoundarySpinner = keyframes({
  to: {
    transform: 'rotate(360deg)',
  },
});

const boundaryMessage = style({
  position: 'absolute',
  left: '50%',
  zIndex: 1,
  transform: 'translateX(-50%)',
  borderRadius: '0.5rem',
  background: '#FFFFFFF0',
  boxShadow: '0 0.125rem 0.5rem #00000033',
  color: '#16351D',
  fontSize: '1rem',
  fontWeight: 600,
  lineHeight: 1.4,
  padding: '0.625rem 0.875rem',
});

export const boundaryStatus = style([
  boundaryMessage,
  {
    top: '1rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.625rem',
    selectors: {
      '&[hidden]': {
        display: 'none',
      },
    },
  },
]);

export const boundarySpinner = style({
  width: '1rem',
  height: '1rem',
  border: '0.1875rem solid #B9CBB7',
  borderTopColor: '#1F5F2A',
  borderRadius: '50%',
  animation: `${rotateBoundarySpinner} 0.8s linear infinite`,
});

export const boundaryError = style([
  boundaryMessage,
  {
    top: '1rem',
    margin: 0,
    color: '#7D1F1F',
    selectors: {
      '&[hidden]': {
        display: 'none',
      },
    },
  },
]);
