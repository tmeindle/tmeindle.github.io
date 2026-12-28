import type { Meta, StoryObj } from '@stack/storybook-config/react';
import React from 'react';

import * as controls from 'ui-theme/controls';
import * as core from 'ui-theme/core';
import * as semantic from 'ui-theme/semantic';

import { Catalogue, Filter, Section, TokenRow } from './support/Catalogue';
import { stepRank } from './support/stepRank';

const meta: Meta = {
  title: 'Theme/Spacing',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Use spacing for padding and gaps, sizing for icons and control minimums, and heights for fields and buttons. At a 16px root, sizes and heights follow a 4px grid with 1px and 2px steps for fine details. Change Density to compare the scales.',
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof meta>;
type SpaceToken = { label: string; token: string };
type Specimen = 'space' | 'height' | 'radius' | 'surface' | 'duration' | 'ease' | 'opacity';

function entries(tokens: Record<string, unknown>, pattern: RegExp): SpaceToken[] {
  return Object.entries(tokens).flatMap(([label, token]) =>
    typeof token === 'string' && pattern.test(label) ? [{ label, token }] : [],
  );
}

const semanticGroups: [string, RegExp, Specimen][] = [
  ['Spacing', /^spacing(?!Inline|Inset)/, 'space'],
  ['Insets and inline spacing', /^spacing(Inline|Inset)/, 'space'],
  ['Heights', /^height/, 'height'],
  ['Sizing', /^size/, 'space'],
  ['Focus and borders', /^(focus|border)/, 'space'],
  ['Corner radii', /^radius/, 'radius'],
  ['Surfaces', /^surface/, 'surface'],
  ['Duration', /^duration/, 'duration'],
  ['Easing', /^ease/, 'ease'],
  ['Opacity', /^opacity/, 'opacity'],
];
const controlGroups: [string, RegExp, Specimen][] = [
  [
    'Control spacing and layout',
    /^control(?!FontSize|ActionMinWidth|InputMinWidth)(?!.*(?:Radius|Surface|Border|Shadow)$)/,
    'space',
  ],
  ['Action minimum widths', /^controlActionMinWidth/, 'space'],
  ['Input minimum widths', /^controlInputMinWidth/, 'space'],
  ['Control radii', /^control.*Radius$/, 'radius'],
  ['Control surfaces', /^control.*(?:Surface|Border|Shadow)$/, 'surface'],
];
function SpaceRow({ label, token, specimen }: SpaceToken & { specimen: Specimen }) {
  const property = token.startsWith('var(') ? token.slice(4, -1) : label;
  const level = property.replace(/-(surface|border|shadow)$/, '');
  const fill = level.startsWith('--ui-control-') ? `${level}-surface` : level;
  const specimenStyle: React.CSSProperties = {
    height: specimen === 'height' ? token : 48,
    width: 96,
    ...(specimen === 'space' && { width: token, height: 24 }),
    backgroundColor: 'var(--ui-color-primary)',
    borderRadius: specimen === 'radius' ? token : 2,
    ...(specimen === 'surface'
      ? {
          backgroundColor: `var(${fill})`,
          borderStyle: 'solid',
          borderWidth: 1,
          borderColor: `var(${level}-border)`,
          boxShadow: `var(${level}-shadow)`,
        }
      : {}),
    ...(specimen === 'duration' ? { transitionProperty: 'opacity', transitionDuration: token } : {}),
    ...(specimen === 'ease' ? { transitionTimingFunction: token } : {}),
    ...(specimen === 'opacity' ? { opacity: token } : {}),
  };
  return (
    <TokenRow name={label} token={token}>
      <div role="img" aria-label={`${property} ${specimen} specimen`} style={specimenStyle} />
    </TokenRow>
  );
}

function SpaceSection({
  title,
  source,
  pattern,
  specimen = 'space',
}: {
  title: string;
  source: Record<string, unknown>;
  pattern: RegExp;
  specimen?: Specimen;
}) {
  const tokens = entries(source, pattern);
  const fixed = source === core;
  if (fixed) {
    tokens.sort((a, b) => Number.parseFloat(a.token) - Number.parseFloat(b.token));
  } else if (source === semantic || tokens.every(({ label }) => label.includes('MinWidth'))) {
    tokens.sort((a, b) => stepRank(a.label) - stepRank(b.label));
  }

  const tier = source === controls ? 'Control' : 'Semantic';
  return (
    <Section title={title} tier={fixed ? 'Base' : tier} kind={fixed ? 'fixed' : undefined}>
      {tokens.map((t) => (
        <SpaceRow key={t.label} {...t} specimen={specimen} />
      ))}
    </Section>
  );
}

function LayoutCatalogue({
  title,
  showRoles,
  showControls,
  spacing,
  sizing,
}: {
  title: string;
  showRoles?: boolean;
  showControls?: boolean;
  spacing?: boolean;
  sizing?: boolean;
}) {
  const [selected, setSelected] = React.useState('All');
  const show = (name: string) => selected === 'All' || name === selected;
  const groups = [...(showControls ? controlGroups : []), ...(showRoles ? semanticGroups : [])];
  const fixed = [...(spacing ? ['Fixed spacing'] : []), ...(sizing ? ['Fixed dimensions'] : [])];
  let description = 'Base lengths appear at their actual size. Scroll within the scale to inspect wider samples.';
  if (showRoles)
    description =
      'Semantic steps select fixed base tokens. Change density or theme to compare the sources and live values.';
  if (showControls)
    description =
      'Controls reference semantic steps. Density selects dimensions and spacing. Theme selects surfaces, borders and shadows.';
  return (
    <Catalogue title={title} category="Theme / Layout" description={description}>
      <Filter groups={[...groups.map(([name]) => name), ...fixed]} selected={selected} onSelect={setSelected} />
      {showControls &&
        controlGroups
          .filter(([name]) => show(name))
          .map(([name, pattern, specimen]) => (
            <SpaceSection key={name} title={name} source={controls} pattern={pattern} specimen={specimen} />
          ))}
      {showRoles &&
        semanticGroups
          .filter(([name]) => show(name))
          .map(([name, pattern, specimen]) => (
            <SpaceSection key={name} title={name} source={semantic} pattern={pattern} specimen={specimen} />
          ))}
      {spacing && show('Fixed spacing') && <SpaceSection title="Fixed spacing" source={core} pattern={/^spacing/} />}
      {sizing && show('Fixed dimensions') && (
        <SpaceSection title="Fixed dimensions" source={core} pattern={/^sizing/} />
      )}
    </Catalogue>
  );
}

export const SemanticSpacing: Story = {
  name: 'Semantic Tokens',
  render: () => <LayoutCatalogue title="Semantic Tokens" showRoles />,
};
export const ControlSpacing: Story = {
  name: 'Control Tokens',
  render: () => <LayoutCatalogue title="Control Tokens" showControls />,
};
export const CoreSpacing: Story = {
  name: 'Core Spacing Scale',
  render: () => <LayoutCatalogue title="Core Spacing Scale" spacing />,
};
export const CoreSizing: Story = {
  name: 'Core Sizing Scale',
  render: () => <LayoutCatalogue title="Core Sizing Scale" sizing />,
};
export const AllSpacing: Story = {
  name: 'Base, Semantic and Control Tokens',
  render: () => <LayoutCatalogue title="Base, Semantic and Control Tokens" showRoles showControls spacing sizing />,
};
