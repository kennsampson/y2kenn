import Band from '../components/Band.jsx';
import Page, { PageTitle } from '../components/Page.jsx';
import Timeline from '../components/Timeline.jsx';
import { Button } from '../components/ui.jsx';
import { education, site, stack } from '../content/site.js';

export default function Resume() {
  return (
    <Page
      title="Resume | Y2Kenn"
      description="Kenn Sampson’s resume: 20 years building, evolving and managing websites and e-commerce platforms."
    >
      <Band className="split resume-head">
        <div>
          <PageTitle>Resume</PageTitle>
          <p className="lede">
            20 years building, evolving and managing websites and digital
            platforms. Today I’m the hands-on web manager responsible for a
            company’s whole web and e-commerce operation, including the
            development team.
          </p>
        </div>
        <div className="resume-side">
          <p>
            <strong>Relocating to Denver, CO.</strong> Remote nationwide, or
            onsite and hybrid in the Denver metro area.
          </p>
          <div className="btns">
            <Button href={site.resume} tone="pink" download arrow={false}>
              Download PDF
            </Button>
            <Button href={site.linkedin} tone="line">
              LinkedIn
            </Button>
          </div>
        </div>
      </Band>
      <section aria-labelledby="experience">
        <h2 id="experience" className="sr">
          Experience
        </h2>
        <Timeline />
      </section>
      <div className="section wrap split resume-more">
        <section>
          <div className="bar">
            <h2>Skills</h2>
          </div>
          <dl className="spec-list">
            {stack.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section>
          <div className="bar">
            <h2>Education</h2>
          </div>
          <p>
            <strong>{education.course}</strong>
            <br />
            {education.school}, {education.year}
          </p>
        </section>
      </div>
    </Page>
  );
}
