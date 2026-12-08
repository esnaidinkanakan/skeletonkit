import { useSkeletonTheme } from '../SkeletonTheme.jsx';
import { cx, toSize } from '../utils.js';

/**
 * The base building block. Every other component is made of these.
 *
 * Height defaults to the current line height (it renders a zero-width
 * character), so <h2><Skeleton /></h2> automatically matches heading size.
 */
export function Skeleton({
  width,
  height,
  radius,
  circle = false,
  inline = false,
  count = 1,
  animation,
  duration,
  delay,
  direction,
  baseColor,
  highlightColor,
  enableAnimation,
  className,
  containerClassName,
  style,
}) {
  const theme = useSkeletonTheme();

  const anim =
    (enableAnimation ?? theme.enableAnimation ?? true)
      ? (animation ?? theme.animation ?? 'shimmer')
      : 'none';

  const vars = {};
  const base = baseColor ?? theme.baseColor;
  const highlight = highlightColor ?? theme.highlightColor;
  const dur = duration ?? theme.duration;
  const r = radius ?? theme.radius;
  if (base) vars['--sk-base'] = base;
  if (highlight) vars['--sk-highlight'] = highlight;
  if (dur != null) vars['--sk-duration'] = typeof dur === 'number' ? `${dur}s` : dur;
  if (delay != null) vars['--sk-delay'] = typeof delay === 'number' ? `${delay}s` : delay;
  if (r != null && !circle) vars['--sk-radius'] = toSize(r);

  const dir = direction ?? theme.direction;

  const whole = Math.max(1, Math.ceil(count));
  const fraction = count % 1;

  const elements = Array.from({ length: whole }, (_, i) => {
    const isPartial = fraction > 0 && i === whole - 1;
    const w = isPartial
      ? width != null
        ? `calc(${toSize(width)} * ${fraction})`
        : `${fraction * 100}%`
      : toSize(width);

    return (
      <span
        key={i}
        className={cx(
          'sk',
          `sk--${anim}`,
          circle && 'sk--circle',
          inline && 'sk--inline',
          dir === 'rtl' && 'sk--rtl',
          className
        )}
        style={{ ...vars, width: w, height: toSize(height), ...style }}
      >
        &zwnj;
      </span>
    );
  });

  return (
    <span className={cx('sk-container', inline && 'sk-container--inline', containerClassName)} aria-hidden="true">
      {elements}
    </span>
  );
}
