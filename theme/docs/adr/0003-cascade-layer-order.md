# ADR-0003: Shared cascade layer order

Status: Draft

## Context

Base structure, styled variants and shared semantic and control defaults can arrive in separate CSS chunks. Depending on
stylesheet insertion order makes a lazy-loaded Base reset capable of replacing a styled value. CSS Modules scope class
names, but do not establish precedence when a rendered element carries classes from several modules.

## Decision

[The Base manifest](../../../ui-base/src/layers.css) declares the fixed parent and component sublayer order.
`ui-base/layers.css` publishes that token-free stylesheet. [The styled entry](../../../ui-components/src/theme.scss)
registers the same order before emitting the token globals from `ui-theme/theme.scss`. The theme build compiles that
entry to `ui-theme/theme.css`. Both standalone entries emit only the defaults.

```css
@layer ui-base.tokens, ui-base.base, ui-base.components;
```

| Layer                            | Owns                                                                                 |
| -------------------------------- | ------------------------------------------------------------------------------------ |
| `ui-base.tokens.theme`           | All runtime defaults emitted by `ui-theme/src/globals/*`, including light/dark rules |
| `ui-base.base.<component>`       | Structural and reset rules, such as `ui-base.base.button`                            |
| `ui-base.components.<component>` | Styled component and landmark rules, such as `ui-base.components.button`             |

Only `ui-theme` writes into `ui-base.tokens.theme`. The manifest lists one child per family in the Base and styled
layers and preserves sibling precedence for composition. A new family registers its lowercase kebab-case name there.
Component styles contain plain membership blocks and no order helpers, global selectors or preset declarations.

A family's `variables.scss` contains only Sass bindings and registers no layers. The CSS Module uses those bindings
inside its own layer.

```scss
@use './variables' as *;

@layer ui-base.components.button {
  .md {
    min-height: $ButtonHeightMd;
    padding: 0 $ButtonPaddingMd;
  }
}
```

## Application import contract

Themed applications load the theme once before component styles.

```ts
import 'ui-components/theme.css';
```

Base-only applications load the layer order once before Base styles.

```ts
import 'ui-base/layers.css';
```

Applications that use the theme independently of the component libraries can load the defaults directly.

```ts
import 'ui-theme/theme.css';
```

Ensure the emitted CSS preserves this ordering when the bundler extracts styles into files or chunks. Once this initial
manifest has registered the layers, component styles can arrive in any order, including lazy loading. Importing the
theme after components is unsupported: CSS fixes a layer's position when it first appears, and a later order statement
cannot move it.

[Token tiers](0001-theming-architecture.md) describe dependencies between values. Cascade layers determine precedence
between declarations. All runtime theme properties share one layer.

## Application overrides

Normal unlayered application rules override normal library rules without extra specificity. Applications that layer
their own styles should establish their outer order before loading the theme. For example, an initial stylesheet can
declare:

```css
@layer reset, ui-base, app;
```

Place reset rules in `reset` and product overrides in `app`. For Sass, emit this statement from a small application
module and load that module before the library stylesheet. An unlayered application reset also outranks normal library
styles, so broad element selectors in such a reset can unexpectedly erase component presentation.

Layers resolve competing declarations on the same element. They do not change inheritance: a custom property specified
on a component still wins over a value inherited from its parent. Set an override on the element or scope that owns the
token. Normal inline styles also retain their precedence over normal stylesheet rules; do not use layer changes to
override runtime geometry owned by an inline style.

Apply a semantic override at the
[boundary that declares its dependent roles](0001-theming-architecture.md#where-overrides-take-effect). For a local
change, override the role on the receiving element. A component's instance hook can use a shared role as its `var()`
default.

## Authoring constraints

- Layer priority precedes selector specificity for declarations with the same origin and importance. Normal styled
  declarations outrank Base declarations even when the Base selector is more specific.
- Layers do not scope selectors. Continue using CSS Modules classes, including a local root class before shared anatomy
  selectors such as `[data-part='input']`. Composite widgets must target their own rows and cells; a broad descendant
  selector can still reach a nested Grid, TreeGrid, Table or Calendar regardless of its layer.
- Keep state rules, keyframes, and media rules in the owning component block. Reduced-motion rules must still override
  the animation or transition they target; placing a normal override in an earlier Base layer cannot defeat a later
  styled declaration. Test reduced-motion behavior in the compiled component composition.
- Avoid `!important` except for documented accessibility utilities. Important declarations reverse layer precedence, and
  layered important declarations outrank unlayered important declarations. Do not assume the normal Base/styled ordering
  applies to them.
- Specificity and source order still resolve ties within one component sublayer. The manifest does not make competing
  declarations in the same sublayer independent of load order.
- Apply visible display rules for native controls only when `[hidden]` is absent in each layer that sets display. Use a
  selector such as `.control:not([hidden])` so the browser handles every hidden state, including `until-found`.
- Do not add emitted rules directly to a parent layer or create unregistered sublayers; both bypass the fixed sibling
  contract. Register the child first and place all emitted rules inside it.

## Consequences

The library has one order manifest and component CSS carries only its ownership declaration. Styled rules retain their
precedence across lazy-loaded Base styles. Applications can override normal library CSS without specificity escalation.
Applications load their library stylesheet before component CSS and use browsers with cascade-layer support.

## Validation

The [layer check](../../../ui-components/tests/package/verify-cascade-layers.mjs) checks the order in both builds, the
registered family blocks, the theme properties and CSS-free private aliases. The
[packed consumer](../../../ui-components/tests/package/verify-package-artifacts.mjs) exercises eager and lazy CSS,
application overrides and keyboard focus in an independent Base-only installation.

[Browser checks](../../../ui-components/docs/testing.md) cover composed styles, reduced motion and native hidden states.
The [scope tests](../../../ui-components/tests/integration/theme/scoped-component-colors.browser.test.tsx) exercise
nested themes, system preference changes, native color schemes and overrides on mounted controls and portals.

## Alternatives considered

| Alternative                                               | Benefit                                | Tradeoff                                                                                             |
| --------------------------------------------------------- | -------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Depend on CSS import/chunk arrival order                  | No manifest                            | Lazy Base or token CSS can establish a different effective order                                     |
| Repeat a full prelude in every component                  | Each stylesheet appears self-contained | Duplicates global policy and makes the first loaded copy authoritative                               |
| Make Base import the theme/prelude                        | Automatic setup for each Base import   | Couples theme-independent primitives to visual-theme initialization                                  |
| Keep only the three parent layers                         | Fixes broad Base/styled priority       | Leaves sibling composition precedence to first appearance                                            |
| Increase selector specificity or use important everywhere | Can override selected competing rules  | Creates escalation, complicates application overrides and reverses intended important-layer priority |
| Store the order only in the theme package                 | Gives themed apps one stylesheet       | Adds the theme package to Base-only installations                                                    |

## References

- [CSS Cascade Level 5: layer ordering](https://www.w3.org/TR/css-cascade-5/#layer-order)
- [CSS Cascade Level 5: cascade sorting order](https://www.w3.org/TR/css-cascade-5/#cascade-sort)
- [Sass `@use` ordering](https://sass-lang.com/documentation/at-rules/use/)
- [Token ownership and scope](0001-theming-architecture.md)
