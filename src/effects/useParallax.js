import { useEffect, useRef, useCallback } from 'react';

/**
 * Subtle mouse-based parallax effect for hero/section containers.
 * Moves the target element slightly opposite to mouse direction for depth.
 *
 * @param {Object} options
 * @param {number} options.intensity - Movement intensity in px (default 15)
 * @param {boolean} options.enabled - Whether the effect is active (default true)
 */
export function useParallax({ intensity = 15, enabled = true } = {}) {
  const ref = useRef(null);
  const rafId = useRef(null);

  const handleMouseMove = useCallback((e) => {
    if (!enabled || !ref.current) return;

    const { innerWidth, innerHeight } = window;
    const x = (e.clientX / innerWidth - 0.5) * 2;   // -1 to 1
    const y = (e.clientY / innerHeight - 0.5) * 2;   // -1 to 1

    if (rafId.current) cancelAnimationFrame(rafId.current);

    rafId.current = requestAnimationFrame(() => {
      if (ref.current) {
        ref.current.style.transform = `translate(${-x * intensity}px, ${-y * intensity}px)`;
      }
    });
  }, [intensity, enabled]);

  const handleMouseLeave = useCallback(() => {
    if (rafId.current) cancelAnimationFrame(rafId.current);
    if (ref.current) {
      ref.current.style.transform = 'translate(0px, 0px)';
      ref.current.style.transition = 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)';
      setTimeout(() => {
        if (ref.current) ref.current.style.transition = '';
      }, 500);
    }
  }, []);

  useEffect(() => {
    if (!enabled) return;

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [handleMouseMove, handleMouseLeave, enabled]);

  return ref;
}

export default useParallax;
