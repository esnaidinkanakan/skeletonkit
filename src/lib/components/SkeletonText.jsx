import { Skeleton } from './Skeleton.jsx';
import { cx, naturalWidth, staggerDelay, toSize } from '../utils.js';

/**
 * Paragraph placeholder.
 *
 * <SkeletonText lines={4} heading lastLineWidth="45%" />
 */
export function SkeletonText({
  lines = 3,
  heading = false,
  headingWidth = '55%',
  lineHeight = '0.8em',
  gap = '0.65em',
  widths,
  lastLineWidth = '60%',
  stagger = false,
  seed = 0,
  className,
  style,
  ...skeletonProps
}) {
  const total = Math.max(1, lines);

  const widthFor = (i) => {
    if (widths?.[i] != null) return widths[i];
    if (i === total - 1 && total > 1) return lastLineWidth;
    return naturalWidth(i, seed);
  };

  return (
    <div className={cx('sk-text', className)} style={{ '--sk-gap': toSize(gap), ...style }}>
      {heading && (
        <Skeleton
          {...skeletonProps}
          className="sk-text__heading"
          width={headingWidth}
          height="1.35em"
          delay={staggerDelay(stagger, 0)}
        />
      )}
      {Array.from({ length: total }, (_, i) => (
        <Skeleton
          key={i}
          {...skeletonProps}
          width={widthFor(i)}
          height={lineHeight}
          delay={staggerDelay(stagger, i + (heading ? 1 : 0))}
        />
      ))}
    </div>
  );
}
