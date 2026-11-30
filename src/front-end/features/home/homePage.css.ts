import { globalStyle, style } from '@vanilla-extract/css';

export { homeHeading } from '../../global-styles/blocks/headings.css.ts';

export const bannerImage = style({
  // Structure
  width: '100%',
  aspectRatio: '4 / 1',
  objectFit: 'cover',
  objectPosition: 'center 55%',

  // Skin
  borderRadius: '0 0 0.25rem 0.25rem',
});

export const header = style({
  // Structure
  display: 'grid',
  minWidth: 0,
  paddingTop: '2rem',
  paddingLeft: '1.5rem',
  paddingRight: '1.5rem',
});

export const headerContent = style({
  // Skin
  fontSize: 'clamp(1.25rem, 4.5vw, 2.5rem)',
  lineHeight: 1.45,
});

globalStyle(`${headerContent} > *`, {
  margin: 0,
});

export const introOverlay = style({
  // Structure
  width: '100%',
  marginTop: '0.75rem',
});
