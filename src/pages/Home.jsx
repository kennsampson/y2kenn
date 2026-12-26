import CareerLine from '../components/CareerLine.jsx';
import Doors from '../components/Doors.jsx';
import Hero from '../components/Hero.jsx';
import Page from '../components/Page.jsx';
import { ChipLink } from '../components/ui.jsx';

export default function Home() {
  return (
    <Page
      title="Kenn Sampson, web manager and developer | Y2Kenn"
      description="Kenn Sampson leads web development and e-commerce platforms from architecture to deployment, and still writes the code. 20 years on the web. Relocating to Denver."
    >
      <Hero />
      <Doors />
      <section className="section wrap home-career">
        <div className="bar">
          <h2>Experienced developer since 2006</h2>
          <ChipLink to="/resume">Full timeline</ChipLink>
        </div>
        <p>
          I own the web and e-commerce operation at ZippyPaws: direction, team,
          integrations, releases, and the technical debt nobody else wants to
          look at.
        </p>
        <CareerLine />
      </section>
    </Page>
  );
}
