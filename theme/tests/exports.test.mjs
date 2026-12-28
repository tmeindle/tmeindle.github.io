import assert from 'node:assert/strict';
import { mkdtemp, readFile, readdir, realpath, rm, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const ts = require('typescript');
const sass = require('sass-embedded');
const { default: Color } = require('colorjs.io');

// eslint-disable-next-line import-x/extensions -- Node requires the explicit .cjs extension.
const { paletteSource } = require('../scripts/generate-palette.cjs');
// eslint-disable-next-line import-x/extensions -- Node's CommonJS resolution requires the explicit .cjs extension.
const { main: generate } = require('../scripts/generate-theme-variables.cjs');

const packageRoot = fileURLToPath(new URL('../', import.meta.url));

test('the checked-in palette has thirteen ordered OKLCH scales and two absolutes', async () => {
  const source = await readFile(path.join(packageRoot, 'src/tokens/base/_palette.scss'), 'utf8');
  assert.equal(source.replaceAll('\r\n', '\n'), paletteSource());
  const colors = new Map(
    Array.from(source.matchAll(/^\$Palette(\w+): (#[0-9a-f]{6});/gm), ([, name, hex]) => [name, hex]),
  );
  const steps = [0, 50, 100, 150, 200, 250, 300, 400, 500, 600, 700, 750, 800, 850, 900, 950];
  const families = [
    'Red',
    'Coral',
    'Amber',
    'Gold',
    'Lime',
    'Green',
    'Ocean',
    'Sky',
    'Slate',
    'Indigo',
    'Violet',
    'Rose',
    'Neutral',
  ];
  assert.equal(colors.size, 210);
  assert.equal(new Set(colors.values()).size, 210);
  assert.equal(colors.get('NeutralWhite'), '#ffffff');
  assert.equal(colors.get('NeutralBlack'), '#000000');
  const settings = JSON.parse(await readFile(path.join(packageRoot, 'src/tokens/base/palette.json'), 'utf8'));
  assert.deepEqual(Object.keys(settings.families), families);
  assert.deepEqual(settings.families.Neutral, { step: 500, hex: '#6b7280', profile: 'neutral' });
  for (const family of families) {
    const anchor = settings.families[family];
    assert.equal(colors.get(family + anchor.step), anchor.hex);
    let previous = 1;
    for (const step of steps) {
      const key = family + step;
      assert(colors.has(key), key);
      const [lightness] = new Color(colors.get(key)).to('oklch').coords;
      assert(lightness < previous && lightness > 0, key);
      previous = lightness;
    }
  }
  const darkSurfaces = [900, 850, 800, 750, 700].map(
    (step) => new Color(colors.get(`Neutral${step}`)).to('oklch').coords,
  );
  for (const [index, [lightness, chroma]] of darkSurfaces.entries()) {
    assert(chroma < 0.04, 'Dark surfaces stay low in chroma');
    if (index > 0) assert(lightness - darkSurfaces[index - 1][0] >= 0.03, 'Dark elevation steps stay distinct');
  }
  assert.equal(colors.get('Coral500'), '#f86500');
  assert(new Color(colors.get('Coral600')).contrast(colors.get('NeutralWhite'), 'WCAG21') >= 4.5);
  assert.equal(colors.get('Red600'), '#dc2626');
});

test('generated root and every JS subpath load natively and match the Sass token API', async () => {
  const parent = await realpath(tmpdir());
  const outputDir = await mkdtemp(path.join(parent, 'ui-theme-exports-'));
  try {
    await generate({ outputDir });
    await writeFile(path.join(outputDir, 'package.json'), '{"type":"module"}');
    await Promise.all(
      (await readdir(outputDir))
        .filter((name) => name.endsWith('.ts'))
        .map(async (filename) => {
          const source = await readFile(path.join(outputDir, filename), 'utf8');
          const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext } });
          await writeFile(path.join(outputDir, filename.replace(/\.ts$/, '.js')), outputText);
        }),
    );
    const manifest = JSON.parse(await readFile(path.join(packageRoot, 'package.json'), 'utf8'));
    const modules = new Map();
    await Promise.all(
      Object.entries(manifest.exports)
        .filter(([, target]) => typeof target === 'object' && target.default?.endsWith('.js'))
        .map(async ([subpath, target]) => {
          const module = await import(pathToFileURL(path.join(outputDir, path.basename(target.default))).href);
          assert(Object.keys(module).length > 0, `${subpath} must expose tokens`);
          modules.set(subpath, module);
        }),
    );
    const root = modules.get('.');
    assert.deepEqual(root.breakpoints, { mobile: 0, tablet: 640, desktop: 1024 });
    assert.equal(root.breakpoints, modules.get('./core').breakpoints);
    const { typographyRoles, ...controlTokens } = modules.get('./controls');
    assert.equal(root.typographyRoles, typographyRoles);
    assert.deepEqual(Object.keys(typographyRoles).sort(), [
      'action',
      'body',
      'caption',
      'code',
      'data',
      'display',
      'input',
      'label',
      'page',
      'section',
      'subheading',
      'supporting',
      'title',
    ]);
    for (const variants of [typographyRoles.action, typographyRoles.input]) {
      assert.deepEqual(Object.keys(variants), ['sm', 'md', 'lg']);
    }
    assert.deepEqual(typographyRoles.body, {
      fontSize: root.controlFontSizeBody,
      lineHeight: root.lineHeightMd,
      letterSpacing: root.letterSpacingMd,
      fontFamily: root.fontFamilyBody,
      fontWeight: root.fontWeightBody,
    });
    assert.equal(typographyRoles.data.fontVariantNumeric, 'tabular-nums');
    assert.equal(typographyRoles.code.fontFamily, root.fontFamilyCode);
    assert.equal(typographyRoles.action.md.fontWeight, root.fontWeightAction);
    assert.equal(typographyRoles.input.md.wordSpacing, 'inherit');
    await Promise.all(
      ['core', 'elevation', 'palette', 'typography', 'colors', 'semantic', 'controls'].map(async (family) => {
        let source = await readFile(path.join(packageRoot, 'src/variables', `_${family}.scss`), 'utf8');
        if (['core', 'elevation', 'palette', 'typography'].includes(family)) {
          source += await readFile(path.join(packageRoot, 'src/tokens/base', `_${family}.scss`), 'utf8');
        }
        // Compile each declared name through the public entry, including
        // aliases, so the assertion covers the value a Sass caller receives.
        const probes = Array.from(
          source.matchAll(/^\$([A-Za-z0-9]+):/gm),
          ([, name]) => `--${name[0].toLowerCase() + name.slice(1)}: #{meta.inspect(tokens.$${name})};`,
        );
        const { css } = sass.compileString(
          `@use 'sass:meta'; @use 'variables/${family}' as tokens; :root { ${probes.join('\n')} }`,
          { loadPaths: [path.join(packageRoot, 'src')] },
        );
        const expected = Object.fromEntries(
          Array.from(css.matchAll(/--(\w+): (.*);/g), ([, name, value]) => [name, value]),
        );
        assert.equal(Object.keys(expected).length, probes.length);
        if (family === 'core') {
          const widths = Object.entries(root.breakpoints).map(([name, width]) => `${name}: ${width}px`);
          assert.equal(expected.breakpoints, `(${widths.join(', ')})`);
          expected.breakpoints = root.breakpoints;
        }
        const tokens = family === 'controls' ? controlTokens : { ...modules.get(`./${family}`) };
        assert.deepEqual(tokens, expected);
        for (const [name, value] of Object.entries(expected)) assert.equal(root[name], value);
      }),
    );
    // Semantic colors resolve differently in the light/dark mixins. Generated
    // hover documentation must not present the last parsed mixin as universal.
    const colorSource = await readFile(path.join(outputDir, 'colors.ts'), 'utf8');
    const colorDocs = Array.from(colorSource.matchAll(/\* CSS Custom Property: ([^\n]+)/g), ([, comment]) => comment);
    assert.equal(colorDocs.length, Object.keys(modules.get('./colors')).length);
    for (const comment of colorDocs) {
      assert.match(comment, /theme-dependent/i);
      assert.doesNotMatch(comment, /=>|#[a-f0-9]{3,}/i);
    }

    assert.equal(root.spacing16, '1rem');
    assert.equal(root.paletteNeutralWhite, '#ffffff');
    assert.equal(root.fontSize14, '0.875rem');
    assert.match(root.fontFamilySans, /Segoe UI.*Helvetica Neue.*sans-serif/);
    assert.equal(root.elevation0LightShadow, 'none');
    for (const [depth, step] of [900, 850, 800, 750, 700].entries()) {
      assert.equal(root[`elevation${depth}DarkSurface`], root[`paletteNeutral${step}`]);
    }
    assert.equal(root.elevation3LightShadow, '0 8px 24px -4px rgba(17, 24, 39, 0.16)');
    assert.equal(root.fontSizeMd, 'var(--ui-font-size-md)');
    assert.equal(root.lineHeightMd, 'var(--ui-line-height-md)');
    assert.equal(root.letterSpacingMd, 'var(--ui-letter-spacing-md)');
    assert.equal(root.controlFontSizeCode, 'var(--ui-control-font-size-code)');
    assert.equal(root.controlFontSizeBody, 'var(--ui-control-font-size-body)');
    assert.equal(root.heightMd, 'var(--ui-height-md)');
    const steps = ['5xs', '4xs', '3xs', '2xs', 'Xs', 'Sm', 'Md', 'Lg', 'Xl', '2xl', '3xl', '4xl', '5xl'];
    for (const prefix of ['size', 'spacing']) {
      const entries = Object.entries(modules.get('./semantic')).filter(
        ([name]) => name.startsWith(prefix) && !/^spacing(Inset|Inline)/.test(name),
      );
      assert.deepEqual(
        Object.fromEntries(entries),
        Object.fromEntries(steps.map((step) => [prefix + step, `var(--ui-${prefix}-${step.toLowerCase()})`])),
      );
    }
    for (const role of ['Action', 'Input']) {
      for (const variant of ['Sm', 'Md', 'Lg']) {
        assert.equal(
          root[`control${role}MinWidth${variant}`],
          `var(--ui-control-${role.toLowerCase()}-min-width-${variant.toLowerCase()})`,
        );
      }
    }
    assert.equal(root.controlPanelInset, 'var(--ui-control-panel-inset)');
    for (const name of Object.keys(modules.get('./controls'))) {
      assert.doesNotMatch(name, /^control(?:Spacing|Height|FontSize(?:Sm|Md|Lg)$)/);
    }
    for (const level of ['Flat', 'Low', 'Medium', 'High', 'Highest']) {
      const surface = `surface${level}`;
      const property = `--ui-surface-${level.toLowerCase()}`;
      assert.equal(root[surface], `var(${property})`);
      assert.equal(root[`${surface}Border`], `var(${property}-border)`);
      assert.equal(root[`${surface}Shadow`], `var(${property}-shadow)`);
    }
    assert.equal(
      Object.keys(modules.get('./semantic')).some((name) => name.startsWith('elevation')),
      false,
    );
    assert.equal(root.controlPopoverShadow, 'var(--ui-control-popover-shadow)');
    for (const subpath of ['./core', './palette', './typography', './elevation']) {
      assert.doesNotMatch(JSON.stringify(modules.get(subpath)), /var\(/);
    }
    for (const value of Object.values(controlTokens)) assert.match(value, /^var\(--ui-control-/);
    for (const value of Object.values(modules.get('./semantic'))) assert.doesNotMatch(value, /^var\(--ui-control-/);
    for (const value of Object.values(root)) {
      if (typeof value === 'string') assert.doesNotMatch(value, /var\(--ui-(base|palette)-/);
    }
    for (const name of Object.keys(modules.get('./typography'))) {
      const property = name.replace(/([A-Z]|\d+)/g, '-$1').toLowerCase();
      assert(!Object.values(root).includes(`var(--ui-${property})`), name);
    }
  } finally {
    const target = await realpath(outputDir);
    assert.equal(path.dirname(target), parent);
    assert(path.basename(target).startsWith('ui-theme-exports-'));
    await rm(target, { recursive: true, force: true });
  }
});
