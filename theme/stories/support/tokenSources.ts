import * as semantic from 'ui-theme/semantic';
import * as controls from 'ui-theme/controls';
import * as colors from 'ui-theme/colors';
import * as core from 'ui-theme/core';
import * as typography from 'ui-theme/typography';
import * as elevation from 'ui-theme/elevation';
import * as palette from 'ui-theme/palette';

import layout from '../../src/tokens/controls/_layout.scss?raw';
import surfaces from '../../src/tokens/controls/_surfaces.scss?raw';
import roles from '../../src/tokens/controls/_typography.scss?raw';
import density from '../../src/tokens/semantic/_density.scss?raw';
import scales from '../../src/tokens/semantic/_scales.scss?raw';
import depths from '../../src/tokens/semantic/_surfaces.scss?raw';
import typeScale from '../../src/tokens/semantic/_typography.scss?raw';
import swatches from '../../src/tokens/semantic/_colors.scss?raw';
import samples from '../../src/tokens/base/_elevation.scss?raw';

export type Modes = { density: 'condensed' | 'standard' | 'spacious'; theme: 'light' | 'dark' };
const base: Record<string, string> = { ...core, ...typography, ...elevation, ...palette };
const names = new Map<string, string>(
  Object.entries({ ...semantic, ...controls, ...colors }).flatMap(([name, token]) =>
    typeof token === 'string' ? [[token, name] as const] : [],
  ),
);

// Read the authored references. Matching computed values loses the distinction
// between spacing and sizing, and between different white elevation samples.
function rows(source: string, map: string, columns: number) {
  const body = source.split(`$${map}: (`)[1]?.split(');')[0];
  if (!body) throw new Error(`Missing Sass map $${map}`);
  const result: Record<string, string[]> = {};
  // Only split between entries, so Sass lists may span several lines.
  const lines = body.replace(/\/\/[^\n]*/g, '').split(/,(?=\s*['\w-]+\s*:)/);
  for (const line of lines) {
    const [key, values] = line.replace(/[()']/g, '').trim().split(':');
    const entries = values
      ?.split(/[,\s]+/)
      .filter(Boolean)
      .map((item) => item.replace(/^\w+\.\$([A-Z])/, (_, initial: string) => initial.toLowerCase()));
    if (entries?.length !== columns) throw new Error(`Unexpected $${map} entry: ${line}`);
    result[key] = entries;
  }
  return result;
}

const aliases = { ...rows(layout, 'Radii', 1), ...rows(layout, 'Layout', 1), ...rows(surfaces, 'Surfaces', 1) };
const fixed = rows(scales, 'Scales', 1);
const sizes = rows(density, 'Density', 3);
const schemes = rows(depths, 'SurfaceValues', 2);
// Keep each palette reference and its optional opacity together when reading a pair.
const colorValues = rows(swatches.replace(/rgba\((palette\.\$\w+),\s*([\d.]+)\)/g, '$1@$2'), 'ColorValues', 2);
const elevationColors = new Map(
  Array.from(
    samples.matchAll(/^\$Elevation(\w+): .*?palette\.\$Palette(\w+)(?:,\s*([\d.]+))?/gm),
    ([, suffix, color, alpha]) => [`elevation${suffix}`, `palette${color}${opacityLabel(alpha)}`],
  ),
);

function opacityLabel(alpha?: string) {
  return alpha ? ` (${Math.round(Number(alpha) * 100)}%)` : '';
}
const steps = rows(typeScale, 'Steps', 3);
const metrics = rows(typeScale, 'Metrics', 3);
const textRoles = rows(roles, 'Roles', 2);
const variants = rows(roles, 'Variants', 1);
const properties: Record<string, string> = { ...semantic, ...colors };
const densityIndex = { condensed: 0, standard: 1, spacious: 2 };

export type Source = {
  control?: string;
  semantic: string;
  base: string;
  value: string;
  divisor?: string;
  palette?: string;
  opacity?: string;
};

export function tokenSource(token: string, modes: Modes): Source {
  const key = token.replace(/^var\(--ui-(.*)\)$/, '$1');
  const name = names.get(token);
  const column = densityIndex[modes.density];
  const scheme = modes.theme === 'dark' ? 1 : 0;
  const role = key.startsWith('control-font-size-') && textRoles[key.slice('control-font-size-'.length)];
  const variant = /^(action|input)-(sm|md|lg)$/.exec(token);
  const control = variant ? `${variant[1]}(${variant[2]})` : undefined;
  const step = role ? names.get(`var(--ui-font-size-${role[0]})`) : aliases[key]?.[0];
  const target = variant ? variants[variant[2]][0] : step;
  if (target) {
    return { ...tokenSource(properties[target], modes), control: control ?? name };
  }
  const metric = /^(font-size|line-height|letter-spacing)-(.+)$/.exec(key);
  let primitive =
    sizes[key]?.[column] ??
    fixed[key]?.[0] ??
    schemes[key]?.[scheme] ??
    colorValues[key.replace(/^color-/, '')]?.[scheme];
  let divisor: string | undefined;
  if (metric && steps[metric[2]]) {
    const parts = metrics[steps[metric[2]][column]];
    const index = ['font-size', 'line-height', 'letter-spacing'].indexOf(metric[1]);
    primitive = parts[index];
    if (index === 1) [divisor] = parts;
  }
  const [tokenName, alpha] = (primitive ?? '').split('@');
  const value = base[tokenName];
  if (!name || !value) throw new Error(`Unmapped theme token ${token}`);
  return {
    semantic: name,
    base: tokenName,
    opacity: opacityLabel(alpha),
    value: alpha
      ? value +
        Math.round(Number(alpha) * 255)
          .toString(16)
          .padStart(2, '0')
      : value,
    palette: elevationColors.get(tokenName),
    divisor,
  };
}

export function typeSources(token: string, modes: Modes) {
  const size = tokenSource(token, modes);
  const step = size.semantic.slice('fontSize'.length);
  const role = /^var\(--ui-control-font-size-([\w-]+)\)$/.exec(token)?.[1] ?? '';
  const weight = textRoles[role]?.[1] ?? (token.startsWith('action-') ? 'fontWeightAction' : 'fontWeightBody');
  return [
    { label: 'Size', ...size },
    { label: 'Line height', ...tokenSource(properties[`lineHeight${step}`], modes) },
    { label: 'Letter spacing', ...tokenSource(properties[`letterSpacing${step}`], modes) },
    { label: 'Weight', ...tokenSource(properties[weight], modes) },
    { label: 'Family', ...tokenSource(role === 'code' ? semantic.fontFamilyCode : semantic.fontFamilyBody, modes) },
  ];
}
