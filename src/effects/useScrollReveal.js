import { useEffect, useRef } from 'react';

/**
 * Intersection Observer based scroll reveal.
 * Adds a `visible` class when element enters viewport.
 *
 * @param {Object} options
 * @param {number} options.threshold - How much of element must be visible (0 to 1)
 * @param {string} options.rootMargin - Margin around root
 */
export function useScrollReveal({ threshold = 0.1, rootMargin = '0px 0px -40px 0px' } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      el.classList.add('scroll-visible');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('scroll-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin }
    );

    observer.observe(el);

    return () => {
      observer.unobserve(el);
    };
  }, [threshold, rootMargin]);

  return ref;
}

export default useScrollReveal;
