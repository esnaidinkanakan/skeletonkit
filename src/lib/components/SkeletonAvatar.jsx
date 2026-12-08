import { Skeleton } from './Skeleton.jsx';
import { cx, staggerDelay, toSize } from '../utils.js';

const SHAPE_RADIUS = { circle: '50%', rounded: '28%', square: '6px' };

/**
 * Avatar placeholder, optionally with name + subtitle lines.
 *
 * <SkeletonAvatar size={48} shape="rounded" withText status />
 */
export function SkeletonAvatar({
  size = 40,
  shape = 'circle',
  withText = false,
  textLines = 2,
  status = false,
  className,
  style,
  ...skeletonProps
}) {
  const px = toSize(size);

  const avatar = (
    <span className="sk-avatar" style={{ width: px, height: px }}>
      <Skeleton
        {...skeletonProps}
        width={px}
        height={px}
        radius={SHAPE_RADIUS[shape] ?? shape}
        className="sk-avatar__img"
      />
      {status && <span className="sk-avatar__status" />}
    </span>
  );

  if (!withText) {
    return (
      <span className={cx('sk-avatar-wrap', className)} style={style}>
        {avatar}
      </span>
    );
  }

  return (
    <div className={cx('sk-avatar-row', className)} style={style}>
      {avatar}
      <div className="sk-avatar-row__text">
        {Array.from({ length: textLines }, (_, i) => (
          <Skeleton
            key={i}
            {...skeletonProps}
            width={i === 0 ? '62%' : '38%'}
            height={i === 0 ? '0.85em' : '0.7em'}
            delay={staggerDelay(skeletonProps.stagger, i + 1)}
          />
        ))}
      </div>
    </div>
  );
}

/**
 * Overlapping stack of avatars.
 *
 * <SkeletonAvatarGroup count={4} size={32} />
 */
export function SkeletonAvatarGroup({ count = 3, size = 32, overlap = 0.3, shape = 'circle', className, ...rest }) {
  const px = typeof size === 'number' ? size : parseFloat(size) || 32;
  return (
    <span className={cx('sk-avatar-group', className)} style={{ '--sk-overlap': `${-px * overlap}px` }}>
      {Array.from({ length: count }, (_, i) => (
        <SkeletonAvatar key={i} size={px} shape={shape} delay={staggerDelay(rest.stagger, i)} {...rest} />
      ))}
    </span>
  );
}
