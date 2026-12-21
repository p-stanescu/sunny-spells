import { style } from '@vanilla-extract/css';

export const roomyCarousel = '(width > 600px)';
export const threeCards = '(min-width: 1024px) and (min-height: 600px)';

export const nearbyNationalParksContainer = style({
  display: 'grid',
  maxWidth: '62.8rem',
  paddingInline: '1.5rem',
  '@container': {
    [threeCards]: { maxWidth: 'none', paddingInline: '3.5rem' },
  },
});
