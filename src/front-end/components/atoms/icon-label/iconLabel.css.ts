import { style } from '@vanilla-extract/css';

import { labelText } from '../../../global-styles/global.css.ts';

export const iconLabel = style([
  labelText,
  {
    textAlign: 'center',
    '@container': {
      '(max-width: 5rem)': {
        display: 'none',
      },
    },
  },
]);
