import { useEffect, type RefObject } from "react";

/** Calls `onReachEnd` whenever the sentinel element scrolls into view while `enabled`. */
export function useInfiniteScroll(
  sentinelRef: RefObject<HTMLElement | null>,
  enabled: boolean,
  onReachEnd: () => void,
  rootMargin: string,
): void {
  useEffect(() => {
    if (!enabled) return;
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) onReachEnd();
      },
      { rootMargin },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [sentinelRef, enabled, onReachEnd, rootMargin]);
}
