import type { ReactElement } from 'react';
import { cleanup, fireEvent, render, waitFor, within } from '@stack/vitest-config/@testing-library/react';
import { afterEach, expect, it } from '@stack/vitest-config/vitest';

import * as type from 'ui-theme/typography';
import * as controls from 'ui-theme/controls';
import * as semantic from 'ui-theme/semantic';
import * as colors from 'ui-theme/colors';
import * as palette from 'ui-theme/palette';

import { AllColors } from '../../stories/Palette.stories';
import { StatusColors } from '../../stories/Colors.stories';
import { ControlSpacing } from '../../stories/Spacing.stories';
import { TypeRoles } from '../../stories/Typography.stories';
import { tokenSource, typeSources } from '../../stories/support/tokenSources';
import '../../.storybook/preview.scss';

afterEach(cleanup);

it('traces every public reference to its actual source for all six presets', () => {
  const scope = document.createElement('div');
  document.body.append(scope);
  try {
    for (const theme of ['light', 'dark'] as const) {
      for (const density of ['condensed', 'standard', 'spacious'] as const) {
        const mode = { density, theme };
        Object.assign(scope.dataset, mode);
        const style = getComputedStyle(scope);
        for (const [name, token] of Object.entries(controls)) {
          if (typeof token === 'string') {
            const source = tokenSource(token, mode);
            const target = semantic[source.semantic as keyof typeof semantic];
            expect(source.control).toBe(name);
            expect(style.getPropertyValue(token.slice(4, -1)), name).toBe(style.getPropertyValue(target.slice(4, -1)));
          }
        }
        for (const [name, token] of Object.entries({ ...semantic, ...colors })) {
          const source = tokenSource(token, mode);
          expect(source.semantic).toBe(name);
          expect(source.control).toBeUndefined();
          const live = style.getPropertyValue(token.slice(4, -1)).trim();
          if (source.divisor) {
            const font = type[source.divisor as keyof typeof type];
            expect(parseFloat(live), name).toBeCloseTo(parseFloat(source.value) / parseFloat(font));
          } else if (name.startsWith('color') || name.startsWith('surface')) {
            if (name.startsWith('color')) expect(Object.hasOwn(palette, source.base), name).toBe(true);
            else if (!['none', 'transparent'].includes(source.value))
              expect(source.palette, name).toMatch(/^paletteNeutral/);
            const property = name.startsWith('surface') && name.endsWith('Shadow') ? 'box-shadow' : 'background-color';
            scope.style.setProperty(property, source.value);
            const expected = style.getPropertyValue(property);
            scope.style.setProperty(property, token);
            expect(style.getPropertyValue(property), name).toBe(expected);
          } else if (name.startsWith('fontFamily')) {
            scope.style.fontFamily = source.value;
            const expected = style.fontFamily;
            scope.style.fontFamily = token;
            expect(style.fontFamily, name).toBe(expected);
          } else {
            expect(live.replace(/\s/g, ''), name).toBe(source.value.replace(/\s/g, ''));
          }
        }
        expect(typeSources(controls.controlFontSizeDisplay, mode)[3].base).toBe('fontWeightBold');
        expect(typeSources('action-md', mode)[3].base).toBe('fontWeightSemiBold');
        expect(typeSources('input-md', mode)[3].base).toBe('fontWeightRegular');
      }
    }
  } finally {
    scope.remove();
  }
});

it('keeps the source path and actual override distinct while a mounted disclosure changes density', async () => {
  const Story = TypeRoles.render as () => ReactElement;
  const view = render(
    <div data-density="standard" style={{ width: 320 }}>
      <Story />
    </div>,
  );
  const scope = view.container.firstElementChild as HTMLElement;
  const row = scope.querySelector<HTMLElement>('[data-token="--ui-control-font-size-body"]')!;
  const button = within(row).getByRole('button', { name: 'Metrics for body' });
  fireEvent.click(button);
  expect(button.getAttribute('aria-expanded')).toBe('true');
  expect(row.textContent).toContain('fontSizeMd');
  expect(row.textContent).toContain('lineHeight24 / fontSize16');
  expect(row.textContent).toContain('letterSpacingNormal');
  expect(row.textContent).toContain('fontFamilySans');
  expect(row.textContent).toContain('fontWeightRegular');
  scope.style.setProperty('--ui-control-font-size-body', '23px');
  scope.dataset.density = 'spacious';
  await waitFor(() => expect(row.textContent).toContain('lineHeight28 / fontSize18'));
  expect(row.lastElementChild!.textContent).toBe('23px');
  expect(row.textContent).toContain('fontSizeMd');
  expect(scope.scrollWidth).toBe(scope.clientWidth);
  fireEvent.click(button);
  expect(button.getAttribute('aria-expanded')).toBe('false');
  fireEvent.change(view.getByRole('combobox', { name: 'Section' }), { target: { value: 'Actions and inputs' } });
  expect(view.queryByRole('region', { name: 'Text roles' })).toBeNull();
  expect(view.getByText('action(md)').closest('[data-token]')!.textContent).toContain('fontSizeSm');
});

it('follows the selected density and theme without guessing identities from matching values', async () => {
  const Story = ControlSpacing.render as () => ReactElement;
  const view = render(
    <div data-theme="light" data-density="standard">
      <Story />
    </div>,
  );
  const scope = view.container.firstElementChild as HTMLElement;
  const panel = scope.querySelector('[data-token="--ui-control-panel-inset"]')!;
  const popover = scope.querySelector('[data-token="--ui-control-popover-surface"]')!;
  expect(panel.textContent).toContain('spacingMd');
  expect(panel.textContent).toContain('spacing16');
  expect(popover.textContent).toContain('surfaceHigh');
  expect(popover.textContent).toContain('elevation3LightSurface');
  scope.dataset.theme = 'dark';
  scope.dataset.density = 'condensed';
  await waitFor(() => expect(panel.textContent).toContain('spacing12'));
  expect(popover.textContent).toContain('elevation3DarkSurface');
  expect(popover.textContent).toContain('paletteNeutral750');
  expect(popover.lastElementChild!.textContent).toBe(
    getComputedStyle(scope).getPropertyValue('--ui-control-popover-surface').trim(),
  );
});

it('shows the palette reference selected by the receiving color scope', async () => {
  const Story = StatusColors.render as () => ReactElement;
  const view = render(
    <div data-theme="light">
      <Story />
    </div>,
  );
  const warning = view.getByText('--ui-color-warning').parentElement!.parentElement!;
  expect(warning.textContent).toContain('paletteCoral600');
  const scope = view.container.firstElementChild as HTMLElement;
  scope.dataset.theme = 'dark';
  await waitFor(() => expect(warning.textContent).toContain('paletteAmber400'));
  expect(warning.textContent).toContain(getComputedStyle(scope).getPropertyValue('--ui-color-warning').trim());
});

it('shows every numbered swatch with the same fixed paint on both canvases', () => {
  const Story = AllColors.render as () => ReactElement;
  const view = render(
    <div data-theme="light" style={{ width: 320 }}>
      <Story />
    </div>,
  );
  const scope = view.container.firstElementChild as HTMLElement;
  const radios = view.getAllByRole('radio') as HTMLInputElement[];
  expect(radios).toHaveLength(208);
  expect(view.getAllByRole('radio', { name: /anchor/ })).toHaveLength(13);
  const probe = scope.appendChild(document.createElement('span'));
  for (const theme of ['light', 'dark']) {
    scope.dataset.theme = theme;
    for (const swatch of radios) {
      probe.style.backgroundColor = palette[swatch.value as keyof typeof palette];
      expect(getComputedStyle(swatch).backgroundColor, swatch.value).toBe(getComputedStyle(probe).backgroundColor);
    }
  }
  fireEvent.click(view.getByRole('radio', { name: 'Sky 600 anchor' }));
  expect(view.getByText('paletteSky600')).toBeVisible();
  expect(view.getByText(palette.paletteSky600)).toBeVisible();
  fireEvent.click(view.getByRole('radio', { name: 'Neutral 500 anchor' }));
  expect(view.getByText('Neutral 500 (anchor)')).toBeVisible();
  expect(view.getByText(palette.paletteNeutral500)).toBeVisible();
  expect(scope.scrollWidth).toBe(scope.clientWidth);
  fireEvent.change(view.getByRole('combobox', { name: 'Section' }), { target: { value: 'Ocean' } });
  expect(view.getByText('paletteOcean0')).toBeVisible();
  expect(view.getByText('paletteOcean950')).toBeVisible();
});
