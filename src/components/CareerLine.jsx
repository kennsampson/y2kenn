import { useRef } from 'react';
import { career } from '../content/site.js';
import { bend } from '../lib/bend.js';
import { gsap, useMotion } from '../lib/gsap.js';

// Steps up 45 degrees at each move. Nodes sit where each job starts.
const PATH = bend([
  [0, 112],
  [292, 112],
  [324, 80],
  [612, 80],
  [644, 48],
  [932, 48],
  [964, 16],
  [1280, 16],
]);
const NODES = [
  [10, 112],
  [330, 80],
  [650, 48],
  [970, 16],
];

export default function CareerLine() {
  const root = useRef(null);
  useMotion(
    () => {
      const scrollTrigger = {
        trigger: root.current,
        start: 'top 85%',
        end: 'top 35%',
        scrub: 0.4,
      };
      gsap
        .timeline({ defaults: { ease: 'none' }, scrollTrigger })
        .from('path', { drawSVG: '0%', duration: 4 }, 0)
        .from(
          'rect',
          { scale: 0, transformOrigin: '50% 50%', duration: 0.4, stagger: 1 },
          0
        )
        .from('li', { opacity: 0, y: 16, duration: 0.6, stagger: 1 }, 0.1);
    },
    { scope: root }
  );
  return (
    <div className="career-line" ref={root}>
      <svg viewBox="0 0 1280 128" aria-hidden="true">
        <path d={PATH} fill="none" stroke="#000" strokeWidth="2" />
        {NODES.map(([x, y], i) => (
          <rect
            key={x}
            x={x - 7}
            y={y - 7}
            width="14"
            height="14"
            transform={`rotate(45 ${x} ${y})`}
            fill={i === NODES.length - 1 ? '#FF209C' : '#fff'}
            stroke="#000"
            strokeWidth="2"
          />
        ))}
      </svg>
      <ol>
        {career.map((job) => (
          <li key={job.company}>
            <span className="career-when">
              {job.year} to {job.to}
            </span>
            <strong>{job.company}</strong>
            <span>{job.title}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
