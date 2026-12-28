import type { ComponentType, ReactElement, ReactNode } from 'react';
import { cleanup, render } from '@stack/vitest-config/@testing-library/react';
import { afterEach, expect, it } from '@stack/vitest-config/vitest';

import * as colors from 'ui-theme/colors';
import * as controls from 'ui-theme/controls';
import * as elevation from 'ui-theme/elevation';
import * as semantic from 'ui-theme/semantic';

import preview from '../../.storybook/preview';
import '../../.storybook/preview.scss';
import { AllColors, StatusColors } from '../../stories/Colors.stories';
import { AllCore, BorderRadius, Elevation } from '../../stories/Core.stories';
import { Neutral } from '../../stories/Palette.stories';
import { AllSpacing, ControlSpacing, CoreSizing, CoreSpacing, SemanticSpacing } from '../../stories/Spacing.stories';
import { AllTypography, FontSizes, TypeRoles } from '../../stories/Typography.stories';

const root = document.documentElement;
const originalStyle = root.getAttribute('style');
const originalTheme = root.getAttribute('data-theme');
afterEach(() => {
  cleanup();
  delete root.dataset.density;
  if (originalStyle === null) root.removeAttribute('style');
  else root.setAttribute('style', originalStyle);
  if (originalTheme === null) root.removeAttribute('data-theme');
  else root.setAttribute('data-theme', originalTheme);
});

function tokenSample(container: HTMLElement, propertyName: string, kind: 'color' | 'palette' | 'row') {
  const property = Array.from(container.querySelectorAll('code')).find(
    (element) => element.textContent?.trim() === propertyName,
  );
  const details = property?.parentElement;
  const row = details?.parentElement;
  if (!details || !row) throw new Error(`Expected a rendered sample for ${propertyName}.`);
  return {
    sample: row.children.item(kind === 'row' ? 1 : 0) as HTMLElement,
    caption: (kind === 'row' ? row.children.item(2) : details.children.item(kind === 'color' ? 2 : 1)) as HTMLElement,
  };
}

function expectReceivingValue(sample: HTMLElement, caption: HTMLElement, propertyName: string) {
  const ownerWindow = sample.ownerDocument.defaultView!;
  const receivingValue = ownerWindow.getComputedStyle(sample).getPropertyValue(propertyName).trim();
  expect(receivingValue, `${propertyName} receiving token`).not.toBe('');
  expect(caption.textContent?.trim(), `${propertyName} caption`).toBe(receivingValue);
  return ownerWindow.getComputedStyle(sample);
}

const ColorsStory = AllColors.render as () => ReactElement;

function ColorScope({ theme }: { theme?: 'light' | 'dark' }) {
  return (
    <div data-theme={theme}>
      <ColorsStory />
      <div data-color-control="" style={{ backgroundColor: 'var(--ui-color-primary)' }} />
    </div>
  );
}

function expectColorScope(container: HTMLElement, theme: 'light' | 'dark') {
  const { sample, caption } = tokenSample(container, '--ui-color-primary', 'color');
  const style = expectReceivingValue(sample, caption, '--ui-color-primary');
  const control = container.querySelector<HTMLElement>('[data-color-control]')!;
  expect(style.backgroundColor).toBe(control.ownerDocument.defaultView!.getComputedStyle(control).backgroundColor);
  expect(style.colorScheme).toBe(theme);
  return sample;
}

it('refreshes root light, dark, and light captions on the same mounted sample', () => {
  root.dataset.theme = 'light';
  const view = render(<ColorScope />);
  const sample = expectColorScope(view.container, 'light');
  for (const theme of ['dark', 'light'] as const) {
    root.dataset.theme = theme;
    view.rerender(<ColorScope />);
    expect(expectColorScope(view.container, theme)).toBe(sample);
  }
});

it.each([
  ['light', 'dark'],
  ['dark', 'light'],
] as const)('refreshes a nested %s root / %s receiving scope', (rootTheme, receivingTheme) => {
  root.dataset.theme = rootTheme;
  const view = render(<ColorScope theme={receivingTheme} />);
  const sample = expectColorScope(view.container, receivingTheme);
  const initialValue = tokenSample(view.container, '--ui-color-primary', 'color').caption.textContent;
  expect(initialValue?.trim()).not.toBe(getComputedStyle(root).getPropertyValue('--ui-color-primary').trim());
  for (const theme of [rootTheme, receivingTheme]) {
    view.rerender(<ColorScope theme={theme} />);
    expect(expectColorScope(view.container, theme)).toBe(sample);
  }
  expect(tokenSample(view.container, '--ui-color-primary', 'color').caption.textContent).toBe(initialValue);
});

it.each(['light', 'dark'] as const)('shows the fixed-light roles with the same defaults in %s mode', (theme) => {
  const view = render(<ColorScope theme={theme} />);
  for (const [property, expected] of [
    ['--ui-color-fixed-light-surface', 'rgb(255, 255, 255)'],
    ['--ui-color-fixed-light-border', 'rgb(229, 231, 235)'],
    ['--ui-color-fixed-light-foreground', 'rgb(17, 24, 39)'],
  ] as const) {
    const { sample, caption } = tokenSample(view.container, property, 'color');
    expect(expectReceivingValue(sample, caption, property).backgroundColor).toBe(expected);
  }
});

it('keeps palette and radius values fixed while the semantic heading follows its scope', () => {
  const PaletteStory = Neutral.render as () => ReactElement;
  const RadiusStory = BorderRadius.render as () => ReactElement;
  const view = render(
    <div data-theme="dark">
      <PaletteStory />
      <RadiusStory />
      <ColorsStory />
    </div>,
  );
  const scope = view.container.firstElementChild as HTMLElement;
  const shade = tokenSample(scope, 'paletteNeutral900', 'palette');
  const radius = tokenSample(scope, 'borderRadius8', 'row');
  const heading = tokenSample(scope, '--ui-color-text-heading', 'color');
  const initial = getComputedStyle(heading.sample).backgroundColor;
  for (const [name, sample, paint, value] of [
    ['--ui-palette-neutral-900', shade.sample, 'backgroundColor', 'red'],
    ['--ui-base-border-radius-8', radius.sample, 'borderRadius', '29px'],
  ] as const) {
    expect(getComputedStyle(sample).getPropertyValue(name)).toBe('');
    const fixed = getComputedStyle(sample)[paint];
    scope.style.setProperty(name, value);
    expect(getComputedStyle(sample)[paint]).toBe(fixed);
  }
  scope.dataset.theme = 'light';
  expect(getComputedStyle(heading.sample).backgroundColor).not.toBe(initial);
});

it.each([
  ['Colors', AllColors, '--ui-color-primary', 'rgb(150, 50, 80)', 'rgb(90, 70, 160)', 'backgroundColor', 'color'],
  ['Spacing', SemanticSpacing, '--ui-spacing-md', '57px', '63px', 'width', 'row'],
  ['Height', SemanticSpacing, '--ui-height-md', '37px', '43px', 'height', 'row'],
  ['Control inset', ControlSpacing, '--ui-control-panel-inset', '17px', '23px', 'width', 'row'],
  ['Sizing', SemanticSpacing, '--ui-size-md', '19px', '23px', 'width', 'row'],
  ['Semantic text', TypeRoles, '--ui-font-size-sm', '15px', '19px', 'fontSize', 'row'],
  ['Semantic radius', SemanticSpacing, '--ui-radius-md', '23px', '31px', 'borderRadius', 'row'],
  [
    'Semantic surface shadow',
    SemanticSpacing,
    '--ui-surface-high-shadow',
    'rgb(12, 34, 56) 0px 2px 4px 0px',
    'rgb(65, 43, 21) 0px 3px 8px 0px',
    'boxShadow',
    'row',
  ],
  ['Semantic duration', SemanticSpacing, '--ui-duration-expand', '0.47s', '0.61s', 'transitionDuration', 'row'],
  ['Combined semantic radius', AllSpacing, '--ui-radius-md', '23px', '31px', 'borderRadius', 'row'],
  ['Typography', TypeRoles, '--ui-control-font-size-body', '37px', '43px', 'fontSize', 'row'],
] as const)(
  '%s refreshes a local override without replacing its sample',
  (_name, story, property, first, second, paint, kind) => {
    root.dataset.theme = 'light';
    const Story = story.render as () => ReactElement;
    const host = (value: string) => (
      <div style={{ [property]: value }}>
        <Story />
      </div>
    );
    const view = render(host(first));
    const initialSample = tokenSample(view.container, property, kind).sample;
    for (const value of [first, second, first]) {
      view.rerender(host(value));
      const { sample, caption } = tokenSample(view.container, property, kind);
      const style = expectReceivingValue(sample, caption, property);
      expect(sample).toBe(initialSample);
      expect(style[paint], `${property} preview paint`).toBe(value);
      expect(caption.textContent?.trim()).toBe(value);
      expect(caption.textContent?.trim()).not.toBe(getComputedStyle(root).getPropertyValue(property).trim());
    }
  },
);

if (!Array.isArray(preview.decorators)) throw new Error('Expected the package preview decorator array.');
const withTheme = preview.decorators[0] as unknown as (
  Story: ComponentType,
  context: { globals: { theme: 'light' | 'dark' | 'system'; density?: string; textSpacing?: string } },
) => ReactNode;

it('selects type and geometry from one toolbar preset and follows the system color scheme', () => {
  function Presets() {
    return withTheme(ColorScope, { globals: { theme: 'system', density: 'condensed' } });
  }
  root.dataset.theme = 'dark';
  render(<Presets />);
  expect(root.hasAttribute('data-theme')).toBe(false);
  const style = getComputedStyle(root);
  expect(style.getPropertyValue('--ui-height-md').trim()).toBe('2rem');
  expect(style.getPropertyValue('--ui-control-font-size-body').trim()).toBe('0.875rem');
  expect(preview.globalTypes).not.toHaveProperty('typography');
});

function ToolbarFixture({ theme }: { theme: 'light' | 'dark' }) {
  return withTheme(ColorScope, { globals: { theme } });
}

it('uses the actual preview decorator for light, dark, and light rerenders', () => {
  const view = render(<ToolbarFixture theme="light" />);
  const sample = expectColorScope(view.container, 'light');
  for (const theme of ['dark', 'light'] as const) {
    view.rerender(<ToolbarFixture theme={theme} />);
    expect(root.dataset.theme).toBe(theme);
    expect(expectColorScope(view.container, theme)).toBe(sample);
  }
});

it.each([
  ['FontSizes', FontSizes],
  ['AllTypography', AllTypography],
] as const)('%s displays the active font token without a fixed pixel assertion', (_name, story) => {
  const Story = story.render as () => ReactElement;
  const view = render(<Story />);
  const { sample, caption } = tokenSample(view.container, 'fontSize16', 'row');
  expect(caption.textContent).toBe('1rem');
  expect(getComputedStyle(sample).getPropertyValue('--ui-font-size-16')).toBe('');
  for (const pixels of ['16px', '20px']) {
    root.style.fontSize = pixels;
    expect(getComputedStyle(sample).fontSize).toBe(pixels);
  }
});

it.each([
  ['All semantic colors', AllColors, false],
  ['Status colors', StatusColors, true],
] as const)('%s includes its public semantic aliases', (_name, story, statusOnly) => {
  const Story = story.render as () => ReactElement;
  const view = render(<Story />);
  const properties = Array.from(view.container.querySelectorAll('code'), (element) => element.textContent?.trim());
  const expected = Object.entries(colors)
    .filter(([name]) => !statusOnly || /^color(?:Success|Warning|Error|Info)/.test(name))
    .map(([, token]) => token.replace(/^var\((--[^)]+)\)$/, '$1'));
  expect(properties.sort()).toEqual(expected.sort());
  for (const role of ['success', 'warning', 'error', 'info']) {
    expect(view.getByText(`${role} on subtle`)).toBeTruthy();
  }
});

it.each([
  ['Semantic Tokens', SemanticSpacing],
  ['Control Tokens', ControlSpacing],
  ['Base, Semantic and Control Tokens', AllSpacing],
] as const)('%s shows the layout, motion and surface roles with their receiving specimens', (name, story) => {
  const Story = story.render as () => ReactElement;
  const view = render(<Story />);
  expect(view.getByRole('heading', { name })).toBeTruthy();
  const roles = story === ControlSpacing ? controls : semantic;
  const expected = Object.values(roles)
    .filter((token) => typeof token === 'string')
    .filter((token) => !/^var\(--ui-(?:font-|line-height-|letter-spacing-|control-font-size-)/.test(token))
    .map((token) => token.slice(4, -1));
  expect(expected.filter((key) => key.endsWith('-shadow'))).toHaveLength(5);
  for (const property of expected) {
    const { sample, caption } = tokenSample(view.container, property, 'row');
    const style = expectReceivingValue(sample, caption, property);
    let kind = /^--ui-(radius|duration|ease|opacity)-/.exec(property)?.[1] ?? 'space';
    if (property.startsWith('--ui-height-')) kind = 'height';
    if (property.endsWith('-radius')) kind = 'radius';
    if (property.startsWith('--ui-surface-') || /-(surface|shadow|border)$/.test(property)) kind = 'surface';
    expect(sample.getAttribute('aria-label')).toBe(`${property} ${kind} specimen`);
    const paint: Record<string, string> = {
      radius: 'border-radius',
      duration: 'transition-duration',
      ease: 'transition-timing-function',
      opacity: 'opacity',
      space: 'width',
      height: 'height',
      surface: 'background-color',
    };
    let key = paint[kind];
    if (property.endsWith('-border')) key = 'border-color';
    if (property.endsWith('-shadow')) key = 'box-shadow';
    const control = document.createElement('div');
    control.style.setProperty(key, style.getPropertyValue(property).trim());
    sample.parentElement!.append(control);
    try {
      expect(sample.style.getPropertyValue(key), property).toBe(`var(${property})`);
      if (kind !== 'space')
        expect(style.getPropertyValue(key), property).toBe(getComputedStyle(control).getPropertyValue(key));
      expect(sample.getAnimations()).toHaveLength(0);
    } finally {
      control.remove();
    }
  }
});

it('shows the live semantic heights in order with equal widths', () => {
  const Story = AllSpacing.render as () => ReactElement;
  const view = render(<Story />);
  const group = view.getByRole('region', { name: 'Heights' });
  const heights = () => {
    return Array.from(group.querySelectorAll('[role="img"]'), (sample) => {
      const { height, width } = sample.getBoundingClientRect();
      expect(width).toBe(96);
      return height;
    });
  };

  root.style.fontSize = '16px';
  for (const [density, expected] of [
    ['condensed', [24, 28, 32, 36, 44]],
    ['standard', [28, 32, 36, 44, 48]],
    ['spacious', [32, 36, 44, 48, 56]],
  ] as const) {
    root.dataset.density = density;
    expect(heights()).toEqual(expected);
  }
});

it('shows semantic dimensions and corresponding text specimens at their receiving density', () => {
  const Dimensions = SemanticSpacing.render as () => ReactElement;
  const Text = TypeRoles.render as () => ReactElement;
  const catalogue = (density: string) => (
    <div data-density={density}>
      <Dimensions />
      <section aria-label="Typography specimens">
        <Text />
      </section>
    </div>
  );
  const view = render(catalogue('standard'));
  const scale = view.getByRole('region', { name: 'Sizing' });
  const samples = scale.querySelectorAll('[role="img"]');
  const measuredWidths = () => Array.from(samples, (sample) => sample.getBoundingClientRect().width);
  const typography = view.getByRole('region', { name: 'Typography specimens' });
  const body = tokenSample(typography, '--ui-control-font-size-body', 'row');
  const medium = tokenSample(typography, '--ui-font-size-md', 'row');
  for (const [density, widths, size] of [
    ['condensed', [1, 1, 2, 4, 8, 12, 20, 28, 36, 48, 64, 96, 128], '14px'],
    ['spacious', [1, 4, 8, 12, 16, 20, 28, 36, 48, 64, 96, 160, 192], '18px'],
    ['standard', [1, 2, 4, 8, 12, 16, 24, 32, 40, 56, 80, 128, 160], '16px'],
  ] as const) {
    root.style.fontSize = '16px';
    view.rerender(catalogue(density));
    expect(measuredWidths()).toEqual(widths);
    expect(new Set(Array.from(samples, (sample) => sample.getBoundingClientRect().left)).size).toBe(1);
    expect(getComputedStyle(scale).getPropertyValue('--ui-size-5xs').trim()).toBe('0.0625rem');
    expect(expectReceivingValue(medium.sample, medium.caption, '--ui-font-size-md').fontSize).toBe(size);
    expect(expectReceivingValue(body.sample, body.caption, '--ui-control-font-size-body').fontSize).toBe(size);
    root.style.fontSize = '20px';
    expect(measuredWidths()).toEqual(widths.map((width) => width * 1.25));
  }
});

it('shows the spacing scale and both minimum width roles in step order at each density', () => {
  const Story = AllSpacing.render as () => ReactElement;
  const view = render(<Story />);
  const widths = (name: string) =>
    Array.from(
      view.getByRole('region', { name }).querySelectorAll('[role="img"]'),
      (sample) => sample.getBoundingClientRect().width,
    );
  root.style.fontSize = '16px';
  for (const [density, spacing, action, input] of [
    ['condensed', [1, 1, 2, 4, 4, 8, 12, 16, 16, 24, 32, 32, 48], [48, 64, 96], [64, 96, 128]],
    ['standard', [1, 2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 64], [56, 80, 128], [80, 128, 160]],
    ['spacious', [1, 4, 6, 8, 12, 16, 24, 24, 32, 40, 48, 64, 80], [64, 96, 160], [96, 160, 192]],
  ] as const) {
    root.dataset.density = density;
    expect(widths('Spacing')).toEqual(spacing);
    expect(widths('Action minimum widths')).toEqual(action);
    expect(widths('Input minimum widths')).toEqual(input);
  }
});

it.each([
  ['Fixed dimensions', CoreSizing, 512],
  ['Fixed spacing', CoreSpacing, 128],
  ['Fixed dimensions', AllSpacing, 512],
] as const)('%s preserves actual lengths and keeps overflow inside the scale', (name, story, largest) => {
  const Story = story.render as () => ReactElement;
  const view = render(
    <div style={{ width: 1040 }}>
      <Story />
    </div>,
  );
  const host = view.container.firstElementChild as HTMLElement;
  const group = view.getByRole('region', { name });
  const samples = Array.from(group.querySelectorAll<HTMLElement>('[role="img"]'));
  const last = samples[samples.length - 1];
  root.style.fontSize = '16px';
  const widths = samples.map((sample) => sample.getBoundingClientRect().width);
  expect(widths.slice(0, 3)).toEqual([0, 1, 2]);
  expect(widths).toEqual([...widths].sort((a, b) => a - b));
  expect(widths[widths.length - 1]).toBe(largest);
  expect(last.getBoundingClientRect().right).toBeLessThanOrEqual(last.nextElementSibling!.getBoundingClientRect().left);
  expect(group.scrollWidth).toBe(group.clientWidth);

  host.style.width = '320px';
  root.style.fontSize = '20px';
  expect(last.getBoundingClientRect().width).toBe(largest * 1.25);
  expect(host.scrollWidth).toBe(host.clientWidth);
  expect(last.getBoundingClientRect().top).toBeGreaterThanOrEqual(
    last.nextElementSibling!.getBoundingClientRect().bottom,
  );
  group.scrollLeft = group.scrollWidth;
  expect(last.getBoundingClientRect().right).toBeLessThanOrEqual(group.getBoundingClientRect().right);
});

const depths = [
  ['flat', 'canvas'],
  ['low', 'panel'],
  ['medium', 'raised'],
  ['high', 'popover'],
  ['highest', 'modal'],
] as const;

it('binds all three parts of every surface to its depth at the nearest color scope', () => {
  const { container } = render(<section data-density="condensed" />);
  const scope = container.firstElementChild as HTMLElement;
  const samples: Record<string, string> = elevation;
  const sample = scope.appendChild(document.createElement('div'));
  const properties = { Surface: 'background-color', Border: 'border-color', Shadow: 'box-shadow' };
  // Sass and the browser can serialize the same color with different syntax.
  function paint(property: string, value: string) {
    sample.style.setProperty(property, value);
    return getComputedStyle(sample).getPropertyValue(property);
  }
  for (const scheme of ['Light', 'Dark']) {
    root.dataset.theme = scheme === 'Dark' ? 'light' : 'dark';
    scope.dataset.theme = scheme.toLowerCase();
    const style = getComputedStyle(scope);
    for (const [index, [depth, role]] of depths.entries()) {
      for (const [part, property] of Object.entries(properties)) {
        const suffix = part.toLowerCase();
        const fixed = samples[`elevation${index}${scheme}${part}`];
        const name = part === 'Surface' ? `--ui-surface-${depth}` : `--ui-surface-${depth}-${suffix}`;
        const step = style.getPropertyValue(name).trim();
        expect(step).not.toBe('');
        expect(paint(property, step)).toBe(paint(property, fixed));
        expect(style.getPropertyValue(`--ui-control-${role}-${suffix}`).trim()).toBe(step);
        expect(style.getPropertyValue(`--ui-elevation-${index}-${suffix}`)).toBe('');
      }
    }
  }
});

it('adapts the semantic scales together and preserves the distinct inline and panel insets', () => {
  const { container } = render(<section data-theme="dark" />);
  const scope = container.firstElementChild as HTMLElement;
  const style = getComputedStyle(scope);
  const read = (token: string) => style.getPropertyValue(token.slice(4, -1)).trim();
  const original = Object.fromEntries(Object.entries(semantic).map(([name, token]) => [name, read(token)]));
  for (const [density, panel, inline, cell, small, label, text] of [
    ['condensed', 12, 12, 4, 6, 12, 13],
    ['standard', 16, 16, 8, 8, 14, 14],
    ['spacious', 24, 20, 12, 12, 16, 16],
  ] as const) {
    scope.dataset.density = density;
    for (const [token, pixels] of [
      [controls.controlPanelInset, panel],
      [controls.controlPaddingInlineLg, inline],
      [controls.controlCellBlock, cell],
      [controls.controlPaddingInlineSm, small],
      [controls.controlFontSizeLabel, label],
      [controls.controlFontSizeData, text],
    ] as const) {
      expect(read(token), token).toBe(`${pixels / 16}rem`);
    }
    expect(read(controls.controlPanelInset)).toBe(read(semantic.spacingMd));
    expect(read(controls.controlFieldGap)).toBe(read(semantic.spacingSm));
    expect(read(controls.controlFontSizeBody)).toBe(read(semantic.fontSizeMd));
    expect(Number.parseFloat(read(semantic.spacingInset))).toBe(
      (Number.parseFloat(read(semantic.spacingXs)) + Number.parseFloat(read(semantic.spacingSm))) / 2,
    );
    for (const [name, token] of Object.entries(semantic)) {
      const value = read(token);
      expect(value, name).not.toBe('');
      // Paired metrics are checked against each rendered size below.
      if (/^(lineHeight|letterSpacing)/.test(name) && name !== 'letterSpacingUppercase') {
        expect(Number.isFinite(parseFloat(value))).toBe(true);
      } else if (
        density === 'standard' ||
        name === 'size5xs' ||
        name === 'spacing5xs' ||
        !/^(spacing|height|size|fontSize)/.test(name)
      ) {
        expect(value, name).toBe(original[name]);
      } else if (density === 'spacious') {
        expect(Number.parseFloat(value), name).toBeGreaterThan(Number.parseFloat(original[name]));
      } else {
        expect(Number.parseFloat(value), name).toBeLessThanOrEqual(Number.parseFloat(original[name]));
      }
    }
  }
});

it('resolves shared roles at the density boundary and allows a closer role override', () => {
  const { container } = render(
    <section data-density="standard">
      <div />
    </section>,
  );
  const scope = container.firstElementChild as HTMLElement;
  scope.style.setProperty('--ui-spacing-md', '21px');
  scope.style.setProperty('--ui-font-size-md', '15px');
  const child = scope.firstElementChild as HTMLElement;
  const style = getComputedStyle(child);
  expect(style.getPropertyValue('--ui-control-panel-inset').trim()).toBe('21px');
  expect(style.getPropertyValue('--ui-control-font-size-body').trim()).toBe('15px');
  child.style.setProperty('--ui-control-panel-inset', '23px');
  scope.dataset.density = 'spacious';
  expect(style.getPropertyValue('--ui-control-panel-inset').trim()).toBe('23px');
  expect(style.getPropertyValue('--ui-control-font-size-body').trim()).toBe('15px');
  scope.style.removeProperty('--ui-font-size-md');
  scope.style.removeProperty('--ui-spacing-md');
  child.style.removeProperty('--ui-control-panel-inset');
  expect(style.getPropertyValue('--ui-control-panel-inset').trim()).toBe('1.5rem');
  expect(style.getPropertyValue('--ui-control-font-size-body').trim()).toBe('1.125rem');
});

it.each([
  ['Elevation', 1040, Elevation],
  ['AllCore', 1040, AllCore],
  ['Elevation', 320, Elevation],
  ['AllCore', 320, AllCore],
  ['Elevation', 256, Elevation],
  ['AllCore', 256, AllCore],
] as const)('%s shows five complete, separate shadow captions at %ipx', (_name, width, story) => {
  const Story = story.render as () => ReactElement;
  const view = render(
    <div data-theme="light" style={{ width }}>
      <Story />
    </div>,
  );
  const lines: DOMRect[] = [];
  for (const [level, role] of depths) {
    const label = view.getByText(`surface-${level}`);
    const tile = label.parentElement!;
    const sample = tile.firstElementChild as HTMLElement;
    const caption = tile.lastElementChild as HTMLElement;
    expectReceivingValue(sample, caption, `--ui-control-${role}-shadow`);
    const bounds = tile.getBoundingClientRect();
    const grid = tile.parentElement!.getBoundingClientRect();
    expect(bounds.left).toBeGreaterThanOrEqual(grid.left - 1);
    expect(bounds.right).toBeLessThanOrEqual(grid.right + 1);
    const range = document.createRange();
    range.selectNodeContents(caption);
    const fragments = Array.from(range.getClientRects());
    expect(fragments.length).toBeGreaterThan(0);
    for (const line of fragments) {
      expect(line.width).toBeGreaterThan(0);
      expect(line.height).toBeGreaterThan(0);
      expect(line.left).toBeGreaterThanOrEqual(bounds.left - 1);
      expect(line.right).toBeLessThanOrEqual(bounds.right + 1);
      expect(line.top).toBeGreaterThanOrEqual(bounds.top - 1);
      expect(line.bottom).toBeLessThanOrEqual(bounds.bottom + 1);
      const overlaps = lines.some(
        (other) =>
          line.left < other.right && line.right > other.left && line.top < other.bottom && line.bottom > other.top,
      );
      expect(overlaps, label.textContent).toBe(false);
    }
    lines.push(...fragments);
  }
});

it('scopes the core catalogue and points to the two scale stories', () => {
  const Story = AllCore.render as () => ReactElement;
  const view = render(<Story />);
  expect(AllCore.name).toBe('Core Appearance and Motion Tokens');
  expect(view.getByRole('heading', { name: 'Core Appearance and Motion Tokens' })).toBeTruthy();
  for (const heading of [
    'Border Radius',
    'Border Widths',
    'Elevation',
    'Opacity',
    'Animation Durations',
    'Easing Functions',
  ]) {
    expect(view.getByRole('heading', { name: heading })).toBeTruthy();
  }
  expect(view.getByRole('link', { name: 'Core Spacing Scale' }).getAttribute('href')).toBe(
    './?path=/story/theme-spacing--core-spacing',
  );
  expect(view.getByRole('link', { name: 'Core Sizing Scale' }).getAttribute('href')).toBe(
    './?path=/story/theme-spacing--core-sizing',
  );
  expect(view.getByRole('link', { name: 'Semantic Tokens' }).getAttribute('href')).toBe(
    './?path=/story/theme-spacing--semantic-spacing',
  );
  for (const link of view.getAllByRole('link')) {
    expect(link.getAttribute('target')).toBe('_top');
    const deployedUrl = new URL(link.getAttribute('href')!, 'https://example.com/catalogue/iframe.html?id=source');
    expect(deployedUrl.pathname).toBe('/catalogue/');
    expect(deployedUrl.searchParams.get('path')).toMatch(/^\/story\/theme-spacing--/);
  }
});

it('refreshes the measured action size when density changes within a 20px line box', async () => {
  root.style.fontSize = '16px';
  const Story = TypeRoles.render as () => ReactElement;
  const view = render(
    <div data-density="standard" style={{ width: 1200 }}>
      <Story />
    </div>,
  );
  const scope = view.container.firstElementChild as HTMLElement;
  const example = scope.querySelector('[data-type="action-md"]')!;
  const row = example.closest('[data-token]')!;
  async function expectDensity(density: string, size: number) {
    scope.dataset.density = density;
    const style = getComputedStyle(example);
    expect(style.fontSize).toBe(`${size}px`);
    expect(style.lineHeight).toBe('20px');
    await expect.poll(() => row.textContent).toContain(`${style.fontSize} / 20px`);
    expect(scope.querySelector('[data-type="action-md"]')).toBe(example);
  }
  await expectDensity('standard', 14);
  await expectDensity('condensed', 13);
  await expectDensity('standard', 14);
});

it('refreshes tracking in place when the spacing toolbar leaves the line height unchanged', async () => {
  root.style.fontSize = '16px';
  const Story = TypeRoles.render as () => ReactElement;
  function Preview({ textSpacing }: { textSpacing: string }) {
    return <div style={{ width: 1200 }}>{withTheme(Story, { globals: { theme: 'light', textSpacing } })}</div>;
  }
  const view = render(<Preview textSpacing="normal" />);
  const sample = view.container.querySelector('[data-type="action-lg"]')!;
  const row = sample.closest('[data-token]')!;
  await new Promise<void>((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
  });
  const normal = getComputedStyle(sample).letterSpacing;
  expect(row.textContent).toContain(normal);
  view.rerender(<Preview textSpacing="stress" />);
  expect(view.container.querySelector('[data-type="action-lg"]')).toBe(sample);
  expect(getComputedStyle(sample).letterSpacing).toBe('1.92px');
  expect(row.textContent).toContain('1.92px');
  view.rerender(<Preview textSpacing="normal" />);
  expect(row.textContent).toContain(normal);
  expect(row.textContent).not.toContain('1.92px');
});

it('keeps every rendered type step paired with its line box and tracking across nested densities', () => {
  const Story = TypeRoles.render as () => ReactElement;
  const view = render(
    <div data-density="standard">
      <Story />
    </div>,
  );
  const scope = view.container.firstElementChild as HTMLElement;
  const sample = (name: string) => scope.querySelector<HTMLElement>(`[data-type="${name}"]`)!;
  const { action, input, ...textRoles } = controls.typographyRoles;
  const roleStyles = [
    ...Object.entries(textRoles).map(([name, style]) => [`control-font-size-${name}`, style] as const),
    ...Object.entries(action).map(([size, style]) => [`action-${size}`, style] as const),
    ...Object.entries(input).map(([size, style]) => [`input-${size}`, style] as const),
  ];
  const probe = document.createElement('span');
  scope.style.wordSpacing = '3px';
  const trackingBySize: Record<number, number> = { 20: -0.01, 24: -0.015 };
  const lineBoxes: Record<number, number> = {
    12: 16,
    13: 20,
    14: 20,
    16: 24,
    18: 28,
    20: 28,
    24: 32,
    28: 36,
    32: 40,
    36: 44,
    40: 48,
    48: 56,
    60: 68,
  };
  root.style.fontSize = '16px';
  root.dataset.density = 'spacious';
  for (const [density, expected] of [
    ['condensed', [12, 12, 13, 14, 16, 18, 20, 24, 28, 32, 36, 40, 12]],
    ['standard', [12, 13, 14, 16, 18, 20, 24, 28, 32, 36, 40, 48, 14]],
    ['spacious', [14, 14, 16, 18, 20, 24, 28, 32, 36, 40, 48, 60, 16]],
  ] as const) {
    scope.dataset.density = density;
    const steps = ['2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl', '6xl', '7xl', 'secondary'];
    expect(steps.map((step) => parseFloat(getComputedStyle(sample(`font-size-${step}`)).fontSize))).toEqual(expected);
    const specimens = scope.querySelectorAll('[data-type]');
    expect(specimens).toHaveLength(30);
    for (const [name, style] of roleStyles) {
      sample(name).after(probe);
      probe.removeAttribute('style');
      Object.assign(probe.style, style);
      const actual = getComputedStyle(probe);
      const expectedStyle = getComputedStyle(sample(name));
      for (const property of [
        'fontSize',
        'lineHeight',
        'letterSpacing',
        'fontWeight',
        'fontFamily',
        'fontVariantNumeric',
        'wordSpacing',
      ] as const) {
        expect(actual[property], `${name} ${property}`).toBe(expectedStyle[property]);
      }
    }
    for (const specimen of specimens) {
      const style = getComputedStyle(specimen);
      const size = parseFloat(style.fontSize);
      expect(parseFloat(style.lineHeight)).toBeCloseTo(lineBoxes[size]);
      const tracking = size >= 28 ? -0.025 : (trackingBySize[size] ?? 0);
      expect(parseFloat(style.letterSpacing) || 0).toBeCloseTo(tracking * size);
    }
  }
  expect(getComputedStyle(sample('control-font-size-data')).fontVariantNumeric).toBe('tabular-nums');
  expect(getComputedStyle(sample('control-font-size-code')).fontFamily).toContain('monospace');
  expect(getComputedStyle(sample('control-font-size-display')).fontWeight).toBe('700');
  expect(getComputedStyle(sample('control-font-size-label')).fontWeight).toBe('500');
  scope.removeAttribute('data-density');
  root.style.fontSize = '20px';
  expect(getComputedStyle(sample('control-font-size-body')).lineHeight).toBe('35px');
});

it('applies and clears the Storybook spacing override on mounted text and portaled content', () => {
  function Paragraph() {
    return <p style={{ fontSize: '20px', margin: 0, lineHeight: 1.2 }}>Read the release notes</p>;
  }
  function Preview({ textSpacing }: { textSpacing: string }) {
    return withTheme(Paragraph, { globals: { theme: 'light', textSpacing } });
  }
  const portal = render(<Paragraph />);
  const view = render(<Preview textSpacing="normal" />);
  const sample = view.container.querySelector('p')!;
  view.rerender(<Preview textSpacing="stress" />);
  for (const element of [sample, portal.container.querySelector('p')!]) {
    const style = getComputedStyle(element);
    expect(style.lineHeight).toBe('30px');
    expect(style.letterSpacing).toBe('2.4px');
    expect(style.wordSpacing).toBe('3.2px');
    expect(style.marginBlockEnd).toBe('40px');
  }
  view.rerender(<Preview textSpacing="normal" />);
  expect(view.container.querySelector('p')).toBe(sample);
  expect(getComputedStyle(sample).lineHeight).toBe('24px');
  expect(getComputedStyle(sample).marginBlockEnd).toBe('0px');
});

it('wraps spacious type role specimens within a narrow catalogue', () => {
  const Story = TypeRoles.render as () => ReactElement;
  const view = render(
    <div data-density="spacious" style={{ width: 256 }}>
      <Story />
    </div>,
  );
  const scope = view.container.firstElementChild as HTMLElement;
  expect(scope.scrollWidth).toBeLessThanOrEqual(scope.clientWidth);
  expect(getComputedStyle(tokenSample(scope, '--ui-control-font-size-display', 'row').sample).fontSize).toBe('48px');
});
