import { style } from '@vanilla-extract/css';
import {
  navigationBottomClearance,
  navigationSideClearance,
} from '../app-layout/appLayout.css.ts';

export const layout = style({
  // Structure
  display: 'grid',
  gap: '1.5rem',
  width: 'calc(100% - 2rem)',
  maxWidth: '64rem',
  marginInline: 'auto',
  padding: 'clamp(2rem, 6vw, 4rem) 0 3rem',
  paddingBottom: `max(3rem, ${navigationBottomClearance})`,
  paddingLeft: navigationSideClearance,
});
