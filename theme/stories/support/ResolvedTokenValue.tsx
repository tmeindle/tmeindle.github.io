import { createContext, useContext, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';

import type { Modes } from './tokenSources';

export const ModeContext = createContext<Modes>({ density: 'standard', theme: 'light' });

/** Shows a fixed value or reads a semantic property at this caption. */
export function ResolvedTokenValue({
  token,
  as: Element = 'span',
  style,
  className,
}: {
  token: string;
  as?: 'span' | 'code';
  style?: CSSProperties;
  className?: string;
}) {
  // The receiving scope can also change outside React through the canvas toolbar.
  useContext(ModeContext);
  const dynamic = token.startsWith('var(');
  const ref = useRef<HTMLElement>(null);
  const [value, setValue] = useState('');

  // Theme decorators and local hosts can change inheritance without changing
  // the token name. Read after every commit, publishing only a changed value.
  // eslint-disable-next-line react-hooks/exhaustive-deps -- Every committed render can change inherited CSS without changing the token prop.
  useLayoutEffect(() => {
    if (!dynamic) return;
    const element = ref.current;
    const ownerWindow = element?.ownerDocument.defaultView;
    if (!element || !ownerWindow) return;

    const property = token.replace(/^var\((--[^)]+)\)$/, '$1');
    const resolved = ownerWindow.getComputedStyle(element).getPropertyValue(property).trim();
    if (value !== resolved) {
      setValue(resolved);
    }
  });

  return (
    <Element className={className} ref={ref} style={style}>
      {dynamic ? value : token}
    </Element>
  );
}
