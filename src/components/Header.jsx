import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { gsap, useMotion } from '../lib/gsap.js';
import { pages } from '../content/site.js';
import MotionToggle from './MotionToggle.jsx';
import { Chip } from './ui.jsx';

export default function Header({ onMenu }) {
  const root = useRef(null);
  const toggle = useRef(null);
  const { key, pathname } = useLocation();
  // Remembers which page the menu was opened on, so navigating closes it.
  const [openOn, setOpenOn] = useState(null);
  const open = openOn === key;
  const close = () => setOpenOn(null);
  const isHere = (to) => pathname === to || pathname.startsWith(`${to}/`);
  const current = (to) =>
    pathname === to ? 'page' : isHere(to) ? 'true' : undefined;

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    onMenu(true);
    const onKey = (e) => {
      if (e.key === 'Escape') {
        close();
        toggle.current.focus();
      }
    };
    const wide = window.matchMedia('(min-width: 1000px)');
    const onWide = () => wide.matches && close();
    window.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
      document.body.style.overflow = '';
      onMenu(false);
      window.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
    };
  }, [open, onMenu]);

  // The marker sits under the current page and rides the header line to
  // whatever is hovered or focused.
  useMotion(
    () => {
      const nav = root.current.querySelector('.nav');
      const marker = root.current.querySelector('.nav-marker');
      const home = () => nav.querySelector('[aria-current]');
      const slide = (a, duration = 0.4) => {
        if (!a)
          return gsap.to(marker, { scale: 0, duration: 0.2, overwrite: true });
        const x = a.offsetLeft + a.offsetWidth / 2;
        if (gsap.getProperty(marker, 'scaleX') === 0) gsap.set(marker, { x });
        gsap.to(marker, {
          x,
          scale: 1,
          duration,
          ease: 'power3.out',
          overwrite: true,
        });
      };
      gsap.set(marker, { rotation: 45, scale: 0 });
      slide(home());
      const over = (e) => {
        const a = e.target.closest('a');
        if (a) slide(a);
      };
      const out = () => slide(home());
      const measure = () => slide(home(), 0);
      nav.addEventListener('pointerover', over);
      nav.addEventListener('focusin', over);
      nav.addEventListener('pointerleave', out);
      nav.addEventListener('focusout', out);
      window.addEventListener('resize', measure);
      document.fonts.ready.then(measure);
      return () => {
        nav.removeEventListener('pointerover', over);
        nav.removeEventListener('focusin', over);
        nav.removeEventListener('pointerleave', out);
        nav.removeEventListener('focusout', out);
        window.removeEventListener('resize', measure);
      };
    },
    { scope: root, deps: [pathname] }
  );

  useMotion(
    () => {
      if (!open) return;
      gsap.from('.menu', {
        clipPath: 'inset(0 0 100% 0)',
        duration: 0.28,
        ease: 'power3.out',
      });
      gsap.from('.menu li', {
        x: -32,
        opacity: 0,
        duration: 0.25,
        stagger: 0.035,
        ease: 'power3.out',
        delay: 0.06,
      });
    },
    { scope: root, deps: [open] }
  );

  const links = pages.map(({ to, label }) => (
    <li key={to}>
      <Link to={to} aria-current={current(to)} onClick={close}>
        <Chip />
        {label}
      </Link>
    </li>
  ));

  return (
    <header className="site-header" ref={root}>
      <div className="wrap header-row">
        <Link to="/" className="logo" aria-label="Y2Kenn, home" onClick={close}>
          <img src="/art/logo-black.svg" alt="" width="180" height="50" />
        </Link>
        <nav className="nav" aria-label="Main">
          <span className="nav-marker" aria-hidden="true" />
          <ul>{links}</ul>
        </nav>
        <div className="header-tools">
          <MotionToggle />
          <button
            ref={toggle}
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpenOn(open ? null : key)}
          >
            {open ? 'Close' : 'Menu'}
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              {open ? (
                <path d="M4 4l16 16M20 4 4 20" />
              ) : (
                <path d="M2 5h20M2 12h20M2 19h20" />
              )}
            </svg>
          </button>
        </div>
      </div>
      <nav className="menu" id="menu" aria-label="Main" hidden={!open}>
        <ul>{links}</ul>
      </nav>
    </header>
  );
}
