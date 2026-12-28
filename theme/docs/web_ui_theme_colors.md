# Web UI Theme

The shared [color map](packages/ui-theme/src/tokens/semantic/_colors.scss) defines the values below. Each color suffix
uses the `--ui-color-` prefix. The document follows the system preference unless it sets `data-theme`. A subtree may
select `light` or `dark` independently. The [theme guide](packages/ui-theme/docs/README.md) covers layout and
typography.

## Fixed palette

The [OKLCH generator](packages/ui-theme/scripts/generate-palette.cjs) produces 16 steps for each of 13 families. The
[base palette](packages/ui-theme/src/tokens/base/_palette.scss) also provides absolute white and black. All 210 values
are fixed across themes and densities. The tables below show the sRGB values emitted by the compiled theme. A change of
scope selects another column without changing a base value. See the
[palette contract](packages/ui-theme/docs/adr/0005-color-and-elevation.md#palette-and-color-selection) for the anchors
and scale rules.

## Status and actions

Sky identifies primary actions. Information uses Indigo so that a notice has a different cue from a primary action. Dark
status backgrounds use restrained green, amber, red and indigo tints. Keep longer messages neutral. A short accent and
icon identify the status. Include a label that conveys the same meaning without color.

### Light status colors

| Role        | Solid     | Subtle    | On subtle | Inline text | Accent    | Border    |
| ----------- | --------- | --------- | --------- | ----------- | --------- | --------- |
| Success     | `#177837` | `#EAF9EC` | `#124E24` | `#124E24`   | `#177837` | `#9FD9A9` |
| Warning     | `#C7520C` | `#FDF3E2` | `#63290C` | `#953E0F`   | `#C7520C` | `#EDB97E` |
| Error       | `#DC2626` | `#FFF0EE` | `#6E1714` | `#A5201E`   | `#DC2626` | `#FFADA2` |
| Information | `#4F46E5` | `#F1F3FF` | `#322F95` | `#322F95`   | `#4F46E5` | `#B8C2FF` |

### Dark status colors

| Role        | Solid     | Subtle    | On subtle | Inline text | Accent    | Border    |
| ----------- | --------- | --------- | --------- | ----------- | --------- | --------- |
| Success     | `#5BB970` | `#0E3A1A` | `#DAF3DE` | `#B5E3BC`   | `#5BB970` | `#16A34A` |
| Warning     | `#E59D54` | `#432409` | `#F2CC9C` | `#F2CC9C`   | `#E59D54` | `#AF610F` |
| Error       | `#FC8E82` | `#54110F` | `#FFC3BB` | `#FFC3BB`   | `#FC8E82` | `#DC2626` |
| Information | `#8792FD` | `#252370` | `#DAE0FF` | `#CAD2FF`   | `#8792FD` | `#696FF2` |

## Foundation

| Color role                  | Light       | Dark        |
| --------------------------- | ----------- | ----------- |
| `background`                | `#F4F5F7`   | `#111827`   |
| `surface`                   | `#FFFFFF`   | `#192130`   |
| `surface-elevated`          | `#FFFFFF`   | `#2B3343`   |
| `surface-sunken`            | `#EDEFF1`   | `#030714`   |
| `surface-hover`             | `#E5E7EB`   | `#363D4D`   |
| `surface-active`            | `#D2D5DA`   | `#4D5463`   |
| `surface-selected`          | `#EBF6FF`   | `#09314B`   |
| `surface-disabled`          | `#EDEFF1`   | `#222A39`   |
| `overlay`                   | `#11182780` | `#00000099` |
| `fixed-light-surface`       | `#FFFFFF`   | `#FFFFFF`   |
| `fixed-light-border`        | `#E5E7EB`   | `#E5E7EB`   |
| `fixed-light-foreground`    | `#111827`   | `#111827`   |
| `text-heading`              | `#111827`   | `#FAFAFB`   |
| `text-primary`              | `#222A39`   | `#F4F5F7`   |
| `text-secondary`            | `#4D5463`   | `#D2D5DA`   |
| `text-placeholder`          | `#4D5463`   | `#D2D5DA`   |
| `text-disabled`             | `#9DA2AC`   | `#6B7280`   |
| `text-inverse`              | `#FFFFFF`   | `#030714`   |
| `text-link`                 | `#0C4162`   | `#B5DAF6`   |
| `text-link-hover`           | `#09314B`   | `#DBEEFE`   |
| `border`                    | `#E5E7EB`   | `#363D4D`   |
| `border-subtle`             | `#EDEFF1`   | `#222A39`   |
| `border-strong`             | `#6B7280`   | `#9DA2AC`   |
| `border-disabled`           | `#E5E7EB`   | `#363D4D`   |
| `divider`                   | `#E5E7EB`   | `#222A39`   |
| `input-background`          | `#FAFAFB`   | `#111827`   |
| `input-background-hover`    | `#FFFFFF`   | `#192130`   |
| `input-background-focus`    | `#FFFFFF`   | `#111827`   |
| `input-background-disabled` | `#EDEFF1`   | `#222A39`   |
| `input-text`                | `#222A39`   | `#F4F5F7`   |
| `input-placeholder`         | `#4D5463`   | `#9DA2AC`   |
| `input-border`              | `#6B7280`   | `#9DA2AC`   |
| `input-border-hover`        | `#4D5463`   | `#D2D5DA`   |
| `input-border-focus`        | `#0C6395`   | `#7FBAE7`   |
| `input-border-error`        | `#DC2626`   | `#FC8E82`   |
| `focus-ring`                | `#0C6395`   | `#7FBAE7`   |
| `disabled-background`       | `#EDEFF1`   | `#222A39`   |
| `disabled-foreground`       | `#9DA2AC`   | `#6B7280`   |
| `disabled-border`           | `#E5E7EB`   | `#363D4D`   |
| `selection-background`      | `#CAE5FB`   | `#0C4162`   |
| `selection-foreground`      | `#0C4162`   | `#DBEEFE`   |
| `on-solid`                  | `#FFFFFF`   | `#030714`   |
| `tooltip-background`        | `#222A39`   | `#F4F5F7`   |
| `tooltip-foreground`        | `#FFFFFF`   | `#030714`   |
| `skeleton`                  | `#E5E7EB`   | `#222A39`   |
| `skeleton-highlight`        | `#F4F5F7`   | `#363D4D`   |
| `scrollbar-track`           | `#F4F5F7`   | `#111827`   |
| `scrollbar-thumb`           | `#D2D5DA`   | `#4D5463`   |
| `scrollbar-hover`           | `#9DA2AC`   | `#6B7280`   |
| `choice-border`             | `#4D5463`   | `#9DA2AC`   |
| `choice-background`         | `#F4F5F7`   | `#192130`   |
| `shadow`                    | `#000000`   | `#000000`   |
| `highlight`                 | `#FFFFFF`   | `#FFFFFF`   |
| `contrast-hover`            | `#0000001A` | `#FFFFFF1A` |
| `floating-hover`            | `#EDEFF1`   | `#363D4D`   |

Eight-digit values include alpha and composite against their actual backdrop. Use text roles for enabled content, input
roles for form controls and the focus ring for keyboard focus. Disabled colors are reserved for disabled states.

## Depth

The [semantic surface map](packages/ui-theme/src/tokens/semantic/_surfaces.scss) pairs fills, borders and shadows. Each
depth uses `--ui-surface-<depth>`, `--ui-surface-<depth>-border` and `--ui-surface-<depth>-shadow`. The
[control surface map](packages/ui-theme/src/tokens/controls/_surfaces.scss) assigns the three values to
`--ui-control-<role>-surface`, `-border` and `-shadow`. Dark mode uses progressively lighter fills and edges.

| Base level | Semantic depth | Control surface | Typical use                         |
| ---------- | -------------- | --------------- | ----------------------------------- |
| 0          | `flat`         | `canvas`        | Page background                     |
| 1          | `low`          | `panel`         | Resting sections and outlined cards |
| 2          | `medium`       | `raised`        | Elevated content cards              |
| 3          | `high`         | `popover`       | Menus, popups and picker surfaces   |
| 4          | `highest`      | `modal`         | Dialogs and drawers                 |

## Button colors

Primary marks the main action. Secondary and tertiary cover supporting actions. Reserve error fills for destructive
actions. Use the same `on-solid` foreground for all seven solid roles. Tinted and transparent actions use the
role-specific `-on-subtle` foreground. The information suffix is `info`.

### Light action states

| Role        | Solid     | Hover     | Active    | Subtle    | Subtle hover | Subtle active | On subtle |
| ----------- | --------- | --------- | --------- | --------- | ------------ | ------------- | --------- |
| Primary     | `#0C6395` | `#0C4162` | `#09314B` | `#EBF6FF` | `#DBEEFE`    | `#CAE5FB`     | `#0C4162` |
| Secondary   | `#6B7789` | `#475569` | `#303947` | `#F2F4F7` | `#E8EBEF`    | `#DDE1E7`     | `#303947` |
| Tertiary    | `#6B7280` | `#4D5463` | `#363D4D` | `#FAFAFB` | `#F4F5F7`    | `#EDEFF1`     | `#363D4D` |
| Success     | `#177837` | `#124E24` | `#0E3A1A` | `#EAF9EC` | `#DAF3DE`    | `#CAEDCF`     | `#124E24` |
| Warning     | `#C7520C` | `#953E0F` | `#63290C` | `#FDF3E2` | `#FAE8CE`    | `#F7DCB8`     | `#63290C` |
| Error       | `#DC2626` | `#A5201E` | `#6E1714` | `#FFF0EE` | `#FFE4E0`    | `#FFD6D0`     | `#6E1714` |
| Information | `#4F46E5` | `#322F95` | `#252370` | `#F1F3FF` | `#E6EAFF`    | `#DAE0FF`     | `#322F95` |

### Dark action states

| Role        | Solid     | Hover     | Active    | Subtle    | Subtle hover | Subtle active | On subtle |
| ----------- | --------- | --------- | --------- | --------- | ------------ | ------------- | --------- |
| Primary     | `#56A3D9` | `#7FBAE7` | `#0284C7` | `#09314B` | `#0C4162`    | `#0C6395`     | `#CAE5FB` |
| Secondary   | `#A9B1BD` | `#BFC5CF` | `#8E98A6` | `#242B36` | `#303947`    | `#475569`     | `#CFD4DC` |
| Tertiary    | `#D2D5DA` | `#E5E7EB` | `#9DA2AC` | `#222A39` | `#2B3343`    | `#363D4D`     | `#E5E7EB` |
| Success     | `#5BB970` | `#82CB8F` | `#16A34A` | `#0E3A1A` | `#124E24`    | `#177837`     | `#DAF3DE` |
| Warning     | `#E59D54` | `#EDB97E` | `#D97706` | `#432409` | `#58300C`    | `#844910`     | `#F2CC9C` |
| Error       | `#FC8E82` | `#FFADA2` | `#F0675C` | `#54110F` | `#6E1714`    | `#A5201E`     | `#FFC3BB` |
| Information | `#8792FD` | `#A2AEFF` | `#696FF2` | `#252370` | `#322F95`    | `#4F46E5`     | `#DAE0FF` |

### Enabled states

| **Property** | **Solid**   | **Subtle**    | **Outline**  | **Ghost**    |
| ------------ | ----------- | ------------- | ------------ | ------------ |
| Default fill | Base        | Subtle        | Transparent  | Transparent  |
| Hover fill   | Base hover  | Subtle hover  | Subtle       | Subtle       |
| Active fill  | Base active | Subtle active | Subtle hover | Subtle hover |
| Text / icon  | On solid    | On subtle     | On subtle    | On subtle    |
| Border       | Transparent | Transparent   | Base         | Transparent  |

### Focus and disabled states

| **Property**    | **Solid**   | **Subtle**  | **Outline**     | **Ghost**   |
| --------------- | ----------- | ----------- | --------------- | ----------- |
| Disabled fill   | Disabled BG | Disabled BG | Transparent     | Transparent |
| Disabled text   | Disabled FG | Disabled FG | Disabled FG     | Disabled FG |
| Disabled border | Transparent | Transparent | Disabled border | Transparent |
| Focus ring      | Focus ring  | Focus ring  | Focus ring      | Focus ring  |

Keyboard focus keeps the enabled treatment and adds the shared ring with a 2px offset by default. Disabled states
override pointer interactions while preserving geometry.

## Contrast

Each cell reports the minimum text contrast across default, hover and active backgrounds using sRGB relative luminance.
The calculation uses the listed colors and the scheme's `on-solid` or role-specific `on-subtle` foreground.
The target for enabled normal text is 4.5:1.

| Role        | Light solid | Light subtle | Dark solid | Dark subtle |
| ----------- | ----------- | ------------ | ---------- | ----------- |
| Primary     | 6.49:1      | 8.27:1       | 4.91:1     | 4.98:1      |
| Secondary   | 4.54:1      | 8.88:1       | 6.89:1     | 5.09:1      |
| Tertiary    | 4.83:1      | 9.43:1       | 7.85:1     | 8.78:1      |
| Success     | 5.56:1      | 7.72:1       | 6.10:1     | 4.73:1      |
| Warning     | 4.52:1      | 8.57:1       | 6.31:1     | 4.72:1      |
| Error       | 4.83:1      | 8.79:1       | 6.51:1     | 4.88:1      |
| Information | 6.29:1      | 8.14:1       | 4.94:1     | 4.82:1      |

Check transparent actions against their actual host surface. Verify focus indicators and required control boundaries
against adjacent colors at 3:1. Browser checks include nested color schemes, mounted updates, semantic overrides and
forced-color behavior. Product-specific overrides need the same checks on the rendered component.
