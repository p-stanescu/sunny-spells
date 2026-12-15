import { style } from '@vanilla-extract/css';
import {
  cornerRadius,
  secondaryTextColor,
} from '../../global-styles/global.css.ts';

export const gallery = style({
  display: 'grid',
  maxWidth: '84rem',
  marginInline: 'auto',
  padding: 'clamp(1rem, 4vw, 2rem)',
  gap: 'clamp(1.5rem, 4vw, 3rem)',
});

export const header = style({
  display: 'grid',
  alignItems: 'center',
  gap: '1.5rem',
  '@media': {
    '(min-width: 768px)': { gridTemplateColumns: '1fr 1fr' },
  },
});

export const parkGrid = style({
  display: 'grid',
  gap: '1.25rem',
  margin: 0,
  padding: 0,
  listStyle: 'none',
  '@media': {
    '(min-width: 768px)': { gridTemplateColumns: '1fr 1fr', gap: '1.5rem' },
  },
});

export const emptySearchState = style({
  // Structure
  padding: '2rem 1.25rem',

  // Skin
  border: '0.0625rem dashed #AEB8B0',
  borderRadius: cornerRadius,
  color: secondaryTextColor,
  textAlign: 'center',
});
