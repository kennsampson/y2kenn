import { useRef } from 'react';
import { bend } from '../lib/bend.js';
import { gsap, useMotion } from '../lib/gsap.js';

const LABEL =
  'Diagram: one website splits into separate direct-to-consumer and business-to-business platforms, which are then rebuilt and merged into one unified website.';

const WIDE = {
  viewBox: '0 0 1200 400',
  start: 'M0 200H262',
  d2c: bend(
    [
      [250, 193],
      [287, 193],
      [377, 103],
      [793, 103],
      [883, 193],
      [1200, 193],
    ],
    20
  ),
  b2b: bend(
    [
      [250, 207],
      [287, 207],
      [377, 297],
      [793, 297],
      [883, 207],
      [1200, 207],
    ],
    20
  ),
  labels: [
    { x: 0, y: 150, a: 'One website', b: 'Shoppers and retailers' },
    { x: 400, y: 60, a: 'Direct to consumer', b: 'Its own dedicated platform' },
    {
      x: 400,
      y: 350,
      a: 'Business to business',
      b: 'Its own dedicated platform',
    },
    { x: 905, y: 150, a: 'One unified site', b: 'Rebuilt and consolidated' },
  ],
};
const TALL = {
  viewBox: '0 0 360 620',
  start: 'M40 0V122',
  d2c: bend(
    [
      [47, 110],
      [47, 142],
      [107, 202],
      [107, 428],
      [47, 488],
      [47, 620],
    ],
    20
  ),
  b2b: bend(
    [
      [33, 110],
      [33, 142],
      [13, 162],
      [13, 468],
      [33, 488],
      [33, 620],
    ],
    20
  ),
  labels: [
    { x: 76, y: 40, a: 'One website', b: 'Shoppers and retailers' },
    {
      x: 134,
      y: 240,
      key: '#FF209C',
      a: 'Direct to consumer',
      b: 'Its own dedicated platform',
    },
    {
      x: 134,
      y: 340,
      key: '#21D9ED',
      a: 'Business to business',
      b: 'Its own dedicated platform',
    },
    { x: 76, y: 570, a: 'One unified site', b: 'Rebuilt and consolidated' },
  ],
};

function Rails({ map, className }) {
  const [one, d2c, b2b, unified] = map.labels;
  const label = (l, cls) => (
    <g className={cls}>
      {l.key && (
        <rect x={l.x} y={l.y - 15} width="15" height="15" fill={l.key} />
      )}
      <text x={l.x + (l.key ? 24 : 0)} y={l.y} className="rail-a">
        {l.a}
      </text>
      <text x={l.x} y={l.y + 26} className="rail-b">
        {l.b}
      </text>
    </g>
  );
  return (
    <svg
      className={`rails ${className}`}
      viewBox={map.viewBox}
      role="img"
      aria-label={LABEL}
    >
      <path
        className="r-d2c"
        d={map.d2c}
        stroke="#FF209C"
        strokeWidth="6"
        fill="none"
      />
      <path
        className="r-b2b"
        d={map.b2b}
        stroke="#21D9ED"
        strokeWidth="6"
        fill="none"
      />
      <path
        className="r-start"
        d={map.start}
        stroke="#fff"
        strokeWidth="12"
        fill="none"
      />
      {label(one, 'l1')}
      {label(d2c, 'l2')}
      {label(b2b, 'l3')}
      {label(unified, 'l4')}
    </svg>
  );
}

export default function PlatformRails() {
  const root = useRef(null);

  useMotion(
    () => {
      gsap.utils.toArray('.rails').forEach((svg) => {
        const q = gsap.utils.selector(svg);
        gsap
          .timeline({
            defaults: { ease: 'none' },
            scrollTrigger: {
              trigger: svg,
              start: 'top 80%',
              end: 'bottom 80%',
              scrub: 0.5,
            },
          })
          .from(q('.r-start'), { drawSVG: '0%', duration: 1 })
          .from(q('.l1'), { opacity: 0, duration: 0.3 }, 0.2)
          .from(q('.r-d2c, .r-b2b'), { drawSVG: '0%', duration: 3.4 }, 0.95)
          .from(q('.l2, .l3'), { opacity: 0, duration: 0.4 }, 1.7)
          .from(q('.l4'), { opacity: 0, duration: 0.4 }, 3.6);
      });
    },
    { scope: root }
  );

  return (
    <div ref={root}>
      <Rails map={WIDE} className="rails-wide" />
      <Rails map={TALL} className="rails-tall" />
    </div>
  );
}
