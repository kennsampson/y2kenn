import { pages, site } from '../content/site.js';
import { Button, Chip, ChipLink } from './ui.jsx';

export default function Footer({ path }) {
  return (
    <footer className="footer" id="footer">
      {path !== '/contact' && (
        <div className="wrap">
          <div className="panel split footer-contact">
            <div>
              <h2>Looking for someone to run your web team?</h2>
              <p>
                I’m relocating to Denver, and open to hybrid roles there or
                remote roles nationwide.
              </p>
            </div>
            <div className="btns">
              <Button to="/contact" tone="pink">
                Get in touch
              </Button>
              <Button href={site.resume} tone="white" download arrow={false}>
                Resume (PDF)
              </Button>
            </div>
          </div>
        </div>
      )}
      <div className="footer-base">
        <div className="wrap footer-row">
          <nav aria-label="Footer">
            <ul>
              {pages.map((p) => (
                <li key={p.to}>
                  <ChipLink to={p.to}>{p.label}</ChipLink>
                </li>
              ))}
              <li>
                <a className="chip-link" href={site.github}>
                  <Chip />
                  <span>GitHub</span>
                </a>
              </li>
              <li>
                <a className="chip-link" href={site.linkedin}>
                  <Chip />
                  <span>LinkedIn</span>
                </a>
              </li>
            </ul>
          </nav>
          <p>Designed and built by Kenn Sampson.</p>
        </div>
      </div>
    </footer>
  );
}
