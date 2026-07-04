import { style } from '@vanilla-extract/css';

export const layout = style({
  minHeight: '100dvh',
  backgroundColor: '#F6F8EF',
});

export const content = style({
  minWidth: 0,
  paddingBottom: '9rem',
});

export const navigation = style({
  position: 'fixed',
  right: 0,
  bottom: 0,
  left: 0,
  zIndex: 10,
  backgroundColor: '#FFFFFF',
  boxShadow: '0 -2px 12px #37413C1F',
});

export const navigationList = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  margin: 0,
  padding: '1.25rem 0 max(1.25rem, env(safe-area-inset-bottom))',
  listStyle: 'none',
});

export const navigationItem = style({
  minWidth: 0,
});

export const navigationLink = style({
  display: 'grid',
  gridTemplateRows: '4rem auto',
  justifyItems: 'center',
  alignItems: 'end',
  gap: '0.5rem',
  padding: '0.75rem 0.5rem',
  color: '#68736D',
  textDecoration: 'none',
});

export const activeNavigationLink = style({
  color: '#243C32',
});

export const navigationIcon = style({
  display: 'grid',
  placeItems: 'center',
  width: '4rem',
  height: '4rem',
  fontSize: '4rem',
});

export const navigationLabel = style({
  alignSelf: 'end',
  fontSize: '2rem',
  lineHeight: 1.1,
  textAlign: 'center',
  fontWeight: 600,
});
