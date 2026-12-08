import { useEffect, useState } from 'react';
import { cx } from '../utils.js';

/**
 * Swaps a skeleton for real content when loading finishes.
 *
 * - delay:       wait N ms before showing the skeleton (fast loads never flash)
 * - minDuration: once shown, keep the skeleton at least N ms (no flicker)
 * - fade:        fade the real content in
 *
 * <SkeletonGate loading={isLoading} fallback={<SkeletonCard />}>
 *   <ProductCard data={data} />
 * </SkeletonGate>
 */
export function SkeletonGate({
  loading,
  fallback,
  children,
  delay = 0,
  minDuration = 0,
  fade = true,
  label = 'Loading content',
  className,
}) {
  const [showSkeleton, setShowSkeleton] = useState(loading && delay === 0);
  const [shownAt, setShownAt] = useState(loading && delay === 0 ? Date.now() : null);

  useEffect(() => {
    let t;
    if (loading && !showSkeleton) {
      t = setTimeout(() => {
        setShowSkeleton(true);
        setShownAt(Date.now());
      }, delay);
    } else if (!loading && showSkeleton) {
      const remaining = Math.max(0, minDuration - (Date.now() - (shownAt ?? 0)));
      t = setTimeout(() => {
        setShowSkeleton(false);
        setShownAt(null);
      }, remaining);
    }
    return () => clearTimeout(t);
  }, [loading, showSkeleton, delay, minDuration, shownAt]);

  if (showSkeleton) {
    return (
      <div className={cx('sk-gate', className)} role="status" aria-busy="true" aria-live="polite">
        <span className="sk-sr-only">{label}</span>
        {fallback}
      </div>
    );
  }

  // Still loading but inside the delay window: render nothing yet.
  if (loading) return null;

  return <div className={cx('sk-gate', fade && 'sk-gate--fade', className)}>{children}</div>;
}
