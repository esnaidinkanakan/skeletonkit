/** Join class names, skipping falsy values. */
export const cx = (...classes) => classes.filter(Boolean).join(' ');

/** Numbers become px, strings pass through untouched. */
export const toSize = (value) =>
  value == null ? undefined : typeof value === 'number' ? `${value}px` : value;

/**
 * Deterministic "natural looking" widths so text/table skeletons
 * don't look like a perfect block — and stay identical between
 * server and client renders (no Math.random).
 */
const WIDTH_PATTERN = [92, 100, 86, 97, 78, 95, 89, 99, 83];
export const naturalWidth = (index, seed = 0) =>
  `${WIDTH_PATTERN[(index + seed) % WIDTH_PATTERN.length]}%`;

/** Build stagger delay for the n-th element in a composite. */
export const staggerDelay = (stagger, index) => {
  if (!stagger) return undefined;
  const step = typeof stagger === 'number' ? stagger : 0.08;
  return `${(index * step).toFixed(2)}s`;
};
