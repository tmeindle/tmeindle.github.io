import type { ReactElement } from 'react';
import { cleanup, render } from '@stack/vitest-config/@testing-library/react';
import { afterEach, expect, it } from '@stack/vitest-config/vitest';

import * as tokens from 'ui-theme';

import '../../.storybook/preview.scss';
import * as colors from '../../stories/Colors.stories';
import * as core from '../../stories/Core.stories';
import * as palette from '../../stories/Palette.stories';
import * as spacing from '../../stories/Spacing.stories';
import * as typography from '../../stories/Typography.stories';

type CatalogueSample = {
  label: HTMLElement;
  property?: HTMLElement;
  value: HTMLElement;
  receiver: HTMLElement;
  paintProperty?: 'background-color' | 'border-radius' | 'box-shadow' | 'transition-duration';
  propertyName: string;
};

type CatalogueFixture = {
  name: string;
  stories: Record<string, unknown>;
  selectSamples: (container: HTMLElement) => CatalogueSample[];
};

function child(element: HTMLElement, index: number, description: string): HTMLElement {
  const result = element.children.item(index);
  if (!(result instanceof HTMLElement)) {
    throw new Error(`Expected ${description} to be present in the rendered catalogue.`);
  }
  return result;
}

function parent(element: HTMLElement): HTMLElement {
  if (!element.parentElement) throw new Error('Expected token details in the rendered catalogue.');
  return element.parentElement;
}

function properties(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>('code')).filter(
    (element) => element.textContent?.trim().startsWith('--ui-') || Object.hasOwn(tokens, element.textContent.trim()),
  );
}

function rowSample(property: HTMLElement): CatalogueSample {
  const details = parent(property);
  const row = parent(details);
  const propertyName = property.textContent.trim();
  let paintProperty: CatalogueSample['paintProperty'];
  if (propertyName.startsWith('--ui-radius-')) paintProperty = 'border-radius';
  else if (propertyName.endsWith('-shadow')) paintProperty = 'box-shadow';
  else if (propertyName.startsWith('--ui-duration-')) paintProperty = 'transition-duration';
  return {
    label: child(details, 0, 'token label'),
    property,
    value: child(row, row.children.length - 1, 'resolved token value'),
    receiver: paintProperty ? child(row, 1, 'semantic appearance specimen') : row,
    paintProperty,
    propertyName,
  };
}

const catalogues: CatalogueFixture[] = [
  {
    name: 'Colors',
    stories: colors,
    selectSamples: (container) =>
      properties(container).map((property) => {
        const details = parent(property);
        return {
          label: child(details, 0, 'color token label'),
          property,
          value: child(details, 2, 'resolved color value'),
          receiver: child(parent(details), 0, 'color preview'),
          paintProperty: 'background-color' as const,
          propertyName: property.textContent.trim(),
        };
      }),
  },
  {
    name: 'Core',
    stories: core,
    selectSamples: (container) => [
      ...properties(container).map(rowSample),
      // Elevation displays its token label and resolved shadow without a
      // separate CSS-property caption, in both Elevation and AllCore.
      ...Array.from(container.querySelectorAll<HTMLElement>('code'))
        .filter((element) => /^surface-(?:flat|low|medium|high|highest)$/.test(element.textContent?.trim() ?? ''))
        .map((label) => {
          const row = parent(label);
          return {
            label,
            value: child(row, row.children.length - 1, 'resolved elevation value'),
            receiver: child(row, 0, 'elevation preview'),
            propertyName: row.dataset.shadow!,
          };
        }),
    ],
  },
  {
    name: 'Palette',
    stories: palette,
    selectSamples: (container) =>
      properties(container).map((property) => {
        const details = parent(property);
        return {
          label: child(details, 0, 'palette shade name'),
          property,
          value: child(details, 1, 'resolved palette value'),
          receiver: child(parent(details), 0, 'palette preview'),
          paintProperty: 'background-color' as const,
          propertyName: property.textContent.trim(),
        };
      }),
  },
  { name: 'Spacing', stories: spacing, selectSamples: (container) => properties(container).map(rowSample) },
  { name: 'Typography', stories: typography, selectSamples: (container) => properties(container).map(rowSample) },
];

const cases = catalogues.flatMap((catalogue) =>
  Object.entries(catalogue.stories)
    .filter(([name]) => name !== 'default')
    .flatMap(([storyName, story]) =>
      (['light', 'dark'] as const).flatMap((theme) =>
        (['root', 'nested'] as const).map((boundary) => ({ ...catalogue, storyName, story, theme, boundary })),
      ),
    ),
);

function rgbChannels(color: string): number[] {
  const match = color.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/);
  if (!match) throw new Error(`Expected an opaque computed rgb() color, received ${color}.`);
  return match.slice(1).map(Number);
}

function contrast(foreground: number[], background: number[]): number {
  const luminance = (color: number[]) => {
    const linear = color.map((byte) => {
      const channel = byte / 255;
      return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
    });
    return linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722;
  };
  const a = luminance(foreground);
  const b = luminance(background);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

function readableText(element: HTMLElement, catalogue: HTMLElement, description: string): void {
  expect(element.textContent?.trim().length, `${description} text`).toBeGreaterThan(0);
  expect(element.getClientRects().length, `${description} visibility`).toBeGreaterThan(0);

  const style = getComputedStyle(element);
  const foreground = rgbChannels(style.color);
  const opacity = Number(style.opacity);
  let surface: HTMLElement | null = element;
  while (surface && getComputedStyle(surface).backgroundColor === 'rgba(0, 0, 0, 0)') {
    surface = surface.parentElement;
  }
  expect(surface, `${description} opaque catalogue surface`).toBeInstanceOf(HTMLElement);
  expect(catalogue.contains(surface), `${description} backdrop belongs to the catalogue`).toBe(true);

  for (let ancestor: HTMLElement | null = element; ancestor; ancestor = ancestor.parentElement) {
    const ancestorStyle = getComputedStyle(ancestor);
    if (ancestor !== surface) {
      expect(ancestorStyle.backgroundColor, `${description} transparent text backdrop`).toBe('rgba(0, 0, 0, 0)');
    }
    if (ancestor !== element) {
      expect(ancestorStyle.opacity, `${description} ancestor opacity`).toBe('1');
    }
    if (ancestor === surface) break;
  }

  const background = rgbChannels(getComputedStyle(surface!).backgroundColor);
  const composited = foreground.map((channel, index) => channel * opacity + background[index] * (1 - opacity));
  expect(contrast(foreground, background), `${description} full-opacity control`).toBeGreaterThanOrEqual(4.5);
  expect(contrast(composited, background), `${description} composited contrast`).toBeGreaterThanOrEqual(4.5);
}

function receivingValue(sample: CatalogueSample): void {
  const { ownerDocument } = sample.receiver;
  const ownerWindow = ownerDocument.defaultView!;
  const receiverStyle = ownerWindow.getComputedStyle(sample.receiver);
  const token = tokens[sample.propertyName as keyof typeof tokens];
  const resolved = typeof token === 'string' ? token : receiverStyle.getPropertyValue(sample.propertyName).trim();
  expect(resolved, `${sample.propertyName} receiving CSS custom property`).not.toBe('');
  expect(sample.value.textContent?.trim(), `${sample.propertyName} resolved CSS custom-property value`).toBe(resolved);

  if (sample.paintProperty) {
    // Normalize the serialized receiving value independently of the story's
    // swatch declaration and the caption helper, using the native CSS engine.
    const control = ownerDocument.createElement('span');
    control.style.setProperty(sample.paintProperty, resolved);
    parent(sample.receiver).append(control);
    try {
      expect(receiverStyle.getPropertyValue(sample.paintProperty), `${sample.propertyName} preview paint`).toBe(
        ownerWindow.getComputedStyle(control).getPropertyValue(sample.paintProperty),
      );
    } finally {
      control.remove();
    }
  }
}

const originalTheme = document.documentElement.getAttribute('data-theme');
const originalStyle = document.documentElement.getAttribute('style');

afterEach(() => {
  cleanup();
  if (originalTheme === null) document.documentElement.removeAttribute('data-theme');
  else document.documentElement.setAttribute('data-theme', originalTheme);
  if (originalStyle === null) document.documentElement.removeAttribute('style');
  else document.documentElement.setAttribute('style', originalStyle);
});

it.each(['light', 'dark'])('keeps secondary and status text readable on active and elevated %s surfaces', (theme) => {
  const scope = document.createElement('div');
  scope.dataset.theme = theme;
  document.body.append(scope);
  try {
    const style = getComputedStyle(scope);
    for (const surface of [
      'color-surface-active',
      'surface-flat',
      'surface-low',
      'surface-medium',
      'surface-high',
      'surface-highest',
    ]) {
      scope.style.backgroundColor = `var(--ui-${surface})`;
      const background = rgbChannels(style.backgroundColor);
      for (const role of ['text-secondary', 'success-text', 'warning-text', 'error-text', 'info-text']) {
        scope.style.color = `var(--ui-color-${role})`;
        expect(contrast(rgbChannels(style.color), background), `${role} on ${surface}`).toBeGreaterThanOrEqual(4.5);
      }
    }
  } finally {
    scope.remove();
  }
});

it.each(['light', 'dark'])('distinguishes the Section field from its fill and the %s canvas', (theme) => {
  document.documentElement.dataset.theme = theme;
  const Story = colors.AllColors.render as () => ReactElement;
  const view = render(<Story />);
  const field = view.getByRole('combobox', { name: 'Section' });
  const style = getComputedStyle(field);
  const edge = rgbChannels(style.borderTopColor);
  const canvas = getComputedStyle(view.container.firstElementChild!).backgroundColor;
  expect(contrast(edge, rgbChannels(style.backgroundColor))).toBeGreaterThanOrEqual(3);
  expect(contrast(edge, rgbChannels(canvas))).toBeGreaterThanOrEqual(3);
});

it.each(cases)(
  '$name.$storyName keeps headings and token text readable in an opposite-color host ($theme $boundary)',
  (fixture) => {
    const oppositeTheme = fixture.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = fixture.boundary === 'root' ? fixture.theme : oppositeTheme;
    const StoryContent = (fixture.story as { render: () => ReactElement }).render;
    const hostStyle =
      fixture.theme === 'dark'
        ? { background: tokens.paletteNeutralWhite, color: tokens.paletteNeutral900 }
        : { background: tokens.paletteNeutral950, color: tokens.paletteNeutral50 };
    const view = render(
      <div data-theme={fixture.boundary === 'nested' ? fixture.theme : undefined} style={hostStyle}>
        <StoryContent />
      </div>,
    );

    try {
      const catalogue = child(child(view.container, 0, 'embedding host'), 0, 'catalogue surface');
      for (const heading of view.getAllByRole('heading')) {
        readableText(heading, catalogue, `${fixture.name}.${fixture.storyName} heading ${heading.textContent}`);
      }

      const samples = fixture.selectSamples(catalogue);
      expect(samples.length, `${fixture.name}.${fixture.storyName} rendered token samples`).toBeGreaterThan(0);
      for (const sample of samples) {
        const displayedElements = {
          label: sample.label,
          ...(sample.property ? { property: sample.property } : {}),
          value: sample.value,
        };
        const elements = Object.values(displayedElements);
        expect(new Set(elements).size, `${sample.propertyName} distinct token captions`).toBe(elements.length);
        receivingValue(sample);
        for (const [kind, element] of Object.entries(displayedElements)) {
          readableText(element, catalogue, `${fixture.name}.${fixture.storyName} ${sample.propertyName} ${kind}`);
        }
      }

      for (const statusSample of catalogue.querySelectorAll<HTMLElement>('section[data-status-pairs] p')) {
        readableText(statusSample, catalogue, `${fixture.name}.${fixture.storyName} status pairing`);
      }
    } finally {
      view.unmount();
    }
  },
);
