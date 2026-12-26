import { useRef } from 'react';
import { enterDelay, gsap, useMotion } from '../lib/gsap.js';
import Fox from './Fox.jsx';

// One ellipse split in two: the back half sits behind the fox, the front half over it.
const BACK = 'M20 150A330 92 0 0 1 680 150';
const FRONT = 'M680 150A330 92 0 0 1 20 150';

const Orbit = ({ half, d }) => (
  <svg
    className="orbit"
    viewBox="0 0 700 300"
    aria-hidden="true"
    overflow="visible"
  >
    <path
      className={`orbit-${half}`}
      d={d}
      transform="rotate(-14 350 150)"
      fill="none"
      stroke="#21D9ED"
      strokeWidth="7"
    />
  </svg>
);

// The fox sits on top of one of the homepage panels.
export default function FoxSeat() {
  const root = useRef(null);
  useMotion(
    () => {
      gsap
        .timeline({ delay: enterDelay() + 0.55 })
        .from('.fox', { y: 40, opacity: 0, duration: 0.5, ease: 'back.out(2)' })
        .from('.orbit-back', { drawSVG: '0%', duration: 0.4 }, 0.4)
        .from('.orbit-front', { drawSVG: '0%', duration: 0.45 }, 0.75);
    },
    { scope: root }
  );
  return (
    <div className="fox-seat" ref={root}>
      <Orbit half="back" d={BACK} />
      <Fox className="fox" />
      <Orbit half="front" d={FRONT} />
    </div>
  );
}
