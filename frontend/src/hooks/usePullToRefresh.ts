import { useRef, useState, type RefObject, type TouchEvent } from 'react';

const RESISTANCE = 0.5;
const MAX_PULL = 96;
const DEFAULT_THRESHOLD = 64;

interface PullToRefreshOptions {
  /** Enabled on touch devices (phone/tablet), disabled on desktop PCs. */
  enabled: boolean;
  /** Pull distance required to trigger a refresh. */
  threshold?: number;
}

/**
 * Pull-to-refresh gesture for a scrollable container.
 *
 * The gesture only starts when the container is at the very top, so normal
 * scrolling is never hijacked. Touch handlers are attached by the caller to
 * the scroll container, and the returned values drive a visual indicator.
 */
export function usePullToRefresh(
  scrollRef: RefObject<HTMLElement | null>,
  onRefresh: () => void | Promise<void>,
  { enabled, threshold = DEFAULT_THRESHOLD }: PullToRefreshOptions,
) {
  const startYRef = useRef<number | null>(null);
  const [pullDistance, setPullDistance] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const isAtTop = () => {
    const element = scrollRef.current;
    return !!element && element.scrollTop <= 0;
  };

  const onTouchStart = (event: TouchEvent<HTMLElement>) => {
    if (!enabled || isRefreshing || event.touches.length !== 1 || !isAtTop()) return;
    startYRef.current = event.touches[0].clientY;
  };

  const onTouchMove = (event: TouchEvent<HTMLElement>) => {
    if (startYRef.current === null) return;
    if (!isAtTop()) {
      startYRef.current = null;
      setPullDistance(0);
      return;
    }
    const delta = event.touches[0].clientY - startYRef.current;
    setPullDistance(delta > 0 ? Math.min(delta * RESISTANCE, MAX_PULL) : 0);
  };

  const cancel = () => {
    startYRef.current = null;
    setPullDistance(0);
  };

  const onTouchEnd = async () => {
    if (startYRef.current === null) return;
    const shouldRefresh = pullDistance >= threshold;
    cancel();
    if (!shouldRefresh) return;

    setIsRefreshing(true);
    const startedAt = performance.now();
    try {
      await onRefresh();
    } catch (error) {
      console.error('Pull to refresh failed:', error);
    } finally {
      // Keep the feedback visible long enough to be noticed on fast refetches.
      const remaining = 350 - (performance.now() - startedAt);
      if (remaining > 0) {
        await new Promise((resolve) => setTimeout(resolve, remaining));
      }
      setIsRefreshing(false);
    }
  };

  return {
    pullDistance,
    isRefreshing,
    onTouchStart,
    onTouchMove,
    onTouchEnd,
    onTouchCancel: cancel,
  };
}
