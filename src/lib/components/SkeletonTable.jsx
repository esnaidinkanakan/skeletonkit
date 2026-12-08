import { Skeleton } from './Skeleton.jsx';
import { SkeletonAvatar } from './SkeletonAvatar.jsx';
import { cx, naturalWidth, staggerDelay } from '../utils.js';

/**
 * Data table placeholder. Uses CSS grid so columns always line up.
 *
 * <SkeletonTable rows={6} columns={5} checkbox avatarColumn actions />
 */
export function SkeletonTable({
  rows = 5,
  columns = 4,
  header = true,
  checkbox = false,
  avatarColumn = false,
  actions = false,
  columnTemplate,
  striped = false,
  density = 'comfortable',
  bordered = true,
  stagger = false,
  className,
  style,
  ...skeletonProps
}) {
  const cols = [];
  if (checkbox) cols.push('28px');
  for (let c = 0; c < columns; c++) cols.push(c === 0 && avatarColumn ? 'minmax(0,1.8fr)' : 'minmax(0,1fr)');
  if (actions) cols.push('64px');

  const template = columnTemplate ?? cols.join(' ');

  const renderCells = (rowIndex, isHeader) => {
    const cells = [];
    if (checkbox) {
      cells.push(<Skeleton key="cb" {...skeletonProps} width={16} height={16} radius={4} />);
    }
    for (let c = 0; c < columns; c++) {
      const delay = staggerDelay(stagger, rowIndex);
      if (isHeader) {
        cells.push(<Skeleton key={c} {...skeletonProps} width={c === 0 ? '45%' : '55%'} height="0.7em" delay={delay} />);
      } else if (c === 0 && avatarColumn) {
        cells.push(<SkeletonAvatar key={c} {...skeletonProps} size={30} withText delay={delay} />);
      } else {
        cells.push(
          <Skeleton
            key={c}
            {...skeletonProps}
            width={`${Math.round(parseFloat(naturalWidth(rowIndex + c * 2, 3)) * 0.78)}%`}
            height="0.8em"
            delay={delay}
          />
        );
      }
    }
    if (actions) {
      cells.push(
        <span key="act" className="sk-table__actions">
          {!isHeader && (
            <>
              <Skeleton {...skeletonProps} width={22} height={22} radius={6} />
              <Skeleton {...skeletonProps} width={22} height={22} radius={6} />
            </>
          )}
        </span>
      );
    }
    return cells;
  };

  return (
    <div
      className={cx(
        'sk-table',
        `sk-table--${density}`,
        striped && 'sk-table--striped',
        bordered && 'sk-table--bordered',
        className
      )}
      style={{ '--sk-cols': template, ...style }}
      role="presentation"
    >
      {header && <div className="sk-table__row sk-table__row--head">{renderCells(0, true)}</div>}
      {Array.from({ length: rows }, (_, r) => (
        <div key={r} className="sk-table__row">
          {renderCells(r + 1, false)}
        </div>
      ))}
    </div>
  );
}
