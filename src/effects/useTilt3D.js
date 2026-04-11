import { useCallback, useRef } from 'react';

/**
 * Lightweight 3D tilt effect hook.
 * Returns handlers to attach to any element — no heavy dependencies.
 * 
 * @param {Object} options
 * @param {number} options.maxTilt - Maximum tilt angle in degrees (default 8)
 * @param {number} options.scale - Hover scale factor (default 1.03)
 * @param {string} options.glowColor - Glow color on hover (default rgba(212,175,55,0.25))
 * @param {number} options.speed - Transition duration in ms (default 300)
 */
export function useTilt3D({
  maxTilt = 8,
  scale = 1.03,
  glowColor = 'rgba(212, 175, 55, 0.25)',
  speed = 300,
} = {}) {
  const ref = useRef(null);

  const handleMouseMove = useCallback((e) => {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateY = ((x - centerX) / centerX) * maxTilt;
    const rotateX = ((centerY - y) / centerY) * maxTilt;

    el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${scale}, ${scale}, ${scale})`;
    el.style.boxShadow = `0 15px 35px rgba(0,0,0,0.35), 0 0 20px ${glowColor}`;
    el.style.transition = `transform ${speed * 0.3}ms ease-out, box-shadow ${speed * 0.3}ms ease-out`;
  }, [maxTilt, scale, glowColor, speed]);

  const handleMouseLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;

    el.style.transform = '';
    el.style.boxShadow = '';
    el.style.transition = `transform ${speed}ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow ${speed}ms cubic-bezier(0.22, 1, 0.36, 1)`;
  }, [speed]);

  return {
    ref,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
  };
}

export default useTilt3D;
