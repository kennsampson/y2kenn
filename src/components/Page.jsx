import { useEffect, useRef } from 'react';
import { enterDelay, gsap, SplitText, useMotion } from '../lib/gsap.js';

// Wraps every page: sets the title and description, and runs the shared
// entrances for anything marked data-reveal="up", "media" or "rule".
export default function Page({ title, description, className = '', children }) {
  const root = useRef(null);

  useEffect(() => {
    document.title = title;
    if (description)
      document.querySelector('meta[name="description"]').content = description;
  }, [title, description]);

  useMotion(
    () => {
      const from = {
        up: { y: 28, opacity: 0, duration: 0.6, ease: 'power3.out' },
        media: {
          clipPath: 'polygon(0 0, 0 0, -30% 100%, 0 100%)',
          duration: 0.8,
          ease: 'power3.inOut',
        },
        rule: {
          scaleX: 0,
          transformOrigin: '0 50%',
          duration: 0.7,
          ease: 'power3.inOut',
        },
      };
      const to = { media: 'polygon(0 0, 130% 0, 100% 100%, 0 100%)' };
      gsap.utils.toArray('[data-reveal]').forEach((el) => {
        const kind = el.dataset.reveal;
        const scrollTrigger = { trigger: el, start: 'top 88%', once: true };
        if (kind === 'media')
          gsap.fromTo(
            el,
            { clipPath: from.media.clipPath },
            {
              clipPath: to.media,
              duration: 0.8,
              ease: 'power3.inOut',
              clearProps: 'clipPath',
              scrollTrigger,
            }
          );
        else
          gsap.from(el, {
            ...from[kind],
            clearProps: 'transform,opacity',
            scrollTrigger,
          });
      });
    },
    { scope: root }
  );

  return (
    <div ref={root} className={`page ${className}`}>
      {children}
    </div>
  );
}

// The page's h1. Words settle in one after another.
export function PageTitle({ children }) {
  const ref = useRef(null);
  useMotion(
    () => {
      let split;
      let live = true;
      document.fonts.ready.then(() => {
        if (!live) return;
        split = SplitText.create(ref.current, { type: 'words' });
        gsap.from(split.words, {
          y: 18,
          opacity: 0,
          duration: 0.45,
          stagger: 0.05,
          ease: 'power3.out',
          delay: enterDelay(),
          onComplete: () => split.revert(),
        });
      });
      return () => {
        live = false;
        split?.revert();
      };
    },
    { scope: ref }
  );
  return (
    <h1 ref={ref} tabIndex={-1}>
      {children}
    </h1>
  );
}
