import { useRef } from 'react';
import { enterDelay, gsap, useMotion } from '../lib/gsap.js';
import Dots from './Dots.jsx';
import { Button, ChipLink } from './ui.jsx';

export default function Hero() {
  const root = useRef(null);

  useMotion(
    () => {
      gsap
        .timeline({ defaults: { ease: 'power3.out' }, delay: enterDelay() })
        .from('.hero-shape', { xPercent: -6, opacity: 0, duration: 0.6 })
        .from('.hero-a', { x: -24, opacity: 0, duration: 0.5 }, 0.2)
        .from('.hero-b', { x: 24, opacity: 0, duration: 0.5 }, 0.2)
        .from(
          '.hero-copy > :not(h1), .news > *',
          { y: 16, opacity: 0, duration: 0.45, stagger: 0.06 },
          0.35
        );
    },
    { scope: root }
  );

  return (
    <section className="hero" ref={root}>
      <div className="hero-shape">
        <Dots ripple />
      </div>
      <div className="wrap hero-content">
        <div className="hero-copy">
          <h1 tabIndex={-1}>
            <span className="hero-a">Make the web</span>{' '}
            <span className="hero-b">weird.</span>
          </h1>
          <p>
            <strong>Then keep it running.</strong> I’m Kenn Sampson. I lead web
            development and e-commerce, from architecture to deployment, and I
            still write the code.
          </p>
          <div className="btns">
            <Button to="/work">View my work</Button>
            <Button to="/resume" tone="white">
              See my resume
            </Button>
          </div>
        </div>
        <div className="news">
          <h2>What’s new</h2>
          <p>
            I’m moving to Denver. I’m open to hybrid roles there, or remote
            roles anywhere in the US.
          </p>
          <ChipLink to="/contact">Get in touch</ChipLink>
        </div>
      </div>
    </section>
  );
}
