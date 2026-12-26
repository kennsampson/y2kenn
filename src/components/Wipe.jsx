import { useImperativeHandle, useRef } from 'react';
import { gsap, wipe as state } from '../lib/gsap.js';
import { pages } from '../content/site.js';
import { projects } from '../content/projects.js';

function nameFor(path) {
  if (path === '/') return 'Home';
  if (path === '/work/zippypaws') return 'ZippyPaws';
  const project = projects.find((p) => path === `/projects/${p.slug}`);
  return project?.title ?? pages.find((p) => p.to === path)?.label ?? 'Lost';
}

// The page transition. Three slanted panels cross the screen, the last one
// carries the name of the next page, and they leave the way they were heading.
export default function Wipe({ ref }) {
  const root = useRef(null);
  const label = useRef(null);
  const tl = useRef(null);

  useImperativeHandle(
    ref,
    () => ({
      busy: () => state.active,
      cover(path, done) {
        const q = gsap.utils.selector(root);
        tl.current?.kill();
        label.current.textContent = nameFor(path);
        const fresh = !state.active;
        state.active = true;
        gsap.set(root.current, { autoAlpha: 1 });
        if (fresh) {
          gsap.set(q('.wipe-panel'), { x: 0, xPercent: -115 });
          gsap.set(q('.wipe-label > *'), { yPercent: 115 });
        }
        tl.current = gsap
          .timeline({ onComplete: done })
          .to(q('.wipe-panel'), {
            xPercent: 0,
            duration: 0.42,
            ease: 'power3.inOut',
            stagger: 0.06,
          })
          .to(
            q('.wipe-label > *'),
            { yPercent: 0, duration: 0.26, ease: 'power3.out' },
            0.3
          );
      },
      reveal() {
        if (!state.active) return;
        const q = gsap.utils.selector(root);
        tl.current?.kill();
        tl.current = gsap
          .timeline({
            onComplete: () => {
              state.active = false;
              gsap.set(root.current, { autoAlpha: 0 });
            },
          })
          .to(
            q('.wipe-label > *'),
            { yPercent: -115, duration: 0.2, ease: 'power2.in' },
            0.08
          )
          .to(
            q('.wipe-panel'),
            {
              xPercent: 115,
              duration: 0.46,
              ease: 'power3.inOut',
              stagger: { each: 0.06, from: 'end' },
            },
            0.14
          );
      },
    }),
    []
  );

  return (
    <div className="wipe" ref={root} aria-hidden="true">
      <div className="wipe-panel tone-cyan" />
      <div className="wipe-panel tone-pink" />
      <div className="wipe-panel tone-black" />
      <div className="wipe-label">
        <span ref={label} />
      </div>
    </div>
  );
}
