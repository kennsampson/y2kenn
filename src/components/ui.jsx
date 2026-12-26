import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap, useMotion } from '../lib/gsap.js';

export const Arrow = () => (
  <svg className="arrow" viewBox="0 0 16 16" aria-hidden="true">
    <path
      d="M3 13 13 3M5 3h8v8"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    />
  </svg>
);

// Small boxed chevron that marks a link.
export const Chip = () => (
  <svg className="chip" viewBox="0 0 16 16" aria-hidden="true" fill="none">
    <rect x="1" y="1" width="14" height="14" rx="3" />
    <path d="M6 4.5 9.5 8 6 11.5" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export const ChipLink = ({ to, children }) => (
  <Link className="chip-link" to={to}>
    <Chip />
    <span>{children}</span>
  </Link>
);

// Runs a paused GSAP timeline forward on hover or keyboard focus, and back on leave.
export function useHoverTimeline(ref, build) {
  useMotion(
    () => {
      const el = ref.current;
      const tl = build(gsap.utils.selector(el), el);
      let hovered = false;
      let focused = false;
      const sync = () => (hovered || focused ? tl.play() : tl.reverse());
      const enter = (e) => {
        if (e.pointerType !== 'touch') {
          hovered = true;
          sync();
        }
      };
      const leave = () => {
        hovered = false;
        sync();
      };
      const focus = () => {
        focused =
          el.matches(':focus-visible') || !!el.querySelector(':focus-visible');
        sync();
      };
      const blur = () => {
        focused = false;
        sync();
      };
      el.addEventListener('pointerenter', enter);
      el.addEventListener('pointerleave', leave);
      el.addEventListener('focusin', focus);
      el.addEventListener('focusout', blur);
      return () => {
        el.removeEventListener('pointerenter', enter);
        el.removeEventListener('pointerleave', leave);
        el.removeEventListener('focusin', focus);
        el.removeEventListener('focusout', blur);
      };
    },
    { scope: ref }
  );
}

// Fill and text colour on hover. Every pair is black on pink/cyan/white or white on black.
const HOVER = {
  black: ['#FF209C', '#000'],
  pink: ['#000', '#fff'],
  line: ['#000', '#fff'],
  white: ['#21D9ED', '#000'],
};

export function Button({
  to,
  href,
  onClick,
  tone = 'black',
  arrow = true,
  children,
  ...rest
}) {
  const ref = useRef(null);
  const [fill, ink] = HOVER[tone];
  useHoverTimeline(ref, (q, el) =>
    gsap
      .timeline({
        paused: true,
        defaults: { duration: 0.18, ease: 'power2.out' },
      })
      .fromTo(q('.btn-fill'), { x: 0, xPercent: -112 }, { xPercent: 0 }, 0)
      .to(el, { color: ink }, 0)
      .to(
        q('.arrow-a'),
        { xPercent: 130, yPercent: -130, ease: 'power2.in', duration: 0.09 },
        0
      )
      .fromTo(
        q('.arrow-b'),
        { x: 0, y: 0, xPercent: -130, yPercent: 130 },
        { xPercent: 0, yPercent: 0, duration: 0.12 },
        0.07
      )
  );

  const body = (
    <>
      <span className="btn-clip" aria-hidden="true">
        <span className="btn-fill" style={{ background: fill }} />
      </span>
      <span className="btn-label">{children}</span>
      {arrow && (
        <span
          className={`btn-arrow ${/^https?:/.test(href ?? '') ? '' : 'inward'}`}
          aria-hidden="true"
        >
          <span className="arrow-a">
            <Arrow />
          </span>
          <span className="arrow-b">
            <Arrow />
          </span>
        </span>
      )}
    </>
  );
  const props = { ref, className: `btn btn-${tone}`, ...rest };
  if (to)
    return (
      <Link to={to} {...props}>
        {body}
      </Link>
    );
  if (href) {
    const ext = /^https?:/.test(href);
    return (
      <a
        href={href}
        {...(ext ? { target: '_blank', rel: 'noreferrer' } : {})}
        {...props}
      >
        {body}
        {ext && <span className="sr"> (opens in a new tab)</span>}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} {...props}>
      {body}
    </button>
  );
}

export const Browser = ({ url, src, alt, width, height, eager }) => (
  <figure className="browser">
    <div className="browser-bar" aria-hidden="true">
      <span>{url}</span>
      <i />
    </div>
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? 'eager' : 'lazy'}
    />
  </figure>
);
export const Phone = ({ src, alt, width, height }) => (
  <figure className="phone">
    <img src={src} alt={alt} width={width} height={height} loading="lazy" />
  </figure>
);
