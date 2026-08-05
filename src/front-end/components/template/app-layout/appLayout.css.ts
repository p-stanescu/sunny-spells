import { style } from '@vanilla-extract/css';

import nationalParkIcon from '../../../assets/icons/adventure-ecology-forest-svgrepo-com.svg';
import mapPinIcon from '../../../assets/icons/map-pin-svgrepo-com.svg';
import tentIcon from '../../../assets/icons/tent-1-svgrepo-com.svg';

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

  selectors: {
    '&:not(:first-child)': {
      borderLeft: '0.0625rem solid rgba(36, 60, 50, 0.544)',
    },
  },
});

export const navigationLink = style({
  display: 'grid',
  gridTemplateRows: '4.8rem auto',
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
  width: '4.8rem',
  height: '4.8rem',
  fontSize: '4.8rem',
});

const navigationSvgIcon = style({
  width: '100%',
  height: '100%',
  backgroundColor: 'currentColor',
  maskPosition: 'center',
  maskRepeat: 'no-repeat',
  maskSize: 'contain',
});

export const homeNavigationIcon = style([
  navigationSvgIcon,
  {
    maskImage: `url("${tentIcon}")`,
  },
]);

export const mapNavigationIcon = style([
  navigationSvgIcon,
  {
    maskImage: `url("${mapPinIcon}")`,
  },
]);

export const nationalParkNavigationIcon = style([
  navigationSvgIcon,
  {
    maskImage: `url("${nationalParkIcon}")`,
  },
]);

export const navigationLabel = style({
  fontSize: '2.5rem',
  lineHeight: 1.1,
  textAlign: 'center',
  fontWeight: 600,
});
