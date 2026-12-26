import { useEffect, useRef, useState } from 'react';
import Page, { PageTitle } from '../components/Page.jsx';
import { Code } from '../components/ProjectParts.jsx';
import { Button } from '../components/ui.jsx';
import { projects } from '../content/projects.js';
import { site } from '../content/site.js';
import { gsap, useMotion } from '../lib/gsap.js';

// The written version of the town, for anyone who can’t or would rather not play.
const chapters = [
  [
    'The 90s',
    'A tidy page on a messy web',
    'In the days of GeoCities and Angelfire, a friend kept a personal site that was clean when everyone else’s was chaos. I found it, got inspired, and we started building sites together.',
  ],
  [
    '2006',
    'The family store',
    'Fresh out of college, I built the first website for Truong An, a family gift store in Denver’s Little Saigon. Domain, hosting, SSL, payments: I learned each piece as I went, and shipped a working store.',
  ],
  [
    '2009',
    'Dog days',
    'At Outward Hound I worked on landing pages and the look and feel of the site, with disc golf at lunch.',
  ],
  [
    '2014',
    'Fine writing',
    'At Paradise Pen I managed the e-commerce site and planned the campaigns and landing pages that went with it.',
  ],
  [
    '2018',
    'Two sites, one store',
    'At ZippyPaws I rebuilt separate wholesale and consumer sites as one platform, and kept every customer’s order history intact.',
  ],
];

export default function Exp() {
  const root = useRef(null);
  const stage = useRef(null);
  const frame = useRef(null);
  const [src, setSrc] = useState(null);
  const exp = projects.find((p) => p.slug === 'exp');

  // Start loading once the page transition is out of the way.
  useEffect(() => {
    const t = setTimeout(() => setSrc(site.exp), 650);
    return () => clearTimeout(t);
  }, []);

  // Hand the keyboard to the game, unless the visitor has already moved on.
  const ready = () => {
    if (!src) return;
    const el = document.activeElement;
    if ((el === document.body || el?.tagName === 'H1') && window.scrollY < 40)
      frame.current.focus({ preventScroll: true });
  };
  const full = () => {
    if (stage.current.requestFullscreen)
      stage.current
        .requestFullscreen()
        .then(() => frame.current.focus())
        .catch(() => window.location.assign(site.exp));
    else window.location.assign(site.exp);
  };

  useMotion(
    () => {
      gsap.fromTo(
        '.progress-line i',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.quests',
            start: 'top 70%',
            end: 'bottom 60%',
            scrub: 0.3,
          },
        }
      );
      gsap.utils.toArray('.quest').forEach((q) => {
        const st = { trigger: q, start: 'top 75%', once: true };
        gsap.from(q.querySelector('.quest-box'), {
          scale: 0,
          rotation: 180,
          duration: 0.4,
          ease: 'steps(5)',
          scrollTrigger: st,
        });
        gsap.from(q.querySelectorAll('h3, p'), {
          x: 32,
          opacity: 0,
          duration: 0.45,
          stagger: 0.05,
          ease: 'power3.out',
          clearProps: 'all',
          scrollTrigger: st,
        });
      });
    },
    { scope: root }
  );

  return (
    <Page
      title="EXP, my career as a playable game | Y2Kenn"
      description="Play EXP: Kenn Sampson’s career as a JRPG town you can walk around in your browser."
    >
      <div ref={root}>
        <section className="play" aria-label="Play EXP">
          <div className="play-bar">
            <PageTitle>EXP</PageTitle>
            <p>My career, as a town you can walk around.</p>
            <div className="btns">
              <Button tone="white" arrow={false} onClick={full}>
                Full screen
              </Button>
              <a
                href="#story"
                className="play-skip"
                onClick={(e) => {
                  e.preventDefault();
                  const h = document.getElementById('story');
                  h.scrollIntoView();
                  h.focus({ preventScroll: true });
                }}
              >
                Read it instead
              </a>
            </div>
          </div>
          <div className="play-stage" ref={stage}>
            {!src && <p>Loading EXP</p>}
            {src && (
              <iframe
                ref={frame}
                className="cover"
                src={src}
                onLoad={ready}
                title="EXP, playable game"
                allow="autoplay; fullscreen; gamepad"
                allowFullScreen
              />
            )}
          </div>
        </section>

        <section className="section">
          <div className="wrap split quest-grid">
            <div>
              <h2 id="story" tabIndex={-1}>
                The story in words
              </h2>
              <p className="lede">
                EXP stands for experience points. Everyone in town gave me some.
              </p>
              <h3>How to play</h3>
              <dl className="spec-list">
                <div>
                  <dt>Move</dt>
                  <dd>Arrow keys or WASD</dd>
                </div>
                <div>
                  <dt>Talk, look</dt>
                  <dd>Space</dd>
                </div>
                <div>
                  <dt>Menu</dt>
                  <dd>Enter</dd>
                </div>
                <div>
                  <dt>Journal</dt>
                  <dd>J</dd>
                </div>
                <div>
                  <dt>On a phone</dt>
                  <dd>Touch controls appear on screen</dd>
                </div>
              </dl>
            </div>
            <div className="quests">
              <div className="progress-line" aria-hidden="true">
                <i />
              </div>
              <ol>
                {chapters.map(([when, title, body]) => (
                  <li className="quest" key={title}>
                    <span className="quest-box" aria-hidden="true" />
                    <p className="quest-when">{when}</p>
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </li>
                ))}
              </ol>
              <div className="btns">
                <Button to="/resume">See the full resume</Button>
              </div>
            </div>
          </div>
        </section>
        <Code code={exp.code} />
      </div>
    </Page>
  );
}
