import { useRef } from 'react';
import { enterDelay, gsap, useMotion } from '../lib/gsap.js';

const PITCH = 30;

// Tone on tone dot screen. The dots grow in from the right, and with `ripple`
// they answer the pointer as it enters the section.
export default function Dots({ cols = 27, rows = 15, ripple = false }) {
  const root = useRef(null);
  useMotion(
    ({ hover }) => {
      const dots = gsap.utils.toArray('circle');
      const grid = [rows, cols];
      gsap.from(dots, {
        scale: 0,
        transformOrigin: '50% 50%',
        duration: 0.5,
        ease: 'power2.out',
        delay: enterDelay(),
        stagger: { grid, from: 'end', amount: 0.7 },
      });
      if (!ripple || !hover) return;
      const area = root.current.closest('section');
      let wave;
      const start = (e) => {
        if (e.pointerType === 'touch' || wave?.isActive()) return;
        const box = root.current.getBoundingClientRect();
        const cell = (v, max) =>
          gsap.utils.clamp(0, max - 1, Math.floor(v / PITCH));
        const from =
          cell(e.clientY - box.top, rows) * cols +
          cell(e.clientX - box.left, cols);
        wave = gsap.to(dots, {
          keyframes: { scale: [1, 0.45, 1], ease: 'sine.inOut' },
          transformOrigin: '50% 50%',
          duration: 0.6,
          stagger: { grid, from, amount: 0.8 },
        });
      };
      area.addEventListener('pointerenter', start);
      return () => area.removeEventListener('pointerenter', start);
    },
    { scope: root }
  );
  return (
    <svg
      ref={root}
      className="dots"
      width={cols * PITCH}
      height={rows * PITCH}
      aria-hidden="true"
    >
      {Array.from({ length: rows * cols }, (_, i) => (
        <circle
          key={i}
          cx={(i % cols) * PITCH + PITCH / 2}
          cy={Math.floor(i / cols) * PITCH + PITCH / 2}
          r="12"
        />
      ))}
    </svg>
  );
}
