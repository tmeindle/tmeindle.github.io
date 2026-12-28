import type { Meta, StoryObj } from '@stack/storybook-config/react';
import React from 'react';

import {
  fontFamilyMono,
  fontFamilySans,
  fontFamilySerif,
  fontSize10,
  fontSize12,
  fontSize13,
  fontSize14,
  fontSize16,
  fontSize18,
  fontSize20,
  fontSize24,
  fontSize28,
  fontSize32,
  fontSize36,
  fontSize40,
  fontSize48,
  fontSize60,
  fontWeightBlack,
  fontWeightBold,
  fontWeightExtraBold,
  fontWeightExtraLight,
  fontWeightLight,
  fontWeightMedium,
  fontWeightRegular,
  fontWeightSemiBold,
  fontWeightThin,
  letterSpacingClose,
  letterSpacingSlight,
  letterSpacingNormal,
  letterSpacingTight,
  letterSpacingTighter,
  letterSpacingWide,
  letterSpacingWider,
  letterSpacingWidest,
  lineHeightLoose,
  lineHeightNone,
  lineHeightNormal,
  lineHeightRelaxed,
  lineHeightSnug,
  lineHeightTight,
} from 'ui-theme/typography';
import * as controls from 'ui-theme/controls';
import * as semantic from 'ui-theme/semantic';
import * as base from 'ui-theme/typography';

import { Catalogue, Filter, Section, TokenRow } from './support/Catalogue';
import { ModeContext } from './support/ResolvedTokenValue';
import { stepRank } from './support/stepRank';
import styles from './Typography.module.scss';

// ---------------------------------------------------------------------------
// Meta
// ---------------------------------------------------------------------------
const meta: Meta = {
  title: 'Theme/Typography',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Density pairs each size with a proportional line height and letter spacing. Roles add family and weight. Use the text spacing toolbar to check wrapping and clipping.',
      },
    },
  },
};

export default meta;

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

const FONT_FAMILIES = [
  {
    label: 'Sans',
    name: 'fontFamilySans',
    token: fontFamilySans,
  },
  {
    label: 'Serif',
    name: 'fontFamilySerif',
    token: fontFamilySerif,
  },
  {
    label: 'Mono',
    name: 'fontFamilyMono',
    token: fontFamilyMono,
  },
];

const FONT_SIZES = [
  { label: '10', name: 'fontSize10', token: fontSize10 },
  { label: '12', name: 'fontSize12', token: fontSize12 },
  { label: '13', name: 'fontSize13', token: fontSize13 },
  { label: '14', name: 'fontSize14', token: fontSize14 },
  { label: '16', name: 'fontSize16', token: fontSize16 },
  { label: '18', name: 'fontSize18', token: fontSize18 },
  { label: '20', name: 'fontSize20', token: fontSize20 },
  { label: '24', name: 'fontSize24', token: fontSize24 },
  { label: '28', name: 'fontSize28', token: fontSize28 },
  { label: '32', name: 'fontSize32', token: fontSize32 },
  { label: '36', name: 'fontSize36', token: fontSize36 },
  { label: '40', name: 'fontSize40', token: fontSize40 },
  { label: '48', name: 'fontSize48', token: fontSize48 },
  { label: '60', name: 'fontSize60', token: fontSize60 },
];

const FONT_WEIGHTS = [
  { label: 'Thin', name: 'fontWeightThin', token: fontWeightThin },
  { label: 'Extra Light', name: 'fontWeightExtraLight', token: fontWeightExtraLight },
  { label: 'Light', name: 'fontWeightLight', token: fontWeightLight },
  { label: 'Regular', name: 'fontWeightRegular', token: fontWeightRegular },
  { label: 'Medium', name: 'fontWeightMedium', token: fontWeightMedium },
  { label: 'Semi Bold', name: 'fontWeightSemiBold', token: fontWeightSemiBold },
  { label: 'Bold', name: 'fontWeightBold', token: fontWeightBold },
  { label: 'Extra Bold', name: 'fontWeightExtraBold', token: fontWeightExtraBold },
  { label: 'Black', name: 'fontWeightBlack', token: fontWeightBlack },
];

const LINE_HEIGHTS = [
  { label: 'None', name: 'lineHeightNone', token: lineHeightNone },
  { label: 'Tight', name: 'lineHeightTight', token: lineHeightTight },
  { label: 'Snug', name: 'lineHeightSnug', token: lineHeightSnug },
  { label: 'Normal', name: 'lineHeightNormal', token: lineHeightNormal },
  { label: 'Relaxed', name: 'lineHeightRelaxed', token: lineHeightRelaxed },
  { label: 'Loose', name: 'lineHeightLoose', token: lineHeightLoose },
];

const LETTER_SPACINGS = [
  { label: 'Tighter', name: 'letterSpacingTighter', token: letterSpacingTighter },
  { label: 'Tight', name: 'letterSpacingTight', token: letterSpacingTight },
  { label: 'Close', name: 'letterSpacingClose', token: letterSpacingClose },
  { label: 'Slight', name: 'letterSpacingSlight', token: letterSpacingSlight },
  { label: 'Normal', name: 'letterSpacingNormal', token: letterSpacingNormal },
  { label: 'Wide', name: 'letterSpacingWide', token: letterSpacingWide },
  { label: 'Wider', name: 'letterSpacingWider', token: letterSpacingWider },
  { label: 'Widest', name: 'letterSpacingWidest', token: letterSpacingWidest },
];

const SAMPLE_TEXT = 'The quick brown fox jumps over the lazy dog';

type Story = StoryObj<typeof meta>;
const roleExamples = {
  display: [controls.controlFontSizeDisplay, 'Annual report'],
  page: [controls.controlFontSizePage, 'Project overview'],
  section: [controls.controlFontSizeSection, 'Upcoming releases'],
  title: [controls.controlFontSizeTitle, 'Review changes'],
  subheading: [controls.controlFontSizeSubheading, 'Release schedule'],
  body: [
    controls.controlFontSizeBody,
    'Your team can review the changes before the next release. You can still edit the schedule.',
  ],
  label: [controls.controlFontSizeLabel, 'Release date'],
  supporting: [controls.controlFontSizeSupporting, 'Use your local time zone.'],
  caption: [controls.controlFontSizeCaption, 'Updated 12 minutes ago'],
  data: [controls.controlFontSizeData, '1,101.08 / 8,883.92'],
  code: [controls.controlFontSizeCode, 'const draft = true;'],
} as const;

function TypeSample({ name, token, children }: { name: string; token?: string; children: React.ReactNode }) {
  // Subscribe to inherited density changes, including those outside the React tree.
  React.useContext(ModeContext);
  const sample = React.useRef<HTMLDivElement>(null);
  const [metrics, setMetrics] = React.useState('');
  const measure = React.useCallback(() => {
    const element = sample.current;
    if (!element) return;
    const { fontSize, lineHeight, fontWeight, letterSpacing } = getComputedStyle(element);
    const leading = Math.round(parseFloat(lineHeight) * 100) / 100;
    setMetrics([`${fontSize} / ${leading}px`, fontWeight, letterSpacing].join(' \u00b7 '));
  }, []);
  // The spacing toolbar can change tracking without changing the sample's box.
  React.useLayoutEffect(measure);
  React.useLayoutEffect(() => {
    const element = sample.current;
    if (!element) return undefined;
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [measure]);
  return (
    <TokenRow name={name} token={token ?? name} metrics={metrics} expandable>
      <div className={styles.sample} data-type={token?.slice('var(--ui-'.length, -1) ?? name} ref={sample}>
        {children}
      </div>
    </TokenRow>
  );
}
function TypeCatalogue({ includeBase = false }: { includeBase?: boolean }) {
  const [grid, setGrid] = React.useState(false);
  const [selected, setSelected] = React.useState('All');
  const show = (section: string) => selected === 'All' || selected === section;
  return (
    <Catalogue
      title={includeBase ? 'Typography' : 'Type roles'}
      category="Theme / Typography"
      description="Change Density to see which base tokens each semantic step selects. Open Metrics for the complete type style."
      tools={
        <label>
          <input type="checkbox" checked={grid} onChange={(event) => setGrid(event.currentTarget.checked)} /> Show 4px
          grid
        </label>
      }
    >
      <Filter
        groups={['Text roles', 'Actions and inputs', 'Semantic scale', ...(includeBase ? ['Base tokens'] : [])]}
        selected={selected}
        onSelect={setSelected}
      />
      <div className={grid ? styles.grid : undefined}>
        {show('Text roles') && (
          <Section title="Text roles" tier="Control" kind="type">
            {Object.entries(roleExamples).map(([name, [token, example]]) => (
              <TypeSample key={name} name={name} token={token}>
                {example}
              </TypeSample>
            ))}
          </Section>
        )}
        {show('Actions and inputs') && (
          <Section title="Actions and inputs" tier="Control" kind="type">
            {['sm', 'md', 'lg'].map((size) => (
              <React.Fragment key={size}>
                <TypeSample name={`action-${size}`}>Save changes</TypeSample>
                <TypeSample name={`input-${size}`}>Release candidate 12</TypeSample>
              </React.Fragment>
            ))}
          </Section>
        )}
        {show('Semantic scale') && (
          <Section title="Semantic scale" tier="Semantic" kind="type">
            {Object.entries(semantic)
              .filter(([name]) => name.startsWith('fontSize'))
              .sort(([a], [b]) => stepRank(a) - stepRank(b))
              .map(([name, token]) => (
                <TypeSample key={name} name={name} token={token}>
                  Plan the next release
                </TypeSample>
              ))}
          </Section>
        )}
        {includeBase && show('Base tokens') && <BaseScale />}
      </div>
    </Catalogue>
  );
}

export const TypeRoles: Story = { render: () => <TypeCatalogue /> };

type Group = 'Font Families' | 'Font Sizes' | 'Font Weights' | 'Line Heights' | 'Letter Spacing';

const groups = {
  'Font Families': FONT_FAMILIES,
  'Font Sizes': FONT_SIZES,
  'Font Weights': FONT_WEIGHTS,
  'Line Heights': [
    ...Object.entries(base)
      .filter(([name]) => /^lineHeight\d/.test(name))
      .map(([name, token]) => ({ name, token, label: `${name.slice(10)}px box` })),
    ...LINE_HEIGHTS,
  ],
  'Letter Spacing': LETTER_SPACINGS,
};

function BaseScale({ only }: { only?: Group }) {
  return (
    <>
      {Object.entries(groups)
        .filter(([group]) => !only || group === only)
        .map(([group, entries]) => (
          <Section key={group} title={group} tier="Base" kind="type">
            {entries.map(({ name, token, label }) => {
              const style: React.CSSProperties = { fontFamily: semantic.fontFamilyBody, fontSize: 16, lineHeight: 1.5 };
              if (group === 'Font Families') style.fontFamily = token;
              if (group === 'Font Sizes') style.fontSize = token;
              if (group === 'Font Weights') style.fontWeight = Number(token);
              if (group === 'Line Heights') style.lineHeight = token;
              if (group === 'Letter Spacing') style.letterSpacing = token;
              return (
                <TokenRow key={name} name={name} token={token} label={label}>
                  <span style={style}>
                    {group === 'Font Sizes' ? 'Aa' : SAMPLE_TEXT}
                    {group === 'Line Heights' && (
                      <>
                        <br />
                        {SAMPLE_TEXT}
                      </>
                    )}
                  </span>
                </TokenRow>
              );
            })}
          </Section>
        ))}
    </>
  );
}

function baseStory(group: Group): Story {
  return {
    render: () => (
      <Catalogue
        title={`Base ${group.toLowerCase()}`}
        category="Theme / Typography / Base"
        description="These values stay fixed across densities and color schemes. Relative units still respect the reader’s font size."
      >
        <BaseScale only={group} />
      </Catalogue>
    ),
  };
}
export const FontFamilies: Story = baseStory('Font Families');
export const FontSizes: Story = baseStory('Font Sizes');
export const FontWeights: Story = baseStory('Font Weights');
export const LineHeights: Story = baseStory('Line Heights');
export const LetterSpacings: Story = baseStory('Letter Spacing');
export const AllTypography: Story = { render: () => <TypeCatalogue includeBase /> };
