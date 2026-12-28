import type { Meta, StoryObj } from '@stack/storybook-config/react';
import React from 'react';

import * as colors from 'ui-theme/colors';

import { Catalogue, Filter, BaseName } from './support/Catalogue';
import styles from './support/Catalogue.module.scss';
import { ResolvedTokenValue } from './support/ResolvedTokenValue';

// ---------------------------------------------------------------------------
// Meta
// ---------------------------------------------------------------------------
const meta: Meta = {
  title: 'Theme/Colors',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'Semantic color tokens resolve in the active light or dark theme.',
      },
    },
  },
};

export default meta;

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

interface ColorGroup {
  group: string;
  tokens: string[];
}

const COLOR_GROUPS: ColorGroup[] = [
  {
    group: 'Surfaces and backgrounds',
    tokens: [
      colors.colorBackground,
      colors.colorSurface,
      colors.colorSurfaceElevated,
      colors.colorSurfaceSunken,
      colors.colorSurfaceHover,
      colors.colorSurfaceActive,
      colors.colorSurfaceSelected,
      colors.colorSurfaceDisabled,
      colors.colorOverlay,
      colors.colorFixedLightSurface,
      colors.colorFixedLightBorder,
      colors.colorFixedLightForeground,
    ],
  },
  {
    group: 'Typography',
    tokens: [
      colors.colorTextHeading,
      colors.colorTextPrimary,
      colors.colorTextSecondary,
      colors.colorTextPlaceholder,
      colors.colorTextDisabled,
      colors.colorTextInverse,
      colors.colorTextLink,
      colors.colorTextLinkHover,
    ],
  },
  {
    group: 'Borders and dividers',
    tokens: [
      colors.colorBorder,
      colors.colorBorderSubtle,
      colors.colorBorderStrong,
      colors.colorBorderDisabled,
      colors.colorDivider,
    ],
  },
  {
    group: 'Form controls',
    tokens: [
      colors.colorInputBackground,
      colors.colorInputBackgroundHover,
      colors.colorInputBackgroundFocus,
      colors.colorInputBackgroundDisabled,
      colors.colorInputText,
      colors.colorInputPlaceholder,
      colors.colorInputBorder,
      colors.colorInputBorderHover,
      colors.colorInputBorderFocus,
      colors.colorInputBorderError,
    ],
  },
  {
    group: 'Interaction and shared button colors',
    tokens: [
      colors.colorFocusRing,
      colors.colorDisabledBackground,
      colors.colorDisabledForeground,
      colors.colorDisabledBorder,
      colors.colorSelectionBackground,
      colors.colorSelectionForeground,
      colors.colorOnSolid,
    ],
  },
  {
    group: 'Supporting UI',
    tokens: [
      colors.colorTooltipBackground,
      colors.colorTooltipForeground,
      colors.colorSkeleton,
      colors.colorSkeletonHighlight,
      colors.colorScrollbarTrack,
      colors.colorScrollbarThumb,
      colors.colorScrollbarHover,
      colors.colorChoiceBorder,
      colors.colorChoiceBackground,
      colors.colorShadow,
      colors.colorHighlight,
      colors.colorContrastHover,
      colors.colorFloatingHover,
    ],
  },
  {
    group: 'Primary',
    tokens: [
      colors.colorPrimary,
      colors.colorPrimaryHover,
      colors.colorPrimaryActive,
      colors.colorPrimarySubtle,
      colors.colorPrimarySubtleHover,
      colors.colorPrimarySubtleActive,
      colors.colorPrimaryOnSubtle,
    ],
  },
  {
    group: 'Secondary',
    tokens: [
      colors.colorSecondary,
      colors.colorSecondaryHover,
      colors.colorSecondaryActive,
      colors.colorSecondarySubtle,
      colors.colorSecondarySubtleHover,
      colors.colorSecondarySubtleActive,
      colors.colorSecondaryOnSubtle,
    ],
  },
  {
    group: 'Tertiary',
    tokens: [
      colors.colorTertiary,
      colors.colorTertiaryHover,
      colors.colorTertiaryActive,
      colors.colorTertiarySubtle,
      colors.colorTertiarySubtleHover,
      colors.colorTertiarySubtleActive,
      colors.colorTertiaryOnSubtle,
    ],
  },
  {
    group: 'Success',
    tokens: [
      colors.colorSuccess,
      colors.colorSuccessText,
      colors.colorSuccessAccent,
      colors.colorSuccessHover,
      colors.colorSuccessActive,
      colors.colorSuccessSubtle,
      colors.colorSuccessSubtleHover,
      colors.colorSuccessSubtleActive,
      colors.colorSuccessOnSubtle,
    ],
  },
  {
    group: 'Warning',
    tokens: [
      colors.colorWarning,
      colors.colorWarningText,
      colors.colorWarningAccent,
      colors.colorWarningHover,
      colors.colorWarningActive,
      colors.colorWarningSubtle,
      colors.colorWarningSubtleHover,
      colors.colorWarningSubtleActive,
      colors.colorWarningOnSubtle,
    ],
  },
  {
    group: 'Error',
    tokens: [
      colors.colorError,
      colors.colorErrorText,
      colors.colorErrorAccent,
      colors.colorErrorHover,
      colors.colorErrorActive,
      colors.colorErrorSubtle,
      colors.colorErrorSubtleHover,
      colors.colorErrorSubtleActive,
      colors.colorErrorOnSubtle,
    ],
  },
  {
    group: 'Information',
    tokens: [
      colors.colorInfo,
      colors.colorInfoText,
      colors.colorInfoAccent,
      colors.colorInfoHover,
      colors.colorInfoActive,
      colors.colorInfoSubtle,
      colors.colorInfoSubtleHover,
      colors.colorInfoSubtleActive,
      colors.colorInfoOnSubtle,
    ],
  },
  {
    group: 'Status borders',
    tokens: [colors.colorSuccessBorder, colors.colorWarningBorder, colors.colorErrorBorder, colors.colorInfoBorder],
  },
];

type Story = StoryObj<typeof meta>;

function SemanticColors({
  title,
  groups,
  children,
}: {
  title: string;
  groups: ColorGroup[];
  children?: React.ReactNode;
}) {
  const [selected, setSelected] = React.useState('All');
  return (
    <Catalogue
      title={title}
      category="Theme / Colors"
      description="Each semantic color selects a fixed palette shade. Switch Theme to compare light and dark sources."
    >
      {children}
      <Filter groups={groups.map((group) => group.group)} selected={selected} onSelect={setSelected} />
      {groups
        .filter(({ group }) => selected === 'All' || selected === group)
        .map(({ group, tokens }) => (
          <section className={styles.section} key={group}>
            <h3>{group}</h3>
            <div className={styles.colors}>
              {tokens.map((token) => {
                const property = token.slice(4, -1);
                return (
                  <div key={token} className={styles.color}>
                    <div className={styles.swatch} style={{ background: token }} />
                    <div>
                      <strong>{property.replace('--ui-color-', '').replace(/-/g, ' ')}</strong>
                      <code>{property}</code>
                      <ResolvedTokenValue token={token} className={styles.liveColor} />
                    </div>
                    <div className={styles.origin}>
                      <span>Source</span>
                      <BaseName token={token} />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
    </Catalogue>
  );
}

export const AllColors: Story = {
  name: 'All Semantic Colors',
  render: () => <SemanticColors title="Semantic Colors" groups={COLOR_GROUPS} />,
};
export const BaseColors: Story = {
  name: 'Foundation',
  render: () => <SemanticColors title="Foundation" groups={COLOR_GROUPS.slice(0, 6)} />,
};
export const InteractiveColors: Story = {
  name: 'Interactive',
  render: () => (
    <SemanticColors
      title="Interactive colors"
      groups={COLOR_GROUPS.filter(({ group }) => ['Primary', 'Secondary', 'Tertiary'].includes(group))}
    />
  ),
};
export const StatusColors: Story = {
  name: 'Status',
  render: () => (
    <SemanticColors
      title="Status colors"
      groups={COLOR_GROUPS.filter(({ group }) =>
        ['Success', 'Warning', 'Error', 'Information', 'Status borders'].includes(group),
      )}
    >
      <section data-status-pairs="" style={{ marginBottom: '2rem' }}>
        <div
          style={{
            display: 'grid',
            gap: 'var(--ui-spacing-md)',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(250px, 100%), 1fr))',
          }}
        >
          {[
            { role: 'success', title: 'Success', message: 'All changes saved.', action: 'Approve' },
            { role: 'info', title: 'Information', message: 'A new version is available.', action: 'View details' },
            { role: 'warning', title: 'Warning', message: 'Your session expires soon.', action: 'Review' },
            { role: 'error', title: 'Error', message: 'The upload failed.', action: 'Remove' },
          ].map(({ role, title, message, action }) => {
            const color = (suffix = '') => `var(--ui-color-${role}${suffix})`;
            return (
              <div
                key={role}
                style={{
                  background: colors.colorSurface,
                  border: `1px solid ${colors.colorBorder}`,
                  borderRadius: 'var(--ui-radius-md)',
                  padding: 'var(--ui-control-panel-inset)',
                }}
              >
                <p style={{ color: color('-text'), fontWeight: 600, margin: 0 }}>{title}</p>
                <p
                  style={{
                    background: color('-subtle'),
                    color: color('-on-subtle'),
                    border: `1px solid ${color('-border')}`,
                    borderInlineStart: `4px solid ${color('-accent')}`,
                    padding: 'var(--ui-control-field-gap)',
                    borderRadius: 'var(--ui-radius-sm)',
                    fontSize: 'var(--ui-control-font-size-supporting)',
                  }}
                >
                  {message}
                </p>
                <p
                  style={{
                    display: 'inline-block',
                    margin: 0,
                    background: color(),
                    color: colors.colorOnSolid,
                    fontWeight: 600,
                    padding: 'var(--ui-spacing-3xs) var(--ui-control-field-gap)',
                    fontSize: 'var(--ui-font-size-sm)',
                    borderRadius: 'var(--ui-control-radius)',
                  }}
                >
                  {action}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </SemanticColors>
  ),
};
