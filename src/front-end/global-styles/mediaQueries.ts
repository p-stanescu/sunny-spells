// Mobile portrait is the default. A keyboard can make a portrait viewport wider than tall.
export const MOBILE_LANDSCAPE =
  '(501px <= width < 960px) and (min-aspect-ratio: 8/5)';

// Shared tablet styles start at portrait width and continue on wider screens.
export const TABLET_PORTRAIT = '(min-width: 48rem)';

export const TABLET_LANDSCAPE =
  '(min-width: 960px) and (orientation: landscape)';
