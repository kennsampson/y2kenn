import Band from '../components/Band.jsx';
import Page, { PageTitle } from '../components/Page.jsx';
import PlatformRails from '../components/PlatformRails.jsx';
import { ErpGraphic, RewardsGraphic } from '../components/BuildGraphics.jsx';
import { Browser, Button, ChipLink, Phone } from '../components/ui.jsx';
import { career } from '../content/site.js';

const earlier = career.filter((job) => job.shot).reverse();

export default function Work() {
  return (
    <Page
      title="Work | Y2Kenn"
      description="Kenn Sampson’s professional work: the ZippyPaws website and online store, and earlier sites for Paradise Pen, Outward Hound and Truong An Gifts."
    >
      <Band>
        <PageTitle>The day job</PageTitle>
        <p className="lede">
          I’ve run the web and e-commerce operation at ZippyPaws, a pet toy
          brand, since 2018. This is what that looks like from the outside.
        </p>
      </Band>

      <section className="wrap">
        <div className="feature-shots" data-reveal="media">
          <Browser
            eager
            url="zippypaws.com"
            src="/work/zippypaws-home.webp"
            alt="ZippyPaws homepage with a dachshund reaching for a diner-themed toy set"
            width={1440}
            height={900}
          />
          <Phone
            src="/work/zippypaws-home-mobile.webp"
            alt="The same homepage on a phone"
            width={600}
            height={1299}
          />
        </div>
        <div className="feature-info">
          <h2>ZippyPaws.com</h2>
          <p>
            A custom WooCommerce store on WordPress, built with Roots Sage and
            Bedrock. I own it end to end: architecture, development,
            integrations, deployment and upkeep.
          </p>
          <div className="btns">
            <Button to="/work/zippypaws">Read the case study</Button>
            <Button href="https://zippypaws.com" tone="line">
              Visit the site
            </Button>
          </div>
        </div>
      </section>

      <section className="wrap">
        <div className="panel tone-black rails-band">
          <h2>One site, then two, then one again</h2>
          <p>
            ZippyPaws sells to shoppers and to retailers. I architected the
            split into two dedicated platforms, then rebuilt and consolidated
            them into a single site.
          </p>
          <PlatformRails />
        </div>
      </section>

      <section className="wrap split builds">
        <div className="bar builds-title">
          <h2>Built for the store</h2>
        </div>
        <article className="build panel" data-reveal="up">
          <img
            src="/work/toy-finder-question.webp"
            alt="Toy Finder quiz asking whether you want dog toys or cat toys, over an illustrated delivery truck scene"
            width="1140"
            height="680"
            loading="lazy"
          />
          <div>
            <h3>AI product discovery</h3>
            <p>
              A playful quiz that helps shoppers find the right toy, with Google
              Gemini as the brains.
            </p>
          </div>
        </article>
        <article className="build panel tone-pink" data-reveal="up">
          <RewardsGraphic />
          <div>
            <h3>Rewards system</h3>
            <p>
              A custom plugin that lets customers earn points and gives them
              something special on their birthday.
            </p>
          </div>
        </article>
        <article className="build panel tone-black" data-reveal="up">
          <ErpGraphic />
          <div>
            <h3>Discontinued products, handled</h3>
            <p>
              A custom solution tied into the company’s ERP, so the store knows
              when a product is retired.
            </p>
          </div>
        </article>
        <div className="private-note" data-reveal="up">
          <p>
            The code behind this work belongs to ZippyPaws, so it stays private.
            I’m glad to talk through the architecture and decisions.
          </p>
          <Button to="/projects" tone="line">
            See code I can share
          </Button>
        </div>
      </section>

      <section className="wrap earlier">
        <div className="bar">
          <h2>Before ZippyPaws</h2>
          <ChipLink to="/resume">Full timeline</ChipLink>
        </div>
        <ul>
          {earlier.map((job) => (
            <li className="card" key={job.company} data-reveal="up">
              <div className="earlier-info">
                <h3>{job.shot.company ?? job.company}</h3>
                <p>{job.title}</p>
              </div>
              <Browser
                url={job.shot.site}
                src={job.shot.src}
                alt={job.shot.alt}
                width={860}
                height={538}
              />
              <p className="earlier-lede">{job.lede}</p>
              <p className="strip">
                {job.year} to {job.to}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </Page>
  );
}
