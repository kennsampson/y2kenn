import { useRef } from 'react';
import { gsap, setMotion, useMotion, useMotionOn } from '../lib/gsap.js';

// Pauses or restores every animation on the site.
export default function MotionToggle() {
  const on = useMotionOn();
  const ref = useRef(null);
  useMotion(
    () => {
      gsap.from(ref.current.querySelector('svg'), {
        rotation: -90,
        transformOrigin: '50% 50%',
        duration: 0.3,
        ease: 'back.out(2)',
      });
    },
    { scope: ref }
  );
  return (
    <button
      ref={ref}
      type="button"
      className="motion-toggle"
      onClick={() => setMotion(!on)}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
        {on ? (
          <path d="M6 4h4v16H6zM14 4h4v16h-4z" />
        ) : (
          <path d="M6 3v18l15-9z" />
        )}
      </svg>
      <span className="motion-word">Motion {on ? 'on' : 'off'}</span>
    </button>
  );
}
