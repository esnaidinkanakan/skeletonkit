import { Skeleton } from './Skeleton.jsx';
import { SkeletonAvatar } from './SkeletonAvatar.jsx';
import { SkeletonText } from './SkeletonText.jsx';
import { cx, toSize } from '../utils.js';

/**
 * Card placeholder built from media, header, body and actions.
 *
 * <SkeletonCard media avatar lines={3} actions={2} />
 * <SkeletonCard layout="horizontal" media mediaWidth={140} />
 */
export function SkeletonCard({
  layout = 'vertical',
  media = true,
  mediaHeight = 168,
  mediaWidth = 160,
  avatar = false,
  title = true,
  lines = 3,
  actions = 0,
  footer = false,
  bordered = true,
  padding = 18,
  stagger = false,
  className,
  style,
  ...skeletonProps
}) {
  const horizontal = layout === 'horizontal';
  const shared = { ...skeletonProps };

  return (
    <div
      className={cx('sk-card', horizontal && 'sk-card--horizontal', bordered && 'sk-card--bordered', className)}
      style={{ '--sk-card-pad': toSize(padding), ...style }}
      role="presentation"
    >
      {media && (
        <Skeleton
          {...shared}
          containerClassName="sk-card__media"
          width={horizontal ? toSize(mediaWidth) : '100%'}
          height={horizontal ? '100%' : toSize(mediaHeight)}
          radius={0}
        />
      )}

      <div className="sk-card__body">
        {avatar && <SkeletonAvatar {...shared} size={36} withText stagger={stagger} />}

        <SkeletonText
          {...shared}
          heading={title}
          lines={lines}
          stagger={stagger}
          headingWidth={horizontal ? '70%' : '58%'}
        />

        {actions > 0 && (
          <div className="sk-card__actions">
            {Array.from({ length: actions }, (_, i) => (
              <Skeleton key={i} {...shared} width={i === 0 ? 96 : 72} height={34} radius={8} />
            ))}
          </div>
        )}
      </div>

      {footer && !horizontal && (
        <div className="sk-card__footer">
          <Skeleton {...shared} width={88} height="0.75em" />
          <Skeleton {...shared} width={52} height="0.75em" />
        </div>
      )}
    </div>
  );
}
