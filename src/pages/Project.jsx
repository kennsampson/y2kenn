import { Link, useParams } from 'react-router-dom';
import Band from '../components/Band.jsx';
import Page, { PageTitle } from '../components/Page.jsx';
import { Code, Demo } from '../components/ProjectParts.jsx';
import { Button } from '../components/ui.jsx';
import { projects } from '../content/projects.js';
import NotFound from './NotFound.jsx';

export default function Project() {
  const { slug } = useParams();
  const own = projects.filter((p) => !p.to);
  const i = own.findIndex((p) => p.slug === slug);
  if (i < 0) return <NotFound />;
  const p = own[i];
  const next = own[(i + 1) % own.length];
  return (
    <Page title={`${p.title} | Y2Kenn`} description={p.line}>
      <Band>
        <PageTitle>{p.title}</PageTitle>
        <p className="lede">{p.line}</p>
        {p.status && <p className="tag">{p.status}</p>}
      </Band>
      <div className="wrap">
        {p.demo ? (
          <Demo
            title={p.title}
            src={p.demo}
            poster={p.poster}
            note={p.demoNote}
          />
        ) : (
          <figure className="still" data-reveal="media">
            <img src={p.poster} alt={p.alt} width={p.width} height={p.height} />
          </figure>
        )}
      </div>
      <section className="wrap split project-about">
        <div>
          <h2>What it is</h2>
          {p.about.map((t) => (
            <p key={t}>{t}</p>
          ))}
          <h3>Built with</h3>
          <p>{p.stack.join(', ')}</p>
          <div className="btns">
            <Button href={p.repo}>View the repo</Button>
          </div>
        </div>
        {p.video && (
          <figure data-reveal="up">
            <video
              src={p.video}
              poster={p.poster}
              controls
              muted
              loop
              playsInline
              preload="none"
              width={p.width}
              height={p.height}
              aria-label={`${p.title} screen recording, no sound`}
            />
            <figcaption>Recording, no sound. {p.videoText}</figcaption>
          </figure>
        )}
      </section>
      <Code code={p.code} />
      <nav className="wrap next-project" aria-label="More projects">
        <Link to={`/projects/${next.slug}`}>
          <span>Next project</span> {next.title}
        </Link>
      </nav>
    </Page>
  );
}
