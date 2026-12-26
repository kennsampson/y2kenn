import { useRef } from 'react';
import { gsap, ScrollTrigger, useMotion } from '../lib/gsap.js';
import { career } from '../content/site.js';

const TONE = {
  pink: ['#FF209C', '#000'],
  cyan: ['#21D9ED', '#000'],
  black: ['#000', '#fff'],
  white: ['#E1F7FB', '#000'],
};
const DIGITS = [...'0123456789'];

// A year counter rolls forward through each job as you scroll. The counter is
// decoration: every role carries its own dates, and that is all you see with motion off.
export default function Timeline() {
  const root = useRef(null);

  useMotion(
    () => {
      const roles = gsap.utils.toArray('.role');
      const [tens, ones] = gsap.utils.toArray('.digit-strip');
      const show = (i, duration = 0.55) => {
        const { year, tone } = career[i];
        const [bg, ink] = TONE[tone];
        gsap.to(tens, {
          yPercent: -10 * (Math.floor(year / 10) % 10),
          duration,
          ease: 'power3.inOut',
          overwrite: true,
        });
        gsap.to(ones, {
          yPercent: -10 * (year % 10),
          duration,
          ease: 'back.inOut(1.2)',
          overwrite: true,
        });
        gsap.to('.timeline-panel', {
          backgroundColor: bg,
          color: ink,
          duration: duration * 0.6,
          overwrite: true,
        });
        gsap.to('.company-strip', {
          yPercent: (100 / career.length) * -i,
          duration,
          ease: 'power3.inOut',
          overwrite: true,
        });
      };
      show(0, 0);
      roles.forEach((role, i) => {
        ScrollTrigger.create({
          trigger: role,
          start: 'top 55%',
          end: 'bottom 55%',
          onToggle: (self) => self.isActive && show(i),
          // Jumping back to the top skips past every role.
          onLeaveBack: () => i === 0 && show(0),
        });
        gsap.from(role.querySelectorAll('h3, .role-when, .role-lede, li'), {
          x: 24,
          opacity: 0,
          duration: 0.5,
          ease: 'power3.out',
          stagger: 0.05,
          clearProps: 'all',
          scrollTrigger: { trigger: role, start: 'top 72%', once: true },
        });
        gsap.from(role.querySelector('.role-node'), {
          scale: 0,
          rotation: -90,
          duration: 0.4,
          ease: 'back.out(2.5)',
          scrollTrigger: {
            trigger: role,
            start: 'top 60%',
            toggleActions: 'play none none reverse',
          },
        });
      });
      gsap.fromTo(
        '.progress-line i',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.roles',
            start: 'top 60%',
            end: 'bottom 60%',
            scrub: 0.3,
          },
        }
      );
    },
    { scope: root }
  );

  return (
    <div className="wrap timeline" ref={root}>
      <div className="panel timeline-panel" aria-hidden="true">
        <div className="timeline-year">
          <span>2</span>
          <span>0</span>
          {[0, 1].map((c) => (
            <span className="digit-window" key={c}>
              <span className="digit-strip">
                {DIGITS.map((d) => (
                  <b key={d}>{d}</b>
                ))}
              </span>
            </span>
          ))}
        </div>
        <div className="company-window">
          <div className="company-strip">
            {career.map((c) => (
              <span key={c.company}>{c.company}</span>
            ))}
          </div>
        </div>
      </div>
      <div className="roles">
        <div className="progress-line" aria-hidden="true">
          <i />
        </div>
        <ol>
          {career.map((c) => (
            <li className="role" key={c.company}>
              <span className={`role-node tone-${c.tone}`} aria-hidden="true" />
              <p className="role-when">
                {c.year} to {c.to}
              </p>
              <h3>
                {c.title}
                <span>{c.company}</span>
              </h3>
              <p className="role-lede">{c.lede}</p>
              {c.points.length > 0 && (
                <ul>
                  {c.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
