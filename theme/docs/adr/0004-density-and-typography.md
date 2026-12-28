# ADR-0004: Density, geometry and typography

Status: Draft

## Context

A dense table needs shorter fields, tighter cells and smaller text together. A reading view can use larger text and more
space on the same page. Both need custom layouts to align with controls, even when the reader changes the root font size
or increases text spacing.

## Decision

One [density boundary](../../src/globals/_density.scss) selects a column from the
[geometry scale](../../src/tokens/semantic/_density.scss) and the
[type scale](../../src/tokens/semantic/_typography.scss). The columns are condensed, standard and spacious. A
component's size selects a step within the active column. The [scope contract](0001-theming-architecture.md) gives a
nested standard region a complete reset of both scales.

At a 16px root, a medium button has a minimum height of 32, 36 or 44px and action text of 13, 14 or 16px. A medium input
uses the same steps. A custom action row can read `--ui-height-md` and `--ui-font-size-sm` directly. The
[usage guide](../README.md) lists values for each preset.

### Sizing and spacing

The semantic sizing and spacing scales both run from `5xs` through `5xl`. Sizing describes dimensions of visual elements
and minimum space for a control. Spacing describes the distance between elements and the padding around content. Its
upper steps grow more gradually so a larger icon or wider trigger can fit in a dense layout. Each scale selects its own
immutable base values. The [theme guide](../README.md#sizing-and-spacing) lists all thirteen steps on both scales.

Control heights and semantic sizes of `0.25rem` or more are multiples of `0.25rem`. This aligns fields, icons and
control minimums on a 4px grid at a 16px root. The grid scales with the user's font preference. Spacing and font sizes
retain finer increments.

Fine details can use a quarter or half of a grid unit. `size5xs` and `spacing5xs` always select `0.0625rem` from their
respective base scales. Both `4xs` steps select 1, 2 or 4px at a 16px root. The first two steps intentionally coincide
in condensed density. Every size from `size2xs` up uses full grid units in every density.

At a 16px root, the standard panel inset and large inline padding both measure 16px. In spacious density they grow to
24px and 20px respectively. The [layout map](../../src/tokens/controls/_layout.scss) keeps the panel on `spacingMd` and
large inline padding on `spacingInlineLg`. The separate steps let inline content stay compact as the space around panels
grows.

### Control minimum widths

The [control layout map](../../src/tokens/controls/_layout.scss) binds each labeled action and input size to one
semantic dimension. For `sm`, `md` and `lg`, `controlActionMinWidth*` uses `size2xl`, `size3xl` and `size4xl`.
`controlInputMinWidth*` uses `size3xl`, `size4xl` and `size5xl`. At standard density, a medium action starts at 80px and
a medium field at 128px. The [role table](../README.md#control-minimum-widths) gives every density.

Labels can expand an action. The containing layout can constrain the minimum to the available width. A field takes the
minimum once on its outer wrapper, including a range picker with two editors. Icon-only actions use their height for the
minimum width. Compact numeric editors and individual picker parts use their own geometry. For example, a time picker
trigger uses `sizeLg` while the whole field follows its input role.

### Typography

A [semantic type step](../../src/tokens/semantic/_typography.scss) selects a font size, line height and letter spacing
together. A given base size selects the same default metrics across steps. A 14px font at a 16px root gets a 20px line
box in a condensed paragraph and a standard input. The [role table](../README.md#typography) lists the assignments. Each
line box uses a whole number of 4px grid units at a 16px root. The semantic line height divides the immutable line box
by the immutable font size. This unitless ratio scales with local text overrides. Letter spacing uses em units at larger
steps. Families, weights and uppercase tracking are independent of density.

The [control typography definitions](../../src/tokens/controls/_typography.scss) combine a step with a family and
weight. The Sass mixins and [JavaScript styles](0002-generated-theme-variables-api.md) share the declarations. Text
roles bind a shared font size at each density boundary. Each role uses that reference and the matching semantic metrics.
Action and input variants select the same steps, with distinct weights. Data uses tabular figures. Code uses the
monospace family. A component with independent weight or family variants can apply `type-size` to its size alias.
Document heading level is independent of the visual role.

Word spacing inherits through the document, including action and input styles. Natural spaces depend on the font and
language. Layout spacing belongs to gaps and padding. The
[Storybook text spacing check](../../../../stack/storybook-config/preview.ts) applies a 1.5 line height, 0.12em letter
spacing, 0.16em word spacing and 2em paragraph spacing together in the canvas, including portal targets. Readers can
override these properties without changing a density preset.

## Consequences

Density changes keep the component size and role assignments intact. Layouts accommodate wrapping and content growth
when a reader increases spacing. A local font size override scales the line box by the selected ratio. Authors who need
a different ratio or tracking can override those properties separately.

## Validation

The [catalogue tests](../../tests/catalogue/catalogue-contracts.browser.test.tsx) measure the thirteen size and spacing
steps, the six minimum widths, root font scaling and the type metrics across presets. They exercise nested resets and
the reversible Storybook spacing check. The
[control width suite](../../../ui-components/tests/integration/theme/control-widths.browser.test.tsx) checks narrow
containers, label growth, icon-only actions and local overrides. The
[typography suite](../../../ui-components/tests/integration/theme/typography.browser.test.tsx) checks receiving
elements, heading hierarchy and wrapping under increased spacing.

## Alternatives considered

- Independent type and layout presets allow more combinations but require every geometry to accommodate each text scale.
  A shared preset keeps readable text, padding and control height together.
- Fixed semantic sizes and density-specific control mappings give each role independent steps. They require a second
  sizing vocabulary for custom layouts. Adaptive semantic steps let authors align layouts and components directly, while
  base values supply intentional invariants.
- A single line-height ratio keeps the scale simple but produces fractional line boxes at many steps. Paired values
  align default text to the grid and preserve relative scaling.
- A word spacing scale allows deliberate changes to prose rhythm. Differences between fonts and languages make a
  density-wide adjustment unreliable. Inheritance preserves the reader's preference.
