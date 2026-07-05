"use client";

import { useState, useEffect, useRef, type RefObject } from "react";

/**
 * Anime un compteur de 0 jusqu'à la valeur cible quand l'élément entre dans le viewport.
 * Retourne `{ count, ref }` — attacher `ref` à l'élément DOM à observer.
 */
export function useCountUp(
  target: number,
  duration: number = 1200,
  startOnView: boolean = true
): { count: number; ref: RefObject<HTMLDivElement | null> } {
  const [count, setCount] = useState(0);
  const [hasTriggered, setHasTriggered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!startOnView) {
      // Démarre immédiatement
      animateCount(target, duration, setCount);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasTriggered) {
          setHasTriggered(true);
          animateCount(target, duration, setCount);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration, startOnView, hasTriggered]);

  return { count, ref };
}

function animateCount(
  target: number,
  duration: number,
  onUpdate: (value: number) => void
) {
  const start = performance.now();

  function tick(now: number) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // easing easeOutExpo
    const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
    const current = Math.round(eased * target);
    onUpdate(current);

    if (progress < 1) {
      requestAnimationFrame(tick);
    }
  }

  requestAnimationFrame(tick);
}

/**
 * Hook pour obtenir le ref à attacher à l'élément observé.
 */
export function useCountUpRef() {
  return useRef<HTMLDivElement>(null);
}
