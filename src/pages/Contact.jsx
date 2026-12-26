import { useRef, useState } from 'react';
import Band from '../components/Band.jsx';
import Page, { PageTitle } from '../components/Page.jsx';
import { Button } from '../components/ui.jsx';
import { site } from '../content/site.js';
import { enterDelay, gsap, useMotion } from '../lib/gsap.js';

export default function Contact() {
  const root = useRef(null);
  const [note, setNote] = useState('');
  useMotion(
    () => {
      gsap.from('.contact-fox', {
        yPercent: 60,
        rotation: 8,
        transformOrigin: '50% 100%',
        duration: 0.8,
        ease: 'back.out(1.4)',
        delay: enterDelay() + 0.25,
      });
    },
    { scope: root }
  );
  const copy = () =>
    navigator.clipboard.writeText(site.email).then(
      () => setNote('Copied.'),
      () =>
        setNote(
          'Copying is blocked in this browser. Select the address instead.'
        )
    );

  return (
    <Page
      className="contact"
      title="Contact | Y2Kenn"
      description="Get in touch with Kenn Sampson about web management and web leadership roles."
    >
      <div ref={root}>
        <Band tone="pink" className="split contact-panel">
          <div>
            <PageTitle>Get in touch</PageTitle>
            <p>
              Need someone to lead your web team, your store, or both? I’m
              relocating to Denver and available remotely nationwide.
            </p>
            <a className="contact-email" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <div className="btns">
              <Button href={`mailto:${site.email}`}>Email me</Button>
              <Button onClick={copy} tone="white" arrow={false}>
                Copy address
              </Button>
              <Button href={site.resume} tone="white" download arrow={false}>
                Resume (PDF)
              </Button>
              <Button href={site.linkedin} tone="white">
                LinkedIn
              </Button>
              <Button href={site.github} tone="white">
                GitHub
              </Button>
            </div>
            <p className="copy-note" role="status">
              {note}
            </p>
          </div>
          <img
            className="contact-fox"
            src="/art/fox-wave.svg"
            alt="The Y2Kenn fox raising a paw"
            width="470"
            height="451"
          />
        </Band>
      </div>
    </Page>
  );
}
