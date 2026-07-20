import { style } from '@vanilla-extract/css';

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

export const weatherMarker = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.52rem',
  transform: 'translateY(-0.25rem)',
});

export const weatherMarkerPin = style({
  display: 'block',
  width: '3.05rem',
  height: '4.62rem',
  filter: 'drop-shadow(0 0.18rem 0.28rem rgba(20, 35, 30, 0.25))',
});

export const weatherMarkerTemperature = style({
  display: 'inline-flex',
  alignItems: 'baseline',
  gap: '0.05rem',
  padding: '0.44rem 0.75rem',
  borderRadius: '0.75rem',
  background: 'rgba(255, 255, 255, 0.96)',
  boxShadow: '0 0.16rem 0.42rem rgba(20, 35, 30, 0.24)',
  color: '#1f352d',
  fontFamily:
    'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  fontSize: '1.66rem',
  fontWeight: 700,
  lineHeight: 1,
  whiteSpace: 'nowrap',
});
