import { useRef } from 'react';
import Band from '../components/Band.jsx';
import Page, { PageTitle } from '../components/Page.jsx';
import { ChipLink } from '../components/ui.jsx';
import { responsibilities } from '../content/site.js';
import { bend } from '../lib/bend.js';
import { gsap, useMotion } from '../lib/gsap.js';

const BRANCH = bend([
  [1, 0],
  [33, 32],
  [64, 32],
]);

export default function About() {
  const root = useRef(null);
  useMotion(
    () => {
      gsap.fromTo(
        '.progress-line i',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.duties',
            start: 'top 70%',
            end: 'bottom 70%',
            scrub: 0.3,
          },
        }
      );
      gsap.utils.toArray('.duty').forEach((duty) => {
        const q = gsap.utils.selector(duty);
        gsap
          .timeline({
            defaults: { duration: 0.35, ease: 'power2.out' },
            scrollTrigger: {
              trigger: duty,
              start: 'top 72%',
              toggleActions: 'play none none reverse',
            },
          })
          .from(q('.duty-branch path'), { drawSVG: '0%' })
          .from(q('.duty-icon'), { scale: 0, ease: 'back.out(1.8)' }, 0.2)
          .from(q('h3, p'), { x: 20, opacity: 0, stagger: 0.06 }, 0.25);
      });
    },
    { scope: root }
  );

  return (
    <Page
      title="About | Y2Kenn"
      description="How Kenn Sampson leads web teams and platforms: direction, team, platform, integrations, releases and AI."
    >
      <div ref={root}>
        <Band className="split about-head">
          <PageTitle>Design eye. Developer mind.</PageTitle>
          <div className="about-copy">
            <p>
              I studied visual communications in Denver and started out as a web
              designer in 2006. The code came with it, then the platforms, then
              the teams.
            </p>
            <p>
              That mix is still how I work. I can talk layout with a designer,
              architecture with a developer, and priorities with the people
              paying for both.
            </p>
          </div>
          <img
            className="about-fox"
            src="/art/fox-curled.svg"
            alt="The Y2Kenn fox, curled up asleep"
            width="503"
            height="331"
          />
        </Band>
        <section className="section">
          <div className="wrap">
            <div className="bar">
              <h2>How I lead the web</h2>
              <ChipLink to="/resume">See my resume</ChipLink>
            </div>
            <p className="duties-intro">
              A website is a product, a storefront and a system other teams
              depend on. My job is to keep all three moving.
            </p>
            <div className="duties">
              <div className="progress-line" aria-hidden="true">
                <i />
              </div>
              <ul>
                {responsibilities.map((r) => (
                  <li className="duty" key={r.title}>
                    <svg
                      className="duty-branch"
                      viewBox="0 0 64 40"
                      aria-hidden="true"
                    >
                      <path
                        d={BRANCH}
                        fill="none"
                        stroke="#FF209C"
                        strokeWidth="2"
                      />
                    </svg>
                    <img
                      className="duty-icon"
                      src={`/art/icon-${r.icon}.svg`}
                      alt=""
                      width="96"
                      height="96"
                    />
                    <h3>{r.title}</h3>
                    <p>{r.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>
    </Page>
  );
}
