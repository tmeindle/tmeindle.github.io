# ADR-0005: Color, contrast and elevation

Status: Draft

## Context

A status message needs readable text on a neutral background, a tint or a solid action. A menu needs a visible edge
against its host even when a shadow is hard to see. Both must work in a nested color scheme, including when the browser
supplies the colors of native controls.

## Decision

The [base palette](../../src/tokens/base/_palette.scss) supplies fixed swatches. The
[color boundary](../../src/globals/_colors.scss) selects semantic colors and depth samples together with native
`color-scheme`. The [color and surface guide](../theme-implementation.md) covers usage. The
[Web UI Theme reference](../../../../web_ui_theme_colors.md) gives the actual colors and contrast ratios.

### Palette and color selection

The [palette generator](../../scripts/generate-palette.cjs) uses the
[scale definitions](../../src/tokens/base/palette.json) to build Red, Coral, Amber, Gold, Lime, Green, Ocean, Sky,
Slate, Indigo, Violet, Rose and Neutral. Each has sixteen ordered steps, from the palest tint to the deepest shade.

```text
0  50  100  150  200  250  300  400  500  600  700  750  800  850  900  950
```

Steps 250 and 750 refine the transitions from 200 to 300 and from 700 to 800. Absolute white and black sit outside the
numbered scales. Each family has one exact anchor, marked by a dot in the palette catalogue. The build generates the
other fifteen shades in OKLCH using one of two profiles. Both profiles reduce chroma as needed to fit sRGB and share the
same [immutable Sass output](../../src/tokens/base/_palette.scss). The palette supplies fixed values to Sass and the
export generator.

The chromatic profile adjusts a shared lightness curve around the anchor and tapers chroma towards the ends. The Neutral
profile uses Neutral 500 (`#6b7280`) as its anchor. It groups pale fills near white and separates steps 300 and 600 so
secondary text stays readable on active surfaces when the two steps exchange roles between themes. Steps 900 through 700
retain a cool tint and increase in lightness across the five dark elevations. Step 950 provides a deeper recessed fill.

Every [semantic color](../../src/tokens/semantic/_colors.scss) selects a palette swatch in each scheme. Overlays and
hover washes apply opacity to a swatch. The shared shadow and highlight colors support translucent local effects.
Elevation fills, edges and shadow colors come from Neutral. The flat depth has a transparent edge and no shadow.

Primary uses Sky, secondary uses Slate and tertiary uses Neutral. Success uses Green, information uses Indigo and error
uses Red. Warning uses Coral for light solid actions and Amber for tints and dark actions. The Coral 500 anchor
(`#f86500`) yields a Coral 600 fill with at least 4.5:1 contrast against white. Step numbers describe order within a
family. Each foreground and background pairing requires a contrast check across its enabled states.

### Fixed-light surfaces

Only `ui-theme` selects palette swatches in library styles. The [color map](../../src/tokens/semantic/_colors.scss)
assigns neutral white, 200 and 900 to `--ui-color-fixed-light-surface`, `--ui-color-fixed-light-border` and
`--ui-color-fixed-light-foreground` in both schemes. Popup and Tooltip share these defaults for `variant="light"`
without forcing a light color scheme on their content. A shared override on their common portal target reaches both
families.

### Status roles

Success, warning, error and information pair action fills with `--ui-color-on-solid` and tinted fills with their own
`-on-subtle` foregrounds across hover and active states. Standalone feedback uses `-text` on neutral surfaces. `-accent`
marks an icon or edge. `-border` frames a tinted notice. Labels, icons and accessible semantics convey meaning
independently of hue. Focus rings and input boundaries have their own roles.

The shared selection foreground pairs with the selection background. An action's focus ring stays independent of its
fill. The [Button bindings](../../../ui-components/src/components/Button/variables.scss) map each action to the shared
state colors and keep the focus role separate.

### Elevation and semantic surfaces

Each [numbered elevation](../../src/tokens/base/_elevation.scss) supplies fixed fill, border and shadow values for each
color scheme. A [semantic surface](../../src/tokens/semantic/_surfaces.scss) uses `--ui-surface-<depth>` for its fill,
`--ui-surface-<depth>-border` for its edge and `--ui-surface-<depth>-shadow` for its shadow. The
[control surface map](../../src/tokens/controls/_surfaces.scss) selects all three using `--ui-control-<role>-<part>`.

| Base level | Semantic depth | Control surface | Typical use                         |
| ---------- | -------------- | --------------- | ----------------------------------- |
| 0          | `flat`         | `canvas`        | Page background                     |
| 1          | `low`          | `panel`         | Resting sections and outlined cards |
| 2          | `medium`       | `raised`        | Elevated content cards              |
| 3          | `high`         | `popover`       | Menus, popups and picker surfaces   |
| 4          | `highest`      | `modal`         | Dialogs and drawers                 |

For example, the dark menu shadow follows `$Elevation3DarkShadow` through `$SurfaceHighShadow` to
`$ControlPopoverShadow`. The surface and border follow the same depth. Dark surfaces use Neutral 900, 850, 800, 750 and
700 from canvas through modal. Neutral 950 remains available for recessed surfaces. A family may omit a shadow for an
outlined treatment or use a high-contrast tooltip fill. Stacking order, backdrop behavior and focus remain separate.
Forced colors retain discernible boundaries without shadows.

## Consequences

A change to a palette anchor requires a build and a check of the affected foreground and background pairs. A scoped
color override takes effect on mounted controls. A new color boundary supplies its own defaults, including the three
fixed-light roles. Applications that customize a pair check the resulting paint against the actual backdrop.

## Validation

The [palette tests](../../tests/exports.test.mjs) check all thirteen anchors, 208 ordered shades and two absolutes
against the generator. The five dark fills stay below 0.04 OKLCH chroma and increase by at least 0.03 in OKLCH lightness
per level. The [catalogue](../../tests/catalogue/catalogue-contracts.browser.test.tsx) checks the three parts of each
depth in both schemes.

The [contrast suite](../../tests/catalogue/catalogue-contrast.browser.test.tsx) requires 4.5:1 for secondary and status
text on active surfaces and all five depths. The
[component suite](../../../ui-components/tests/integration/theme/scoped-component-colors.browser.test.tsx) checks 4.5:1
for action text across enabled states and 3:1 for focus rings and input boundaries against their tested backgrounds. It
also checks native scheme changes and fixed-light cards and arrows in both nesting directions.

## Alternatives considered

- A shared anchor number simplifies indexing but places very different lightness values at the same step. Anchors at
  family-specific steps keep the ramps ordered and preserve the selected hues.
- A single curve for all families simplifies generation. With Neutral 500 as the anchor, the chromatic curve gives steps
  300 and 600 insufficient contrast for normal text. A dedicated Neutral curve keeps text readable and the five dark
  fills distinct.
- Runtime color generation lets applications change scales on the fly. Build-time generation gives Sass and JavaScript
  consumers identical literals and keeps mode selection in semantic roles.
- A shadow-only elevation scale loses separation on dark backgrounds. Paired surfaces and edges preserve depth cues.
