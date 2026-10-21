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

## Checking a CSS refactor

Run `pnpm test:visual` before and after styling changes. It compares the current
Home, National Parks, splash, carousel, search, loading, and error presentations
against committed Chromium/macOS screenshots at desktop, mobile, narrow-mobile,
and landscape sizes. It also checks responsive navigation, content overflow,
keyboard focus, and carousel alignment. The pre-commit hook runs the complete
browser suite, including these checks and the existing map checks.

Run `pnpm test:e2e` for the complete browser suite, including the existing map
screenshots and interactions. Run `pnpm test:visual:production` to build the app
and check the same DOM screenshots against the production output. This command
supplies a local API URL intercepted by the fixtures, so it needs no backend or
deployment credentials.

Visual failures write expected, actual, and diff images under `test-results`.
During a behaviour-preserving CSS refactor, fix the regression instead of updating
the baseline. Use `pnpm test:visual:update` only for an intentional, reviewed visual
change, and inspect the resulting PNG changes. The new DOM comparisons allow no
differing pixels above a 0.1 per-pixel colour threshold, which tolerates small
image rasterisation differences observed on repeated runs. The existing map
tolerance is unchanged.

Weather and location are mocked, images are loaded before capture, and splash
timers are paused for its screenshot. The new tests fix the native main scrollbar
width at 15px with a transparent background to avoid macOS overlay-scrollbar
preferences changing the layout between runs. App overflow and gutter rules remain
active, but native scrollbar appearance is outside this coverage. Baselines depend on browser and operating
system rendering; these tests do not establish Safari, Firefox, or physical-device
coverage. A new platform needs its own reviewed baselines. Never automatically
accept new baselines as part of a normal test run.

### Existing layout issue captured before refactoring

At a viewport width of 601px, the fixed navigation overlaps the final Home
pagination by about 32px and the last National Parks card by about 45px, even
at maximum scroll. Two narrowly scoped `test.fail` assertions record this existing
behaviour in `responsive-layout.spec.ts`; ordinary screenshot comparisons also
protect its current appearance from further changes. Remove the expected-failure
annotations when fixing the layout. No production CSS was changed to create these
baselines.
