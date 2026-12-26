import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../content/projects.js';
import { site } from '../content/site.js';
import { enterDelay, gsap, useMotion } from '../lib/gsap.js';
import FoxSeat from './FoxSeat.jsx';
import { ChipLink, useHoverTimeline } from './ui.jsx';

const repo = (slug) => projects.find((p) => p.slug === slug).repo;

// Ways into the site. Each panel has one main link and a strip of shortcuts.
const DOORS = [
  {
    name: 'See',
    to: '/work',
    address: 'zippypaws.com',
    body: 'The store I run: one site for shoppers and retailers, rebuilt from two.',
    src: '/work/zippypaws-home.webp',
    links: [
      { to: '/work/zippypaws', label: 'Case study' },
      { href: 'https://zippypaws.com', label: 'Live site' },
    ],
  },
  {
    name: 'Play',
    to: '/exp',
    address: 'EXP, the game',
    body: 'My career as a small JRPG town. Every building is somewhere I’ve worked.',
    src: '/projects/exp.webp',
    links: [
      { to: '/exp', label: 'Play now' },
      { href: repo('exp'), label: 'Source' },
    ],
  },
  {
    name: 'Read',
    to: '/projects',
    address: 'My GitHub projects',
    body: 'Client code stays private. These projects are mine, and most run right here.',
    src: '/projects/spindle.webp',
    links: [
      { to: '/projects/spindle', label: 'Spindle' },
      { to: '/projects/unwrapped', label: 'Unwrapped' },
    ],
  },
];

const Strip = ({ links }) => (
  <ul className="strip">
    {links.map(({ to, href, label, ...rest }) => (
      <li key={label}>
        {to ? (
          <Link to={to}>{label}</Link>
        ) : (
          <a href={href} {...rest}>
            {label}
          </a>
        )}
      </li>
    ))}
  </ul>
);

function Door({ name, to, address, body, src, links }) {
  const ref = useRef(null);
  useHoverTimeline(ref, (q) =>
    gsap
      .timeline({
        paused: true,
        defaults: { duration: 0.3, ease: 'power2.out' },
      })
      .to(q('.tint-color'), { opacity: 1 }, 0)
      .to(q('.tint'), { scale: 1.02 }, 0)
      .to(q('.label'), { x: 6 }, 0)
  );
  return (
    <li className="door">
      <div className="card">
        <Link className="door-main" to={to} ref={ref}>
          <span className="label">{name}</span>
          <span className="door-address">{address}</span>
          <span className="tint">
            <img src={src} alt="" width="960" height="600" />
            <img
              className="tint-color"
              src={src}
              alt=""
              width="960"
              height="600"
            />
          </span>
          <span>{body}</span>
        </Link>
        <Strip links={links} />
      </div>
    </li>
  );
}

export default function Doors() {
  const root = useRef(null);
  useMotion(
    () => {
      gsap.from('.door', {
        y: 48,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power3.out',
        delay: enterDelay() + 0.2,
        clearProps: 'all',
      });
    },
    { scope: root }
  );
  return (
    <div className="wrap doors" ref={root}>
      <FoxSeat />
      <ul>
        {DOORS.map((door) => (
          <Door key={door.name} {...door} />
        ))}
        <li className="door door-hire">
          <div className="card">
            <div className="door-main">
              <h2 className="label">Hire</h2>
              <div className="hire-row">
                <ul>
                  <li>
                    <ChipLink to="/about">How I lead</ChipLink>
                  </li>
                  <li>
                    <ChipLink to="/resume">Resume</ChipLink>
                  </li>
                  <li>
                    <ChipLink to="/work">What I’ve built</ChipLink>
                  </li>
                  <li>
                    <ChipLink to="/contact">Get in touch</ChipLink>
                  </li>
                </ul>
                <img
                  src="/art/fox-laptop.svg"
                  alt=""
                  width="490"
                  height="409"
                />
              </div>
            </div>
            <Strip
              links={[
                { href: site.resume, label: 'Resume (PDF)', download: true },
                { href: site.linkedin, label: 'LinkedIn' },
                { href: site.github, label: 'GitHub' },
              ]}
            />
          </div>
        </li>
      </ul>
    </div>
  );
}
