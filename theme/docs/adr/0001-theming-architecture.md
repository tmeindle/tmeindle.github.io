# ADR-0001: Token ownership and scope

Status: Draft

## Context

A custom layout and a styled component need to agree on dimensions and colors. A nested workspace can change either
setting while a menu opens outside its DOM subtree. Shared defaults need a clear owner so that loading a component or
changing a local value leaves unrelated instances alone.

## Decision

`ui-theme` owns three tiers. The tiers describe what a value means. The color scheme and density determine which values
apply in a scope.

| Tier     | Source                                 | Responsibility                                              | Example                                                     |
| -------- | -------------------------------------- | ----------------------------------------------------------- | ----------------------------------------------------------- |
| Base     | [base](../../src/tokens/base/)         | Fixed values with no CSS properties                         | `$Sizing36` equals `2.25rem`                                |
| Semantic | [semantic](../../src/tokens/semantic/) | Named sizes, color meanings and depths for the active scope | `$HeightMd` selects `$Sizing32`, `$Sizing36` or `$Sizing44` |
| Controls | [controls](../../src/tokens/controls/) | Shared uses of semantic values                              | `$ControlPanelInset` always references `$SpacingMd`         |

Base values are Sass and JavaScript literals. They include numeric dimensions, swatches, type samples, motion values and
both color schemes' numbered elevations. They have no runtime properties. A fixed `rem` value still scales with the
reader's root font size. Presets leave that size alone.

The [control layout map](../../src/tokens/controls/_layout.scss) names shared purposes such as panel insets, inline
padding, cell spacing and body text. Each role keeps one semantic reference across all presets. A role earns its own
property when several families share a purpose or the application needs a distinct policy. Generic height, spacing and
text steps have one public name in the semantic tier. Family details stay in private `variables.scss` files.

`src/globals` emits the shared CSS in `ui-base.tokens.theme`. `src/variables` exposes Sass values and references for
[ESM generation](0002-generated-theme-variables-api.md). The token definitions and public variables emit no CSS.

### Scope boundaries

A document or subtree may select two independent settings. Omission inherits the surrounding value.

| Attribute      | Choices                             | Document default  | Effect                                                              |
| -------------- | ----------------------------------- | ----------------- | ------------------------------------------------------------------- |
| `data-theme`   | `light`, `dark`                     | System preference | Color, native `color-scheme`, elevation and control surfaces        |
| `data-density` | `condensed`, `standard`, `spacious` | `standard`        | Type metrics, heights, dimensions, padding, gaps and content insets |

The [root defaults](../../src/globals/_semantic.scss) declare radii, border and focus widths, motion, opacity, font
families, weights, uppercase tracking and the shared control radii. These properties inherit across both settings.

The [density boundary](../../src/globals/_density.scss) sets [geometry and type metrics](0004-density-and-typography.md)
and binds the layout and text roles there. An explicit `standard` restores both scales. The
[color boundary](../../src/globals/_colors.scss) selects [colors and elevations](0005-color-and-elevation.md) and binds
the surface roles. The browser reevaluates the system preference for the root whenever `data-theme` is absent. Explicit
boundaries set the matching native scheme for descendant controls and scrollbars.

### Where overrides take effect

CSS resolves a custom property on its declaring element before inheritance. Consider a standard workspace with
`--ui-control-panel-inset: var(--ui-spacing-md)`. At a 16px root, the panel inset resolves to 16px.

- Setting `--ui-spacing-md: 1.25rem` on the workspace changes both the step and the inset to 20px.
- Setting it only on a descendant changes direct uses of the step there. The inherited panel inset still resolves to
  16px. Set `--ui-control-panel-inset` on that descendant to change the inset locally.
- A nested density boundary declares its own layout and type values. A nested color boundary declares its own colors and
  surfaces. Each leaves the other setting available through inheritance.

The same rule applies to a popover shadow and its semantic depth, and to a control radius and its root declaration. The
[cascade contract](0003-cascade-layer-order.md) determines which declaration wins on a given element.

### Component and portal ownership

[Styled families](../../../ui-components/docs/adr/0002-theme-architecture.md) use private Sass aliases to place
references on the receiving elements. Base styles own structure and interaction independently of the theme.

A portal inherits from its DOM destination.
[MenuButton](../../../ui-components/src/components/MenuButton/MenuButton.tsx) uses a
[generated scope host](../../../ui-base/src/internal/dom/useScopedPortalTarget/docs/adr/0001-scoped-body-portal-target.md)
that copies the owner's computed custom properties, direction and native color scheme. The host synchronizes changes
while content is open. An explicit target supplies its own scope. Place overrides on the target or an ancestor that
supplies those values.

## Consequences

A base change requires a build. Attribute changes and CSS overrides update mounted elements. Shared roles give
applications one place to tune related families. A family can use a fixed dimension for an invariant such as a popup
arrow and keep its other geometry responsive to density.

## Validation

The [catalogue](../../tests/catalogue/catalogue-contracts.browser.test.tsx) checks local overrides, nested resets and
the distinction between an inherited role and a direct reference.
[Source tracing](../../tests/catalogue/token-sources.browser.test.tsx) checks the mapping in all six theme and density
combinations. The
[component checks](../../../ui-components/tests/integration/theme/scoped-component-colors.browser.test.tsx) exercise
mounted controls and explicit targets. The
[MenuButton suite](../../../ui-components/src/components/MenuButton/tests/MenuButton.theme.browser.test.tsx) checks
generated hosts. The [layer check](../../../ui-components/tests/package/verify-cascade-layers.mjs) checks the emitted
property names and family boundaries.

## Alternatives considered

- A property for every component detail expands the global API and can capture a value on an ancestor. Shared roles keep
  instance decisions with each family.
- A JavaScript provider can pass mode choices through React portals. It requires a separate mechanism to synchronize CSS
  and native controls. Scoped CSS gives custom layouts and components the same inheritance rules, with a bridge for
  detached content.
