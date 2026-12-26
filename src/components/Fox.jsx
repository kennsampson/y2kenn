import { useId, useRef } from 'react';
import { gsap, useMotion } from '../lib/gsap.js';
import { FOX_VIEWBOX, FoxBody, EyeL, EyeR, GlintL, GlintR } from './foxArt.jsx';

// The tail is the same artwork clipped along the gap between tail and body.
const TAIL =
  '240,20 258,100 275,150 316,208 312,260 300,330 296,372 312,398 318,425 318,470 520,470 520,20';
const BODY =
  '40,20 240,20 258,100 275,150 316,208 312,260 300,330 303,372 322,392 334,420 334,520 40,520';

export default function Fox({ className }) {
  const root = useRef(null);
  const id = useId();

  useMotion(
    () => {
      gsap.fromTo(
        '.fox-tail',
        { rotation: -1.6 },
        {
          rotation: 2.4,
          svgOrigin: '318 410',
          duration: 2.4,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        }
      );

      gsap
        .timeline({ repeat: -1, repeatDelay: 3.6, delay: 2.5 })
        .to('.fox-eye', {
          scaleY: 0.08,
          transformOrigin: '50% 60%',
          duration: 0.07,
        })
        .to('.fox-eye', { scaleY: 1, duration: 0.12 });

      const x = gsap.quickTo('.fox-glint', 'x', {
        duration: 0.35,
        ease: 'power2',
      });
      const y = gsap.quickTo('.fox-glint', 'y', {
        duration: 0.35,
        ease: 'power2',
      });
      const look = (e) => {
        const r = root.current.getBoundingClientRect();
        x(
          gsap.utils.clamp(-7, 7, (e.clientX - (r.left + r.width * 0.28)) / 60)
        );
        y(
          gsap.utils.clamp(-8, 8, (e.clientY - (r.top + r.height * 0.45)) / 45)
        );
      };
      window.addEventListener('pointermove', look, { passive: true });
      return () => window.removeEventListener('pointermove', look);
    },
    { scope: root }
  );

  return (
    <svg
      ref={root}
      viewBox={FOX_VIEWBOX}
      className={className}
      role="img"
      aria-label="The Y2Kenn fox, sitting upright"
      overflow="visible"
    >
      <defs>
        <clipPath id={`${id}t`}>
          <polygon points={TAIL} />
        </clipPath>
        <clipPath id={`${id}b`}>
          <polygon points={BODY} />
        </clipPath>
      </defs>
      <g className="fox-tail">
        <g clipPath={`url(#${id}t)`}>
          <FoxBody />
        </g>
      </g>
      <g clipPath={`url(#${id}b)`}>
        <FoxBody />
      </g>
      <g className="fox-eye">
        <EyeL />
        <g className="fox-glint">
          <GlintL />
        </g>
      </g>
      <g className="fox-eye">
        <EyeR />
        <g className="fox-glint">
          <GlintR />
        </g>
      </g>
    </svg>
  );
}
