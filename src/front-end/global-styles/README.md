# Global Styles

This folder contains the shared styling foundations for the front-end application.

It follows an ITCSS-inspired structure, but is adapted for React and vanilla-extract. The purpose of this folder is to define global styling concepts such as theme values, resets, base element styles, utilities, and responsive helpers.

Component-specific styles should still live beside their components in the `components` folder.

## Folder structure

```txt
global-styles/
  settings/
  tools/
  generic/
  elements/
  utilities/
  global.css.ts
```

## Settings

The `settings` layer contains design tokens and theme-related values.

Use this layer for values such as:

```txt
colours
spacing
font sizes
font families
radii
breakpoints
z-index values
```

These values should be imported into component `.css.ts` files when needed.

Example:

```ts
import { vars } from '../../theme/theme.css';

export const root = style({
  background: vars.color.page.background,
  color: vars.color.page.text,
});
```

## Tools

The `tools` layer contains shared styling helpers.

Use this layer for things like:

```txt
media query helpers
responsive conditions
shared style functions
```

These should not output CSS directly unless they are used by another style file.

## Generic

The `generic` layer contains low-level reset and normalisation styles.

Use this layer for broad browser-level fixes such as:

```txt
box-sizing
body margin reset
image defaults
form element font inheritance
```

These styles should be imported once globally, usually through `global.css.ts` or the app entry file.

## Elements

The `elements` layer contains base styles for plain HTML elements.

Use this layer for selectors such as:

```txt
body
a
h1, h2, h3
p
button
input
```

This layer should only define broad element defaults. It should not contain component-specific styling.

## Utilities

The `utilities` layer contains reusable utility APIs, such as vanilla-extract Sprinkles.

Use this layer for constrained, reusable styling decisions such as:

```txt
spacing
display
alignment
responsive layout values
```

Components may import utilities when needed.

## global.css.ts

The `global.css.ts` file is the main global stylesheet entry point.

It should be used to compose global reset and base styles.

Example:

```ts
import { globalStyle } from '@vanilla-extract/css';
import { vars } from '../theme/theme.css';

globalStyle('body', {
  margin: 0,
  fontFamily: vars.font.body,
  background: vars.color.page.background,
  color: vars.color.page.text,
});
```

This file should be imported once near the app root.

## Relationship with component styles

Global styles define the shared design language.

Component styles apply that design language to specific UI components.

For example:

```txt
global-styles/
  settings/
    theme.css.ts

components/
  atoms/
    Button/
      Button.tsx
      Button.css.ts
```

A component `.css.ts` file may import theme variables, tools, or utilities from `global-styles`.

Example:

```ts
import { style } from '@vanilla-extract/css';
import { vars } from '../../../theme/theme.css';

export const root = style({
  background: vars.color.action.primary,
  color: vars.color.action.primaryText,
  borderRadius: vars.radius.md,
});
```

## What belongs here

Use `global-styles` for:

```txt
design tokens
theme values
CSS resets
base HTML element styles
shared responsive helpers
shared utility APIs
```

## What does not belong here

Do not place component-specific styles in this folder.

Avoid files like:

```txt
button.css.ts
card.css.ts
header.css.ts
```

Those should live beside their components:

```txt
components/
  atoms/
    Button/
      Button.tsx
      Button.css.ts
```

## Rule of thumb

If the style defines a shared rule for the whole app, it belongs in `global-styles`.

If the style defines how a specific component looks, it belongs beside that component.
