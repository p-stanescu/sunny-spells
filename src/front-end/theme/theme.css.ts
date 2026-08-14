import { createTheme, createThemeContract } from '@vanilla-extract/css';

type hex = `#${string}`;
type rem = `${number}rem`;
type px = `${number}px`;

type SpaceValue = rem;
type FontSizeValue = rem;
type RadiusValue = px | rem;

/**
 * ThemeValues describe the actual values each theme must provide.
 */
type ThemeValues = {
  color: {
    page: {
      background: hex;
      text: hex;
    };

    surface: {
      background: hex;
      text: hex;
      border: hex;
    };

    action: {
      primary: hex;
      primaryText: hex;
    };

    text: {
      muted: hex;
    };

    feedback: {
      success: hex;
      warning: hex;
      error: hex;
    };
  };

  space: Record<'xs' | 'sm' | 'md' | 'lg' | 'xl', SpaceValue>;

  font: {
    body: string;
    heading: string;
  };

  fontSize: Record<'xs' | 'sm' | 'md' | 'lg' | 'xl', FontSizeValue>;

  radius: Record<'sm' | 'md' | 'lg', RadiusValue>;
};

/**
 * The theme contract defines the CSS variable structure.
 */
const themeContract = {
  color: {
    /**
     * Page-level colors.
     */
    page: {
      background: null,
      text: null,
    },

    /**
     * Surface colors.
     */
    surface: {
      background: null,
      text: null,
      border: null,
    },

    /**
     * Action colors.
     */
    action: {
      primary: null,
      primaryText: null,
    },

    /**
     * Text-specific colors.
     */
    text: {
      muted: null,
    },

    /**
     * Feedback colors.
     */
    feedback: {
      success: null,
      warning: null,
      error: null,
    },
  },

  /**
   * Spacing scale.
   */
  space: {
    xs: null,
    sm: null,
    md: null,
    lg: null,
    xl: null,
  },

  /**
   * Font families.
   */
  font: {
    body: null,
    heading: null,
  },

  /**
   * Font-size scale.
   */
  fontSize: {
    xs: null,
    sm: null,
    md: null,
    lg: null,
    xl: null,
  },

  /**
   * Border radius scale.
   */
  radius: {
    sm: null,
    md: null,
    lg: null,
  },
} as const;

export const vars = createThemeContract(themeContract);

/**
 * Shared values used by both light and dark themes.
 */
const sharedThemeValues = {
  space: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
  },

  font: {
    body: 'system-ui, sans-serif',
    heading: 'system-ui, sans-serif',
  },

  fontSize: {
    xs: '0.75rem',
    sm: '0.875rem',
    md: '1rem',
    lg: '1.25rem',
    xl: '1.5rem',
  },

  radius: {
    sm: '4px',
    md: '8px',
    lg: '16px',
  },
} satisfies Pick<ThemeValues, 'space' | 'font' | 'fontSize' | 'radius'>;

/**
 * Light theme values.
 */
const lightThemeValues = {
  ...sharedThemeValues,

  color: {
    page: {
      background: '#FFFFFF',
      text: '#111111',
    },

    surface: {
      background: '#F8F8F8',
      text: '#111111',
      border: '#E5E5E5',
    },

    action: {
      primary: '#7C3AED',
      primaryText: '#FFFFFF',
    },

    text: {
      muted: '#666666',
    },

    feedback: {
      success: '#15803D',
      warning: '#A16207',
      error: '#B91C1C',
    },
  },
} satisfies ThemeValues;

/**
 * Dark theme values.
 */
const darkThemeValues = {
  ...sharedThemeValues,

  color: {
    page: {
      background: '#0F0F12',
      text: '#F4F4F5',
    },

    surface: {
      background: '#18181B',
      text: '#F4F4F5',
      border: '#27272A',
    },

    action: {
      primary: '#8B5CF6',
      primaryText: '#FFFFFF',
    },

    text: {
      muted: '#A1A1AA',
    },

    feedback: {
      success: '#22C55E',
      warning: '#EAB308',
      error: '#EF4444',
    },
  },
} satisfies ThemeValues;

export const lightTheme = createTheme(vars, lightThemeValues);
export const darkTheme = createTheme(vars, darkThemeValues);
