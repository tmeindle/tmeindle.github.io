import React, { useContext, useLayoutEffect, useRef, useState } from 'react';

import * as semantic from 'ui-theme/semantic';

import { ModeContext, ResolvedTokenValue } from './ResolvedTokenValue';
import { tokenSource, typeSources, type Modes } from './tokenSources';
import styles from './Catalogue.module.scss';

export function Catalogue({
  title,
  description,
  category,
  tools,
  children,
}: {
  title: string;
  category: string;
  description: string;
  tools?: React.ReactNode;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<Modes>({ density: 'standard', theme: 'light' });
  useLayoutEffect(() => {
    const element = ref.current!;
    const system = window.matchMedia('(prefers-color-scheme: dark)');
    const read = () => {
      const preset = element.closest<HTMLElement>('[data-density]')?.dataset.density;
      const density = preset === 'condensed' || preset === 'spacious' ? preset : 'standard';
      const theme = getComputedStyle(element).colorScheme === 'dark' ? 'dark' : 'light';
      setMode((previous) => (previous.density === density && previous.theme === theme ? previous : { density, theme }));
    };
    read();
    const observer = new MutationObserver(read);
    for (let host: HTMLElement | null = element; host; host = host.parentElement) {
      observer.observe(host, { attributeFilter: ['data-density', 'data-theme'] });
    }
    system.addEventListener('change', read);
    return () => {
      observer.disconnect();
      system.removeEventListener('change', read);
    };
  }, []);
  return (
    <ModeContext.Provider value={mode}>
      <div className={styles.page} ref={ref}>
        <div className={styles.inner}>
          <header className={styles.header}>
            <div className={styles.eyebrow}>
              <span>{category}</span>
              <span className={styles.mode}>
                {mode.density} density · {mode.theme} theme
              </span>
            </div>
            <div className={styles.title}>
              <h2>{title}</h2>
              {tools}
            </div>
            <p>{description}</p>
          </header>
          {children}
        </div>
      </div>
    </ModeContext.Provider>
  );
}

export function Filter({
  groups,
  selected,
  onSelect,
}: {
  groups: string[];
  selected: string;
  onSelect: (name: string) => void;
}) {
  if (groups.length < 2) return null;
  return (
    <div role="group" aria-label="Show sections" className={styles.filter} data-long={groups.length > 6 || undefined}>
      <label>
        Section
        <select value={selected} onChange={(event) => onSelect(event.currentTarget.value)}>
          <option value="All">All sections</option>
          {groups.map((name) => (
            <option value={name} key={name}>
              {name}
            </option>
          ))}
        </select>
      </label>
      {['All', ...groups].map((name) => (
        <button key={name} type="button" aria-pressed={name === selected} onClick={() => onSelect(name)}>
          {name}
        </button>
      ))}
    </div>
  );
}

type Tier = 'Control' | 'Semantic' | 'Base';
export function Section({
  title,
  tier,
  children,
  kind,
}: {
  title: string;
  tier: Tier;
  children: React.ReactNode;
  kind?: 'type' | 'fixed';
}) {
  return (
    <section className={styles.section}>
      <h3>{title}</h3>
      <div className={styles.table} role="region" aria-label={title} data-tier={tier} data-kind={kind}>
        <div className={styles.columns}>
          {tier === 'Control' && <span>Control</span>}
          {tier !== 'Base' && <span>Semantic</span>}
          <span>Base</span>
          <span>Preview</span>
          <span>Live value</span>
        </div>
        {children}
      </div>
    </section>
  );
}

function TypeDetails({ token }: { token: string }) {
  const mode = useContext(ModeContext);
  return (
    <div className={styles.details}>
      <div className={styles.detail}>
        <b>Metric</b>
        <b>Semantic</b>
        <b>Base</b>
        <b>Semantic value</b>
      </div>
      {typeSources(token, mode).map(({ label, semantic: name, base, divisor }) => (
        <div key={label} className={styles.detail}>
          <b>{label}</b>
          <span data-label="Semantic">{name}</span>
          <span data-label="Base">
            {base}
            {divisor && ` / ${divisor}`}
          </span>
          <span data-label="Value">
            <ResolvedTokenValue token={semantic[name as keyof typeof semantic]} />
          </span>
        </div>
      ))}
      <p>Word spacing inherits from the reader. Line height is a ratio of the base line box to the font size.</p>
    </div>
  );
}

export function TokenRow({
  token,
  name,
  children,
  metrics,
  expandable,
  label,
}: {
  token: string;
  name: string;
  children: React.ReactNode;
  label?: string;
  metrics?: string;
  expandable?: boolean;
}) {
  const mode = useContext(ModeContext);
  const [expanded, setExpanded] = useState(false);
  const id = React.useId();
  const alias = token.startsWith('var(');
  const source = alias || expandable ? tokenSource(token, mode) : undefined;
  const property = alias ? token.slice(4, -1) : (source?.control ?? name);
  const title = label ?? source?.control ?? source?.semantic ?? name.replace(/(\d+)$/, ' $1');
  const origin = source ? 'Semantic' : 'Base';
  const live = alias || !source ? token : semantic[source.semantic as keyof typeof semantic];
  return (
    <div className={styles.row} data-token={property}>
      <div className={styles.cells}>
        <span className={styles.first} data-label={source?.control ? 'Control' : origin}>
          <span className={styles.key}>{!alias && source?.control ? name.replace('-', ' ') : title}</span>
        </span>
        <code className={styles.property}>{property}</code>
        {source?.control && (
          <span className={styles.reference} data-label="Semantic">
            <span>{source.semantic}</span>
            <small>{semantic[source.semantic as keyof typeof semantic].slice(4, -1)}</small>
          </span>
        )}
        {source && (
          <span className={styles.reference} data-label="Base">
            <span>{source.base}</span>
            {source.palette && <small>{source.palette}</small>}
            <small>{source.value}</small>
          </span>
        )}
        {expandable && (
          <span className={styles.metrics}>
            {metrics}
            <button
              type="button"
              className={styles.disclosure}
              aria-controls={id}
              aria-expanded={expanded}
              aria-label={`Metrics for ${name}`}
              onClick={() => setExpanded(!expanded)}
            >
              Metrics
            </button>
          </span>
        )}
        {expandable && (
          <div className={styles.expansion} id={id} hidden={!expanded}>
            {expanded && <TypeDetails token={token} />}
          </div>
        )}
      </div>
      {children}
      <ResolvedTokenValue token={live} className={styles.value} />
    </div>
  );
}

export function BaseName({ token }: { token: string }) {
  const source = tokenSource(token, useContext(ModeContext));
  return (
    <span className={styles.baseName}>
      {source.base}
      {source.opacity}
    </span>
  );
}
