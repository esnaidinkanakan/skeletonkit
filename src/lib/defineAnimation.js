/**
 * Register a custom skeleton animation at runtime.
 *
 * defineSkeletonAnimation('glow', {
 *   keyframes: `0%,100% { box-shadow: 0 0 0 0 rgba(255,90,31,0) }
 *               50%     { box-shadow: 0 0 0 4px rgba(255,90,31,.25) }`,
 * });
 * <Skeleton animation="glow" />
 *
 * target: 'self'  → animates the skeleton element itself
 *         'sheen' → animates the ::after overlay (for sweeping effects)
 *
 * Prefer plain CSS? Just write `.sk--glow { animation: … }` in your stylesheet —
 * any animation name you pass maps to the class `sk--{name}`.
 */
const registered = new Set();

export function defineSkeletonAnimation(name, { keyframes, timing = 'ease-in-out', target = 'self', sheen } = {}) {
  if (typeof document === 'undefined' || !name || !keyframes) return;
  const safe = String(name).replace(/[^a-z0-9_-]/gi, '');
  if (!safe) return;

  const id = `sk-anim-${safe}`;
  const animation = `sk-custom-${safe} var(--sk-duration, 1.5s) ${timing} var(--sk-delay, 0s) infinite`;
  const selector = target === 'sheen' ? `.sk--${safe}::after` : `.sk--${safe}`;

  const sheenRule =
    target === 'sheen'
      ? `.sk--${safe}::after{content:"";position:absolute;inset:0;background:${
          sheen ?? 'linear-gradient(90deg,transparent,var(--sk-highlight),transparent)'
        };}`
      : '';

  const css = `@keyframes sk-custom-${safe}{${keyframes}}${sheenRule}${selector}{animation:${animation};}`;

  let tag = document.getElementById(id);
  if (!tag) {
    tag = document.createElement('style');
    tag.id = id;
    document.head.appendChild(tag);
  }
  tag.textContent = css;
  registered.add(safe);
  return safe;
}

export const listCustomAnimations = () => [...registered];
