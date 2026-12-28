import type { Meta, StoryObj } from '@stack/storybook-config/react';
import React from 'react';
import Color from 'colorjs.io';

import * as palette from 'ui-theme/palette';

import { families as anchors, lightness } from '../src/tokens/base/palette.json';
import { Catalogue, Filter } from './support/Catalogue';
import styles from './Palette.module.scss';

const meta = {
  title: 'Theme/Palette',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'These fixed sRGB swatches are generated in OKLCH. Semantic colors select a shade for each theme.',
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

type Family = keyof typeof anchors;
type Step = keyof typeof lightness;
const families = Object.keys(anchors) as Family[];
const steps = Object.keys(lightness) as Step[];

function shade(family: Family, step: Step) {
  const name = `palette${family}${step}` as const;
  return {
    name,
    label: `${family} ${step}`,
    hex: palette[name],
    anchor: anchors[family].step === Number(step),
  };
}

const absolutes = [
  { name: 'paletteNeutralWhite', label: 'White', hex: palette.paletteNeutralWhite, anchor: false },
  { name: 'paletteNeutralBlack', label: 'Black', hex: palette.paletteNeutralBlack, anchor: false },
];

function Details({ swatch }: { swatch: (typeof absolutes)[number] }) {
  const color = new Color(swatch.hex);
  const contrast = (against: string) => color.contrast(against, 'WCAG21').toFixed(2);
  return (
    <div className={styles.details}>
      <div className={styles.preview} style={{ backgroundColor: swatch.hex }} />
      <div>
        <strong>
          {swatch.label}
          {swatch.anchor && ' (anchor)'}
        </strong>
        <code>{swatch.hex}</code>
        <code>{swatch.name}</code>
      </div>
      <code>{color.to('oklch').toString({ precision: 5 })}</code>
      <span>
        On white <b>{contrast(palette.paletteNeutralWhite)}:1</b>
      </span>
      <span>
        On Neutral 900 <b>{contrast(palette.paletteNeutral900)}:1</b>
      </span>
    </div>
  );
}

function Scales() {
  const group = React.useId();
  const [selected, setSelected] = React.useState(shade('Coral', '600'));
  return (
    <>
      <fieldset className={styles.scales}>
        <legend>Select a swatch to inspect its values. Each dot marks the anchor for its family.</legend>
        <div className={styles.head} aria-hidden="true">
          <span>Family</span>
          {steps.map((step) => (
            <span key={step}>{step}</span>
          ))}
        </div>
        {families.map((family) => (
          <div className={styles.row} key={family}>
            <strong>{family}</strong>
            {steps.map((step) => {
              const swatch = shade(family, step);
              return (
                <label key={step} title={`${swatch.label} ${swatch.hex}`}>
                  <input
                    type="radio"
                    name={group}
                    value={swatch.name}
                    aria-label={swatch.label + (swatch.anchor ? ' anchor' : '')}
                    checked={selected.name === swatch.name}
                    onChange={() => setSelected(swatch)}
                    style={{ backgroundColor: swatch.hex }}
                  />
                  {swatch.anchor && <i aria-hidden="true" />}
                  <span aria-hidden="true">{step}</span>
                </label>
              );
            })}
          </div>
        ))}
      </fieldset>
      <div className={styles.selected} aria-live="polite">
        <Details swatch={selected} />
      </div>
    </>
  );
}

function Palette({ family }: { family?: Family }) {
  const [section, setSection] = React.useState('All');
  const visible = family ?? section;
  return (
    <Catalogue
      title={family ? `${family} palette` : 'Color palette'}
      category="Theme / Base"
      description="Each family starts with one anchor and generates fifteen more shades in OKLCH. Neutral uses a curve tuned for text and surfaces."
      tools={!family && <Filter groups={families} selected={section} onSelect={setSection} />}
    >
      {visible === 'All' && <Scales />}
      {families
        .filter((name) => name === visible)
        .map((name) => (
          <section className={styles.group} key={name}>
            <h3>{name}</h3>
            {steps.map((step) => (
              <Details key={step} swatch={shade(name, step)} />
            ))}
          </section>
        ))}
      {(visible === 'All' || visible === 'Neutral') && (
        <section className={styles.group}>
          <h3>Absolute white and black</h3>
          {absolutes.map((swatch) => (
            <Details key={swatch.name} swatch={swatch} />
          ))}
        </section>
      )}
    </Catalogue>
  );
}

export const AllColors: Story = { render: () => <Palette /> };
export const Neutral: Story = { render: () => <Palette family="Neutral" /> };
export const Sky: Story = { render: () => <Palette family="Sky" /> };
export const Green: Story = { render: () => <Palette family="Green" /> };
export const Red: Story = { render: () => <Palette family="Red" /> };
