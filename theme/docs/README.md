# Using ui-theme

Start with the [package overview](../README.md) for setup and the [color guide](theme-implementation.md) for
foregrounds, fills and surfaces. This guide covers the scales, choosing tokens and changing values in one scope.

## Application setup

Load the shared stylesheet once before importing styled components.

```ts
import 'ui-components/theme.css';
```

For a standalone theme, import `ui-theme/theme.css` instead. This stylesheet supplies the same scoped defaults as
`ui-theme/theme.scss` and requires no Sass compiler.

Use `data-density` to select typography and layout together. Use `data-theme` to select colors and elevation. The
document defaults to standard density and follows the system color preference. A subtree inherits each omitted setting.
An explicit `standard` resets both text and geometry inside a denser or more spacious parent.

```html
<div data-theme="dark" data-density="condensed">
  <section>Transactions</section>
  <aside data-density="standard">Account summary</aside>
</div>
```

```ts
const { dataset } = document.documentElement;
dataset.density = 'spacious';
delete dataset.theme; // Follow the system.
```

| Semantic property        | Condensed | Standard | Spacious | Example              |
| ------------------------ | --------: | -------: | -------: | -------------------- |
| `--ui-height-xs`         |        24 |       28 |       32 | Extra-small control  |
| `--ui-height-sm`         |        28 |       32 |       36 | Small field          |
| `--ui-height-md`         |        32 |       36 |       44 | Medium button        |
| `--ui-height-lg`         |        36 |       44 |       48 | Large field          |
| `--ui-height-xl`         |        44 |       48 |       56 | Extra-large control  |
| `--ui-size-sm`           |        12 |       16 |       20 | Accordion chevron    |
| `--ui-spacing-xs`        |         4 |        8 |       12 | Cell block padding   |
| `--ui-spacing-inset`     |         6 |       10 |       14 | Textarea padding     |
| `--ui-spacing-sm`        |         8 |       12 |       16 | Field gap            |
| `--ui-spacing-md`        |        12 |       16 |       24 | Panel inset          |
| `--ui-spacing-inline-lg` |        12 |       16 |       20 | Large inline padding |
| `--ui-font-size-sm`      |        13 |       14 |       16 | Medium action text   |
| `--ui-font-size-md`      |        14 |       16 |       18 | Body text            |

Values are CSS pixels at a 16px root. The lengths use `rem`. For example, Button's `size` prop selects small, medium or
large within the current preset. Storybook exposes Theme, Density and Text spacing on the toolbar.

## Reading the token stories

Read a shared role from **Control → Semantic → Base**. A semantic step starts in the middle. The preview and live value
come from the receiving element. The base column identifies the default selected by the active density or color scheme.
A local CSS override can change the live value without changing the source. The
[catalogue](../stories/support/tokenSources.ts) traces the Sass maps so equal values can still show different origins.

| Story                    | Control                | Semantic            | Standard or light base  |
| ------------------------ | ---------------------- | ------------------- | ----------------------- |
| Typography / Type Roles  | `controlFontSizeBody`  | `fontSizeMd`        | `fontSize16`            |
| Spacing / Control Tokens | `controlPanelInset`    | `spacingMd`         | `spacing16`             |
| Core / Elevation         | `controlPopoverShadow` | `surfaceHighShadow` | `elevation3LightShadow` |

Switch **Density** to spacious. Body text and panel padding still use the same semantic steps, which now select
`fontSize18` and `spacing24`. Switch **Theme** to dark to see the popover select `elevation3DarkShadow`. In **Type
Roles**, open **Metrics** for the full style. Semantic colors show their palette source and any applied opacity.
Elevation shows the fixed sample and its underlying swatch.

## Palette

In **Palette / All Colors**, use the arrow keys to inspect the sixteen steps in each family. Each dot marks the exact
color used to generate that family. Select a shade to see its hex and OKLCH values and contrast against white and
Neutral 900. Choose a family to compare the full scale. Absolute white and black sit outside the numbered scales.

The [palette settings](../src/tokens/base/palette.json) define one anchor per family. Twelve families share the
chromatic curve. Neutral uses **500** as its anchor (`#6b7280`) and a low-chroma curve tuned for text contrast and five
distinct dark surfaces. Run `npm run build` in `packages/ui-theme` to regenerate Sass and TypeScript. Library styles
choose swatches in `ui-theme`. Components use the [semantic roles](theme-implementation.md) for their intended purpose.

## Typography

Pick a role for the text's purpose. A role sets family, weight, size, line height and letter spacing. The table shows
**font size / line height** in CSS pixels at a 16px root. [Semantic steps](../src/tokens/semantic/_typography.scss)
select the pair. The [role definitions](../src/tokens/controls/_typography.scss) stay the same in every density.

| Role                  | Step      | Condensed | Standard | Spacious |    Weight |
| --------------------- | --------- | --------: | -------: | -------: | --------: |
| Display               | 6xl       |   36 / 44 |  40 / 48 |  48 / 56 |       700 |
| Page                  | 4xl       |   28 / 36 |  32 / 40 |  36 / 44 |       600 |
| Section               | 2xl       |   20 / 28 |  24 / 32 |  28 / 36 |       600 |
| Title                 | xl        |   18 / 28 |  20 / 28 |  24 / 32 |       600 |
| Subheading            | lg        |   16 / 24 |  18 / 28 |  20 / 28 |       600 |
| Body                  | md        |   14 / 20 |  16 / 24 |  18 / 28 |       400 |
| Label                 | secondary |   12 / 16 |  14 / 20 |  16 / 24 |       500 |
| Supporting            | secondary |   12 / 16 |  14 / 20 |  16 / 24 |       400 |
| Caption               | 2xs       |   12 / 16 |  12 / 16 |  14 / 20 |       400 |
| Data and code         | sm        |   13 / 20 |  14 / 20 |  16 / 24 |       400 |
| Small action / input  | 2xs       |   12 / 16 |  12 / 16 |  14 / 20 | 600 / 400 |
| Medium action / input | sm        |   13 / 20 |  14 / 20 |  16 / 24 | 600 / 400 |
| Large action / input  | md        |   14 / 20 |  16 / 24 |  18 / 28 | 600 / 400 |

Data uses tabular figures and code uses a monospace family. Heading level follows the document outline independently of
visual size. Import `typographyRoles` from `ui-theme/controls` or `ui-theme` and apply a complete role as a style
object. The action and input roles each have `sm`, `md` and `lg` variants. The browser resolves each reference at the
element.

```tsx
import { typographyRoles } from 'ui-theme/controls';

export function Balance() {
  return (
    <section>
      <h2 style={typographyRoles.title}>Current balance</h2>
      <output style={typographyRoles.data}>1,101.08</output>
      <input aria-label="Amount" style={typographyRoles.input.md} />
      <button type="button" style={typographyRoles.action.md}>
        Add funds
      </button>
    </section>
  );
}
```

In Sass, use `role` for a complete style and `type-size` when an element has a separate weight or family. The `action`
and `input` mixins select semantic steps directly.

```scss
@use 'ui-theme/src/variables/controls' as type;
@use 'ui-theme/src/variables/semantic';

.article {
  @include type.role(body);
}
.articleTitle {
  @include type.role(page);
}
.balance {
  @include type.role(data);
}
.submit {
  @include type.action(md);
}
.search {
  @include type.input(md);
}
.emphasis {
  @include type.type-size(semantic.$FontSizeLg);
  font-weight: semantic.$FontWeightStrong;
}
```

Every semantic step from `2xs` through `7xl`, plus `secondary`, exposes a matching `fontSize`, `lineHeight` and
`letterSpacing`. Line heights are unitless ratios. At standard density, body type is 16/24. A local 20px body override
therefore has a 30px line box. Tracking stays neutral through the 18px step, then tightens to `-0.01em` at 20px,
`-0.015em` at 24px and `-0.025em` from 28px. These are scale choices, independent of browser zoom.

Word spacing inherits the reader's preference and otherwise uses the font's natural spaces. Use layout gaps between
elements. In **Theme / Typography / Type Roles**, check the computed measurements and toggle the 4px grid. In
**Components / Text / Text Spacing**, check a narrow form with expanded spacing. The **Text spacing** toolbar can apply
the [WCAG text spacing check](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html) in the story canvas,
including portaled content. Inspect wrapping, truncation, overlays and focus indicators as density changes.

## Sizing and spacing

Use `size*` for the dimensions of an element, including an icon, a spinner or a control's minimum width. Use `spacing*`
for padding, margins and gaps. Spacing uses smaller increments for layout, especially at the larger steps. Use `height*`
to align fields and buttons in a row.

Both scales have thirteen steps. `size5xs` and `spacing5xs` stay at `0.0625rem`. The `4xs` steps grow with density.
Sizes and control heights follow a `0.25rem` grid with 1px and 2px sizes for fine details. Each column below shows CSS
pixels at a 16px root. The grid scales with the user's root font preference.

| Step  | Size condensed | Standard | Spacious | Spacing condensed | Standard | Spacious |
| ----- | -------------: | -------: | -------: | ----------------: | -------: | -------: |
| `5xs` |              1 |        1 |        1 |                 1 |        1 |        1 |
| `4xs` |              1 |        2 |        4 |                 1 |        2 |        4 |
| `3xs` |              2 |        4 |        8 |                 2 |        4 |        6 |
| `2xs` |              4 |        8 |       12 |                 4 |        6 |        8 |
| `xs`  |              8 |       12 |       16 |                 4 |        8 |       12 |
| `sm`  |             12 |       16 |       20 |                 8 |       12 |       16 |
| `md`  |             20 |       24 |       28 |                12 |       16 |       24 |
| `lg`  |             28 |       32 |       36 |                16 |       20 |       24 |
| `xl`  |             36 |       40 |       48 |                16 |       24 |       32 |
| `2xl` |             48 |       56 |       64 |                24 |       32 |       40 |
| `3xl` |             64 |       80 |       96 |                32 |       40 |       48 |
| `4xl` |             96 |      128 |      160 |                32 |       48 |       64 |
| `5xl` |            128 |      160 |      192 |                48 |       64 |       80 |

The inset and inline steps sit alongside the thirteen spacing steps. `spacingInset` sits midway between `spacingXs` and
`spacingSm`. The small inline step measures 6, 8 and 12px across the presets. The large inline step grows more slowly
than the panel inset.

For example, time pickers use `sizeLg` for the trigger's minimum width. The same step is available as `semantic.$SizeLg`
in Sass and `var(--ui-size-lg)` in CSS. At standard density it gives the trigger 32px, while `spacingLg` gives a gap of
20px.

## Control minimum widths

The component's `size` prop selects a role. Density sets the length of its semantic step. The defaults below are CSS
pixels at a 16px root.

| Control                   | Semantic step | Condensed | Standard | Spacious |
| ------------------------- | ------------- | --------: | -------: | -------: |
| `controlActionMinWidthSm` | `size2xl`     |        48 |       56 |       64 |
| `controlActionMinWidthMd` | `size3xl`     |        64 |       80 |       96 |
| `controlActionMinWidthLg` | `size4xl`     |        96 |      128 |      160 |
| `controlInputMinWidthSm`  | `size3xl`     |        64 |       80 |       96 |
| `controlInputMinWidthMd`  | `size4xl`     |        96 |      128 |      160 |
| `controlInputMinWidthLg`  | `size5xl`     |       128 |      160 |      192 |

Use `min-width: min(100%, var(--ui-control-input-min-width-md))` on a custom field wrapper. A field can fill a wider
column and shrink below its preferred minimum in a narrower one. Text actions grow to fit their labels. Icon-only
actions use their corresponding height as the minimum width. A compact numeric editor or a picker segment can keep its
own dimensions.

## Choosing a tier

1. **Base** provides immutable literals such as `sizing36`, `fontSize14` and `elevation1DarkShadow`. Use a fixed
   dimension for intentional invariants such as an arrow's geometry.
2. **Semantic** names a reusable step or meaning. [The density table](../src/tokens/semantic/_density.scss) selects
   heights, dimensions and spacing for both custom layouts and library components. Colors and named depths follow the
   color scheme. Radii, focus outlines, borders, font families, weights and motion remain independent of density.
3. **Controls** express a shared use. [Layout roles](../src/tokens/controls/_layout.scss) refer to the same semantic
   step in every preset. For example, `controlPanelInset` uses `spacingMd` and `controlFieldGap` uses `spacingSm`. Both
   a menu and an anchored popup use the popover surface.

```scss
@use 'ui-theme/src/variables/controls';
@use 'ui-theme/src/variables/semantic';

.actionRow {
  display: flex;
  min-height: semantic.$HeightMd;
  gap: semantic.$SpacingXs;
  @include controls.type-size(semantic.$FontSizeSm);
}

.summary {
  padding: controls.$ControlPanelInset;
  @include controls.role(body);
  background: controls.$ControlRaisedSurface;
  border: semantic.$BorderWidth solid controls.$ControlRaisedBorder;
  box-shadow: controls.$ControlRaisedShadow;
}
```

```ts
import { heightMd, spacingXs, fontSizeSm, lineHeightSm, letterSpacingSm } from 'ui-theme/semantic';
import { controlPanelInset, typographyRoles } from 'ui-theme/controls';
import { colorErrorText } from 'ui-theme/colors';

export const actionRow = {
  display: 'flex',
  minHeight: heightMd,
  gap: spacingXs,
  fontSize: fontSizeSm,
  lineHeight: lineHeightSm,
  letterSpacing: letterSpacingSm,
};
export const summary = {
  padding: controlPanelInset,
  ...typographyRoles.body,
};
export const validationMessage = { color: colorErrorText };
```

The [ESM entry points](adr/0002-generated-theme-variables-api.md) expose the same values without injecting CSS. Inside
`ui-components`, each family maps shared values in its private `variables.scss`. For example,
`$ButtonHeightMd: semantic.$HeightMd` leaves `var(--ui-height-md)` on the button.

## Customizing a scope

Direct semantic references follow the closest override. CSS resolves a shared role where that role is declared. Set a
semantic step on the matching density or theme boundary to update all the roles that reference it. Inside that scope,
set the role itself for a local adjustment. A closer boundary supplies fresh defaults for its setting.

```css
.workspace[data-density='standard'] {
  --ui-height-md: 2.5rem;
  --ui-spacing-md: 1.25rem;
}

.workspace .inspector {
  --ui-control-panel-inset: 1rem;
}
```

At a 16px root, the workspace uses a 40px medium height and a 20px panel inset. The inspector inherits the height and
uses a 16px inset. If the inspector sets only `--ui-spacing-md`, a direct gap changes but the inherited panel inset
keeps its workspace value. A nested `data-density="standard"` restores the 36px height and 16px inset unless a local
rule overrides the new boundary.

A portal uses its receiving scope. For example, MenuButton's generated host copies the owner's computed properties and
native color scheme. A supplied `popupPortalTarget` uses its own ancestry. See
[portal ownership](adr/0001-theming-architecture.md#component-and-portal-ownership).

Normal unlayered application styles outrank normal library rules. Applications using layers can declare
`@layer reset, ui-base, app;` before loading the theme.

- [Color and surface guide](theme-implementation.md)
- [Token ownership and scope](adr/0001-theming-architecture.md)
- [Density and typography](adr/0004-density-and-typography.md)
- [Color and elevation](adr/0005-color-and-elevation.md)
- [Generation and public exports](adr/0002-generated-theme-variables-api.md)
- [Layer order](adr/0003-cascade-layer-order.md)
- [Component styling rules](../../ui-components/docs/adr/0002-theme-architecture.md)
