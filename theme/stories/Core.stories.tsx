import type { Meta, StoryObj } from '@stack/storybook-config/react';
import React from 'react';

import {
  borderRadius0,
  borderRadius2,
  borderRadius4,
  borderRadius6,
  borderRadius8,
  borderRadius12,
  borderRadius16,
  borderRadius24,
  borderRadiusFull,
  borderWidth0,
  borderWidth1,
  borderWidth2,
  borderWidth4,
  duration0,
  duration75,
  duration100,
  duration150,
  duration180,
  duration200,
  duration250,
  duration300,
  duration500,
  duration700,
  duration1000,
  easeIn,
  easeInOut,
  easeLinear,
  easeOut,
  opacity0,
  opacity5,
  opacity10,
  opacity20,
  opacity25,
  opacity30,
  opacity40,
  opacity50,
  opacity60,
  opacity70,
  opacity75,
  opacity80,
  opacity90,
  opacity95,
  opacity100,
} from 'ui-theme/core';
import * as controls from 'ui-theme/controls';

import { Catalogue, Filter, Section, TokenRow } from './support/Catalogue';
import { tokenSource } from './support/tokenSources';
import styles from './support/Catalogue.module.scss';
import { ModeContext, ResolvedTokenValue } from './support/ResolvedTokenValue';

// ---------------------------------------------------------------------------
// Meta
// ---------------------------------------------------------------------------
const meta: Meta = {
  title: 'Theme/Core',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Core design tokens: border radius, border widths, theme-aware elevation (surface, border and shadow), opacity, animation durations, and easing functions.',
      },
    },
  },
};

export default meta;

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

const BORDER_RADIUS = [
  { label: 'radius-0', name: 'borderRadius0', token: borderRadius0 },
  { label: 'radius-2', name: 'borderRadius2', token: borderRadius2 },
  { label: 'radius-4', name: 'borderRadius4', token: borderRadius4 },
  { label: 'radius-6', name: 'borderRadius6', token: borderRadius6 },
  { label: 'radius-8', name: 'borderRadius8', token: borderRadius8 },
  { label: 'radius-12', name: 'borderRadius12', token: borderRadius12 },
  { label: 'radius-16', name: 'borderRadius16', token: borderRadius16 },
  { label: 'radius-24', name: 'borderRadius24', token: borderRadius24 },
  { label: 'radius-full', name: 'borderRadiusFull', token: borderRadiusFull },
];

const BORDER_WIDTHS = [
  { label: 'border-width-0', name: 'borderWidth0', token: borderWidth0 },
  { label: 'border-width-1', name: 'borderWidth1', token: borderWidth1 },
  { label: 'border-width-2', name: 'borderWidth2', token: borderWidth2 },
  { label: 'border-width-4', name: 'borderWidth4', token: borderWidth4 },
];

const ELEVATIONS = [
  {
    label: 'surface-flat',
    role: 'control-canvas',
    token: controls.controlCanvasShadow,
    surface: controls.controlCanvasSurface,
    border: controls.controlCanvasBorder,
  },
  {
    label: 'surface-low',
    role: 'control-panel',
    token: controls.controlPanelShadow,
    surface: controls.controlPanelSurface,
    border: controls.controlPanelBorder,
  },
  {
    label: 'surface-medium',
    role: 'control-raised',
    token: controls.controlRaisedShadow,
    surface: controls.controlRaisedSurface,
    border: controls.controlRaisedBorder,
  },
  {
    label: 'surface-high',
    role: 'control-popover',
    token: controls.controlPopoverShadow,
    surface: controls.controlPopoverSurface,
    border: controls.controlPopoverBorder,
  },
  {
    label: 'surface-highest',
    role: 'control-modal',
    token: controls.controlModalShadow,
    surface: controls.controlModalSurface,
    border: controls.controlModalBorder,
  },
];

const OPACITIES = [
  { label: 'opacity-0', name: 'opacity0', token: opacity0 },
  { label: 'opacity-5', name: 'opacity5', token: opacity5 },
  { label: 'opacity-10', name: 'opacity10', token: opacity10 },
  { label: 'opacity-20', name: 'opacity20', token: opacity20 },
  { label: 'opacity-25', name: 'opacity25', token: opacity25 },
  { label: 'opacity-30', name: 'opacity30', token: opacity30 },
  { label: 'opacity-40', name: 'opacity40', token: opacity40 },
  { label: 'opacity-50', name: 'opacity50', token: opacity50 },
  { label: 'opacity-60', name: 'opacity60', token: opacity60 },
  { label: 'opacity-70', name: 'opacity70', token: opacity70 },
  { label: 'opacity-75', name: 'opacity75', token: opacity75 },
  { label: 'opacity-80', name: 'opacity80', token: opacity80 },
  { label: 'opacity-90', name: 'opacity90', token: opacity90 },
  { label: 'opacity-95', name: 'opacity95', token: opacity95 },
  { label: 'opacity-100', name: 'opacity100', token: opacity100 },
];

const DURATIONS = [
  { label: 'duration-0', name: 'duration0', token: duration0 },
  { label: 'duration-75', name: 'duration75', token: duration75 },
  { label: 'duration-100', name: 'duration100', token: duration100 },
  { label: 'duration-150', name: 'duration150', token: duration150 },
  { label: 'duration-180', name: 'duration180', token: duration180 },
  { label: 'duration-200', name: 'duration200', token: duration200 },
  { label: 'duration-250', name: 'duration250', token: duration250 },
  { label: 'duration-300', name: 'duration300', token: duration300 },
  { label: 'duration-500', name: 'duration500', token: duration500 },
  { label: 'duration-700', name: 'duration700', token: duration700 },
  { label: 'duration-1000', name: 'duration1000', token: duration1000 },
];

const EASINGS = [
  { label: 'ease-linear', name: 'easeLinear', token: easeLinear },
  {
    label: 'ease-in',
    name: 'easeIn',
    token: easeIn,
  },
  {
    label: 'ease-out',
    name: 'easeOut',
    token: easeOut,
  },
  {
    label: 'ease-in-out',
    name: 'easeInOut',
    token: easeInOut,
  },
];

type Story = StoryObj<typeof meta>;

const groups = {
  'Border Radius': BORDER_RADIUS,
  'Border Widths': BORDER_WIDTHS,
  Opacity: OPACITIES,
  'Animation Durations': DURATIONS,
  'Easing Functions': EASINGS,
};

function BasePreview({ name, token }: { name: string; token: string }) {
  const [active, setActive] = React.useState(false);
  const motion = name.startsWith('duration') || name.startsWith('ease');
  const style: React.CSSProperties = {};
  if (name.startsWith('borderRadius')) style.borderRadius = token;
  if (name.startsWith('borderWidth')) style.height = token;
  if (name.startsWith('opacity')) style.opacity = token;
  if (name.startsWith('duration')) style.transitionDuration = token;
  if (name.startsWith('ease')) style.transitionTimingFunction = token;
  return motion ? (
    <button
      type="button"
      className={styles.motion}
      aria-pressed={active}
      onClick={() => setActive(!active)}
      aria-label={`Preview ${name}`}
      style={style}
    >
      <span />
    </button>
  ) : (
    <div className={styles.block} style={style} />
  );
}

function ElevationScale() {
  const mode = React.useContext(ModeContext);
  return (
    <section className={styles.section}>
      <h3>Elevation</h3>
      <div className={styles.elevations}>
        {ELEVATIONS.map(({ label, role, token, surface, border }, level) => (
          <div className={styles.elevation} key={token} data-shadow={token.slice(4, -1)}>
            <div
              className={styles.surface}
              style={{ background: surface, border: `1px solid ${border}`, boxShadow: token }}
            />
            <strong>
              Level {level} · {role.slice(8)}
            </strong>
            <code>{label}</code>
            <div className={styles.paths}>
              <div className={styles.pathHeadings}>
                <b>Control</b>
                <b>Semantic</b>
                <b>Base</b>
              </div>
              {[surface, border, token].map((part) => {
                const source = tokenSource(part, mode);
                return (
                  <div key={part}>
                    <span data-label="Control">{source.control}</span>
                    <span data-label="Semantic">{source.semantic}</span>
                    <span data-label="Base">
                      {source.base}
                      {source.palette && <small>{source.palette}</small>}
                    </span>
                  </div>
                );
              })}
            </div>
            <span className={styles.shadowLabel}>Live shadow</span>
            <ResolvedTokenValue token={token} className={styles.shadowValue} />
          </div>
        ))}
      </div>
    </section>
  );
}

const sections = ['Border Radius', 'Border Widths', 'Elevation', 'Opacity', 'Animation Durations', 'Easing Functions'];
function CoreCatalogue({ only }: { only?: string }) {
  const [selected, setSelected] = React.useState('All');
  const visible = only ?? selected;
  const title = only ?? 'Core Appearance and Motion Tokens';
  return (
    <Catalogue
      title={only ? `${title} tokens` : title}
      category="Theme / Core"
      description={
        only === 'Elevation'
          ? 'Each control surface uses a semantic depth. Theme selects a fixed set of fill, border and shadow values for that depth.'
          : 'Core values stay fixed. Elevation pairs each depth with separate light and dark samples.'
      }
    >
      {!only && (
        <>
          <nav aria-label="Related scales" className={styles.links}>
            <a href="./?path=/story/theme-spacing--core-spacing" target="_top">
              Core Spacing Scale
            </a>
            <a href="./?path=/story/theme-spacing--core-sizing" target="_top">
              Core Sizing Scale
            </a>
            <a href="./?path=/story/theme-spacing--semantic-spacing" target="_top">
              Semantic Tokens
            </a>
          </nav>
          <Filter groups={sections} selected={selected} onSelect={setSelected} />
        </>
      )}
      {sections
        .filter((section) => visible === 'All' || section === visible)
        .map((section) => {
          if (section === 'Elevation') return <ElevationScale key={section} />;
          return (
            <Section title={section} key={section} tier="Base">
              {groups[section as keyof typeof groups].map(({ label, name, token }) => (
                <TokenRow key={name} name={name} token={token} label={label}>
                  <BasePreview name={name} token={token} />
                </TokenRow>
              ))}
            </Section>
          );
        })}
    </Catalogue>
  );
}

export const BorderRadius: Story = { render: () => <CoreCatalogue only="Border Radius" /> };
export const BorderWidths: Story = { render: () => <CoreCatalogue only="Border Widths" /> };
export const Elevation: Story = { render: () => <CoreCatalogue only="Elevation" /> };
export const Opacity: Story = { render: () => <CoreCatalogue only="Opacity" /> };
export const Duration: Story = { render: () => <CoreCatalogue only="Animation Durations" /> };
export const Easing: Story = { render: () => <CoreCatalogue only="Easing Functions" /> };
export const AllCore: Story = { name: 'Core Appearance and Motion Tokens', render: () => <CoreCatalogue /> };
