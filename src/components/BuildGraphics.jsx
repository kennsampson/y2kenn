import { useRef } from 'react';
import { gsap, useMotion } from '../lib/gsap.js';

const STAR =
  'M0-24C1.900-7.600 7.600-1.900 24 0 7.600 1.900 1.900 7.600 0 24-1.900 7.600-7.600 1.900-24 0-7.600-1.900-1.900-7.600 0-24Z';

// A loyalty card that fills itself in, ending on the birthday reward.
export function RewardsGraphic() {
  const root = useRef(null);
  useMotion(
    () => {
      gsap.from('.stamp', {
        scale: 0,
        rotation: -90,
        transformOrigin: '50% 50%',
        duration: 0.35,
        stagger: 0.09,
        ease: 'back.out(2.500)',
        scrollTrigger: { trigger: root.current, start: 'top 75%' },
      });
    },
    { scope: root }
  );
  return (
    <svg
      ref={root}
      viewBox="0 0 480 200"
      role="img"
      aria-label="Illustration of a points card filling up, ending with a birthday reward"
    >
      {Array.from({ length: 10 }, (_, i) => {
        const [x, y] = [48 + (i % 5) * 96, 52 + Math.floor(i / 5) * 96];
        const last = i === 9;
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            <rect
              x="-38"
              y="-38"
              width="76"
              height="76"
              fill="none"
              stroke="#000"
              strokeWidth="2"
            />
            <g className="stamp">
              {last ? (
                <g>
                  <rect x="-38" y="-38" width="76" height="76" fill="#000" />
                  <path d="M-22 22V2H22V22ZM-2-14H2V2H-2Z" fill="#FF209C" />
                  <path
                    d="M0-28C5-21 5-16 0-15-5-16-5-21 0-28Z"
                    fill="#21D9ED"
                  />
                </g>
              ) : (
                <path d={STAR} fill="#000" />
              )}
            </g>
          </g>
        );
      })}
    </svg>
  );
}

// The ERP marks an item discontinued, and the store follows.
export function ErpGraphic() {
  const root = useRef(null);
  useMotion(
    () => {
      gsap
        .timeline({
          scrollTrigger: { trigger: root.current, start: 'top 75%' },
        })
        .from('.pulse', {
          attr: { x: 150 },
          duration: 0.9,
          ease: 'power2.inOut',
        })
        .from('.flag', {
          scaleX: 0,
          transformOrigin: '0 50%',
          duration: 0.3,
          ease: 'power3.out',
        })
        .from('.strike', { drawSVG: '0%', duration: 0.3 }, '<0.1');
    },
    { scope: root }
  );
  return (
    <svg
      ref={root}
      viewBox="0 0 480 200"
      role="img"
      aria-label="Illustration of the ERP updating a discontinued product in the online store"
    >
      <rect
        x="1"
        y="40"
        width="148"
        height="120"
        fill="#fff"
        stroke="#fff"
        strokeWidth="2"
      />
      <text x="75" y="109" textAnchor="middle" className="g-text" fill="#000">
        ERP
      </text>
      <path
        d="M150 100H290"
        stroke="#21D9ED"
        strokeWidth="6"
        strokeDasharray="10 8"
      />
      <rect
        className="pulse"
        x="262"
        y="88"
        width="24"
        height="24"
        fill="#FF209C"
      />
      <rect
        x="291"
        y="21"
        width="188"
        height="158"
        fill="none"
        stroke="#fff"
        strokeWidth="2"
      />
      <text x="307" y="60" className="g-text" fill="#fff">
        Store item
      </text>
      <path
        className="strike"
        d="M301 53H438"
        stroke="#FF209C"
        strokeWidth="4"
      />
      <rect x="307" y="82" width="156" height="8" fill="#fff" opacity=".35" />
      <rect x="307" y="100" width="110" height="8" fill="#fff" opacity=".35" />
      <g className="flag">
        <rect x="307" y="126" width="156" height="36" fill="#FF209C" />
        <text
          x="385"
          y="150"
          textAnchor="middle"
          className="g-small"
          fill="#000"
        >
          Discontinued
        </text>
      </g>
    </svg>
  );
}
