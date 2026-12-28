# Color and surface guide

[Semantic colors](../src/tokens/semantic/_colors.scss) and [surfaces](../src/tokens/semantic/_surfaces.scss) provide
paired light and dark values. [Theme selectors](../src/globals/_colors.scss) publish them together with native
`color-scheme`. The [Web UI Theme specification](../../../web_ui_theme_colors.md) lists colors and contrast checks.

Use `data-theme="light"` or `data-theme="dark"` on a root or subtree. Omit the document attribute to follow the OS. Use
`ui-theme/colors` for semantic color references and `ui-theme/palette` for fixed swatches. The latter are literals.
Styled families use semantic colors for all treatments. [Color and elevation decisions](adr/0005-color-and-elevation.md)

## Fixed-light surfaces

Popup and Tooltip share three semantic colors for `variant="light"`. Both modes default to a white surface, a light gray
edge and dark text. To customize both cards and their arrows, set the roles on their common portal target.

```css
.help-overlays {
  --ui-color-fixed-light-surface: #fff7ed;
  --ui-color-fixed-light-border: #c2410c;
  --ui-color-fixed-light-foreground: #7c2d12;
}
```

Only `ui-theme` maps palette swatches to these roles. Styled components select the semantic colors in their private
`variables.scss`. The light variant changes the card and arrow colors. Native controls inside the card inherit the
surrounding scheme. Both families use the panel shadow for this variant.

## Status colors

Choose `success`, `warning`, `error` or `info`. Pair the foreground with its intended surface in each state.

| Intent                                 | Example                                                     |
| -------------------------------------- | ----------------------------------------------------------- |
| Solid action                           | `--ui-color-error` with `--ui-color-on-solid`               |
| Tinted message                         | `--ui-color-error-subtle` with `--ui-color-error-on-subtle` |
| Inline validation on a neutral surface | `--ui-color-error-text`                                     |
| Icon or small emphasis mark            | `--ui-color-error-accent`                                   |
| Decorative edge of a tinted panel      | `--ui-color-error-border`                                   |
| Invalid input boundary                 | `--ui-color-input-border-error`                             |

Button roles also include `primary`, `secondary` and `tertiary`. Solid and subtle actions select the matching hover and
active backgrounds. Outline and ghost actions use the role's on-subtle text. Pair `--ui-color-selection-background` with
`--ui-color-selection-foreground` for selection. Focus uses `--ui-color-focus-ring`. For a toast or banner, a small
accent, icon and explicit message leave the main text easy to read. Convey status in words and preserve announcement
semantics.

## Semantic surfaces

The color scheme selects a fill, border and shadow for each [base elevation](../src/tokens/base/_elevation.scss). For
example, `ui-theme/semantic` exports `surfaceLow`, `surfaceLowBorder` and `surfaceLowShadow`. The
[control surface map](../src/tokens/controls/_surfaces.scss) expresses how families use these depths.

| Base level | Semantic depth | Control surface | Typical use                         |
| ---------- | -------------- | --------------- | ----------------------------------- |
| 0          | `flat`         | `canvas`        | Page background                     |
| 1          | `low`          | `panel`         | Resting sections and outlined cards |
| 2          | `medium`       | `raised`        | Elevated content cards              |
| 3          | `high`         | `popover`       | Menus, popups and picker surfaces   |
| 4          | `highest`      | `modal`         | Dialogs and drawers                 |

A menu combines `--ui-control-popover-surface`, `--ui-control-popover-border` and `--ui-control-popover-shadow`. These
reference the `high` depth. The dark scheme separates content with lighter surfaces and visible edges. Density leaves
depth unchanged. Overlay stack order, focus and backdrop behavior remain independent of visual depth.

## Check a custom pairing

Check the rendered foreground against its actual background in both schemes. For transparent actions, use the host
surface. For translucent washes, include the backdrop in the calculation. The
[action tables](../../../web_ui_theme_colors.md#contrast) report the lowest contrast across default, hover and active
fills. The component checks require 4.5:1 for enabled normal text and 3:1 for focus indicators and required input
boundaries against the tested adjacent colors.

See the [theme guide](README.md#customizing-a-scope) for scoped overrides and the
[component browser checks](../../ui-components/tests/integration/theme/scoped-component-colors.browser.test.tsx) for
examples using computed colors.
