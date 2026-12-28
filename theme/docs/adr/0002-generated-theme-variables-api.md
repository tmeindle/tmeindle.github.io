# ADR-0002: Generated TypeScript theme values

Status: Draft

## Context

JavaScript, TypeScript and Sass callers need the same values. A palette inspector can display a fixed shade in any
scope. A React style can carry a variable reference before the browser knows the receiving scope. Both uses work in
native ESM, bundlers and server rendering.

## Decision

The public Sass modules are the source for all seven ESM modules. A Sass import such as
`@use 'ui-theme/src/variables/semantic'` exposes `semantic.$HeightMd`. The named import `heightMd` from
`ui-theme/semantic` carries the same string, `var(--ui-height-md)`. Both work without loading the stylesheet at import
time. The browser needs the [theme defaults](0003-cascade-layer-order.md) to resolve that reference.

The build first generates the [fixed palette](../../scripts/generate-palette.cjs) from the OKLCH scales.
[The variable generator](../../scripts/generate-theme-variables.cjs) loads each public `src/variables/_<family>.scss`
module with Sass. It enumerates public variables, including forwards, through `meta.module-variables`. Sass resolves
palette references and opacity in elevation samples and preserves CSS variable references. The generator converts
PascalCase Sass names to lower camel case. Each scalar token is a string containing a literal CSS value or a single
`var(--ui-…)` reference. Preset maps and selectors stay private to the theme.

The core module exposes `$Breakpoints` as a map of inclusive minimum viewport widths in CSS pixels. The generator checks
the `px` unit and exports the numeric values as a readonly `breakpoints` object. Its keys are `mobile`, `tablet` and
`desktop`. This lets CSS queries and [`useBreakpoint`](../../../ui-base/src/hooks/useBreakpoint/README.md) share the
same thresholds without a theme dependency in Base.

| Tier     | ESM entry             | Example                                                                                             |
| -------- | --------------------- | --------------------------------------------------------------------------------------------------- |
| Base     | `ui-theme/core`       | `spacing16` equals `1rem`                                                                           |
| Base     | `ui-theme/palette`    | `paletteNeutralWhite` equals `#ffffff`                                                              |
| Base     | `ui-theme/typography` | `fontSize14` equals `0.875rem`                                                                      |
| Base     | `ui-theme/elevation`  | `elevation0LightShadow` equals `none`                                                               |
| Semantic | `ui-theme/colors`     | `colorErrorText` references `--ui-color-error-text`                                                 |
| Semantic | `ui-theme/semantic`   | `heightMd`, `spacingMd`, `sizeMd` and `fontSizeSm` follow density. `surfaceLow` follows theme.      |
| Controls | `ui-theme/controls`   | `controlActionMinWidthMd`, `controlInputMinWidthMd` and `controlPanelSurface` reference shared uses |

The Sass barrel at `ui-theme/src/variables` forwards those modules. Use the individual modules for family bindings so a
styled family loads only its dependencies. The
[component checks](../../../ui-components/tests/package/verify-cascade-layers.mjs) reject palette loads through the Sass
barrel as well as direct palette imports. Styled colors come from `ui-theme/colors` or its Sass counterpart.

The semantic module exposes `fontSizeMd`, `lineHeightMd` and `letterSpacingMd` as a matched set, with the same naming
pattern at each step. The controls module exports shared size references such as `controlFontSizeBody`. The
[typography functions](../../src/tokens/controls/_typography.scss) return declaration maps for each text role and each
action and input size. The [Sass mixins](../README.md#typography) emit those declarations. The generator converts CSS
property names to camel case and exports the maps as the readonly `typographyRoles` object from `ui-theme/controls`. For
example, `typographyRoles.body` corresponds to `role(body)` and `typographyRoles.action.md` to `action(md)`. Both use
the same scoped references, including the role-specific size for body text and the semantic size for actions.

The `ui-theme` barrel re-exports all seven modules. The generator writes `src/generated/variables/`. TypeScript emits
JavaScript and declarations into `dist/variables-js/`. The barrel uses relative `.js` specifiers so native ESM resolves
emitted modules. Importing JavaScript injects no styles and reads no DOM.

## Consequences

Each [tier](0001-theming-architecture.md) has one authored source for its exports. Callers use references directly in
CSS. To inspect a resolved value, read the computed CSS property on the receiving element. Authors edit
[palette settings](../../src/tokens/base/palette.json) and other token definitions in Sass. The package build
regenerates the palette and TypeScript files. The `dev` watcher compiles TypeScript only.

## Validation

`npm run build` regenerates all modules and compiles ESM. The [export test](../../tests/exports.test.mjs) generates into
a temporary directory, loads every public entry and compares names and values with Sass. It verifies that base exports
are literals and control references use the control namespace without duplicating generic semantic scales.
[Browser tests](../../tests/catalogue/catalogue-contracts.browser.test.tsx) compare the computed properties of every
JavaScript typography role with its Sass mixin in each density.
[Catalogue tests](../../tests/catalogue/token-sources.browser.test.tsx) trace references in nested scopes. The
[packed consumer](../../../ui-components/tests/package/verify-package-artifacts.mjs) loads ESM, checks declarations and
checks the compiled stylesheet against the Sass theme entry.

## Alternatives considered

- Handwritten JS duplicates Sass and permits divergent values. Generation keeps parity testable.
- Reading declaration text directly avoids compiling Sass but leaves references inside elevation values unresolved.
  Evaluating the public modules gives native JavaScript callers the same fixed colors as stylesheet consumers.
- Resolving references during generation prevents changes in nested scopes. The browser resolves references at their
  declaration boundaries.
- A runtime JavaScript registry adds initialization and synchronization work. Static modules avoid that cost.
