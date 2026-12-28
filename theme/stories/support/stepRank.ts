// Module exports are alphabetical. Keep the catalogue in scale order even under local overrides.
const steps = [
  '5xs',
  '4xs',
  '3xs',
  '2xs',
  'Xs',
  'Sm',
  'Secondary',
  'Base',
  'Inset',
  'Md',
  'Lg',
  'Xl',
  '2xl',
  '3xl',
  '4xl',
  '5xl',
  '6xl',
  '7xl',
];

export function stepRank(label: string) {
  const index = steps.findIndex((step) => label.endsWith(step));
  return index === -1 ? steps.length : index;
}
