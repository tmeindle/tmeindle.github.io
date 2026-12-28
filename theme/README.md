# ui-theme

`ui-theme` supplies the design tokens for `ui-components` and custom application styles. It publishes Sass variables,
typography mixins, named JavaScript exports and the CSS defaults that respond to color scheme and density. `ui-base`
provides structure and interaction independently of the theme.

## Set up an application

For styled components, import `ui-components/theme.css` once in the application entry point, before any component CSS.
It registers the library's cascade layers and loads the defaults. Importing a token in JavaScript adds no CSS.

```tsx
import 'ui-components/theme.css';
import { Button } from 'ui-components/Button';

export function SaveButton() {
  return <Button>Save changes</Button>;
}
```

A Base-only application loads `ui-base/layers.css`. For custom styles without the component libraries, import
`ui-theme/theme.css` once to load the defaults. Sass projects can compile `ui-theme/theme.scss` for the same rules. Both
entries supply only the theme layer.
[Stylesheet ordering and application overrides](docs/adr/0003-cascade-layer-order.md)

## Choose a scope

Set either attribute on the document element or a subtree. Each setting inherits independently. The document starts at
standard density and follows the system color preference. Remove `data-theme` from the document element to resume
following the system.

| Attribute      | Values                              | What changes                                            |
| -------------- | ----------------------------------- | ------------------------------------------------------- |
| `data-theme`   | `light`, `dark`                     | Colors, surface depth samples and native `color-scheme` |
| `data-density` | `condensed`, `standard`, `spacious` | Heights, sizes, spacing and type metrics                |

```html
<main data-theme="dark" data-density="condensed">
  <section>Transactions</section>
  <aside data-density="standard">Account summary</aside>
</main>
```

Both regions use dark colors. The summary resets text and geometry to standard. A medium button has a minimum height of
32px in the transactions section and 36px in the summary at a 16px root.

## Viewport breakpoints

The `breakpoints` export from `ui-theme/core` defines inclusive minimum widths in CSS pixels. The scale starts with
`mobile` at 0, `tablet` at 640 and `desktop` at 1024. These names describe the viewport width only. Density and theme
overrides leave the thresholds unchanged.

```tsx
import { useBreakpoint } from 'ui-base/hooks';
import { breakpoints } from 'ui-theme/core';

export function usePageSize() {
  const size = useBreakpoint(breakpoints);
  return { mobile: 10, tablet: 20, desktop: 30 }[size];
}
```

Sass exposes the same widths with `px` units for CSS queries.

```scss
@use 'sass:map';
@use 'ui-theme/src/variables/core';

@media (min-width: map.get(core.$Breakpoints, tablet)) {
  .results {
    grid-template-columns: repeat(2, 1fr);
  }
}
```

## Use tokens in a custom layout

Use a semantic step for a dimension and a control role for a shared purpose. This example uses the same inset and
surface as a panel. The references resolve where the element renders, including after a scope change.

```tsx
import { controlPanelInset, controlPanelSurface, typographyRoles } from 'ui-theme/controls';
import { colorTextPrimary } from 'ui-theme/colors';
import { spacingSm } from 'ui-theme/semantic';

export function Summary() {
  const style = {
    display: 'grid',
    gap: spacingSm,
    padding: controlPanelInset,
    background: controlPanelSurface,
    color: colorTextPrimary,
  };

  return (
    <section style={style}>
      <h2 style={typographyRoles.section}>Account summary</h2>
      <p style={typographyRoles.body}>Three pending transactions</p>
    </section>
  );
}
```

| Tier     | Use it for                       | Example                                                                         |
| -------- | -------------------------------- | ------------------------------------------------------------------------------- |
| Base     | A fixed value across presets     | `spacing16` from `ui-theme/core` is `1rem`                                      |
| Semantic | A scale step or color meaning    | `spacingMd` from `ui-theme/semantic` is `var(--ui-spacing-md)`                  |
| Controls | A purpose shared across families | `controlPanelInset` from `ui-theme/controls` is `var(--ui-control-panel-inset)` |

At each density boundary, the panel inset references `--ui-spacing-md`. Override that step on the boundary to change
every role that uses it. For a single panel, override `--ui-control-panel-inset` on the panel itself.
[Scope and override examples](docs/README.md#customizing-a-scope)

For Sass, import the matching module under `ui-theme/src/variables/`. For example, `controls.$ControlPanelInset` carries
the same reference as `controlPanelInset`. The [typography examples](docs/README.md#typography) show how to apply a
complete text style.

## Documentation

| Task                                                      | Guide                                                                                                                                                                                                         |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Choose a size, spacing step, minimum width or type role   | [Theme usage and scale tables](docs/README.md)                                                                                                                                                                |
| Pair text with a fill, style a status or choose a surface | [Color and surface guide](docs/theme-implementation.md)                                                                                                                                                       |
| Look up exact colors and action contrast ratios           | [Web UI Theme reference](docs/web_ui_theme_colors.md)                                                                                                                                                         |
| Style a component or landmark                             | [Family Sass aliases and instance overrides](https://github.com/tmeindle/AI-UI-1/blob/main/packages/ui-components/docs/adr/0002-theme-architecture.md)                                                        |
| Inspect a token in Storybook                              | [Reading the token stories](docs/README.md#reading-the-token-stories) · [Nested component scopes](https://github.com/tmeindle/AI-UI-1/blob/main/packages/ui-components/stories/theme/ThemeScopes.stories.tsx) |

## Design decisions

1. [Token ownership and scope](docs/adr/0001-theming-architecture.md) explains the three tiers and how CSS inheritance
   works across boundaries and portals.
2. [Generated TypeScript values](docs/adr/0002-generated-theme-variables-api.md) lists all seven modules and describes
   how the build derives their exports from Sass.
3. [Cascade layer order](docs/adr/0003-cascade-layer-order.md) covers stylesheet delivery and lazy component CSS.
4. [Density and typography](docs/adr/0004-density-and-typography.md) explains how type, geometry and control minimums
   scale together.
5. [Color and elevation](docs/adr/0005-color-and-elevation.md) explains palette generation, contrast and the five
   depths.

## Maintain the theme

Edit the [token definitions](src/tokens/) or
[palette settings](https://github.com/tmeindle/AI-UI-1/blob/main/packages/ui-theme/src/tokens/base/palette.json). The
[globals](src/globals/) emit the scoped properties. The [public Sass modules](src/variables/) supply the values and
references that the build exports to TypeScript.

From `packages/ui-theme`, run `npm run build` to regenerate the palette and TypeScript modules and compile ESM and CSS.
Run `npm test` for palette, export and Chromium catalogue checks. Use `npm run storybook` to inspect live values. For
the compiled styles and packed consumers, follow the
[component package checks](https://github.com/tmeindle/AI-UI-1/blob/main/packages/ui-components/docs/testing.md).
