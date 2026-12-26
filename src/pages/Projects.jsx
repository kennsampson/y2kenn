import Band from '../components/Band.jsx';
import Page, { PageTitle } from '../components/Page.jsx';
import { HoverClip } from '../components/ProjectParts.jsx';
import { Button } from '../components/ui.jsx';
import { projects } from '../content/projects.js';
import { site } from '../content/site.js';

export default function Projects() {
  return (
    <Page
      title="Projects | Y2Kenn"
      description="Kenn Sampson’s own projects, running live with their source code: Spindle, Unwrapped, EXP and SNES Room."
    >
      <Band>
        <PageTitle>Side quests</PageTitle>
        <p className="lede">
          These are the projects on my GitHub. Run them here, then read how they
          work.
        </p>
      </Band>
      <div className="wrap project-list">
        {projects.map((p) => {
          const to = p.to ?? `/projects/${p.slug}`;
          return (
            <article className="card project" key={p.slug}>
              <div className="project-caption">
                <h2 className="label">{p.title}</h2>
                {p.status && <p className="tag">{p.status}</p>}
              </div>
              <div data-reveal="media">
                <HoverClip project={p} />
              </div>
              <p>{p.line}</p>
              <div className="btns">
                <Button to={to}>
                  {p.slug === 'exp' ? 'Play it' : p.demo ? 'Run it' : 'See it'}
                  <span className="sr">: {p.title}</span>
                </Button>
                <Button href={p.repo} tone="line">
                  Code<span className="sr"> for {p.title} on GitHub</span>
                </Button>
              </div>
              <ul className="strip" aria-label={`${p.title} is built with`}>
                {p.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
      <div className="wrap more-code">
        <Button href={site.github} tone="line">
          Everything on GitHub
        </Button>
      </div>
    </Page>
  );
}
