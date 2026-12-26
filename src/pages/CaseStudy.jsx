import { Browser, Button, Phone } from '../components/ui.jsx';
import PlatformRails from '../components/PlatformRails.jsx';
import { ErpGraphic, RewardsGraphic } from '../components/BuildGraphics.jsx';
import Band from '../components/Band.jsx';
import Page, { PageTitle } from '../components/Page.jsx';

export default function CaseStudy() {
  return (
    <Page
      className="case-study"
      title="ZippyPaws case study | Y2Kenn"
      description="How Kenn Sampson split, rebuilt and runs the ZippyPaws website and online store."
    >
      <Band className="split case-hero">
        <div>
          <PageTitle>ZippyPaws</PageTitle>
          <p>
            Running and rebuilding the website and online store for a pet toy
            brand that sells to both shoppers and retailers.
          </p>
          <dl className="spec-list">
            <div>
              <dt>Role</dt>
              <dd>Web Manager / Senior Developer</dd>
            </div>
            <div>
              <dt>When</dt>
              <dd>2018 to now</dd>
            </div>
            <div>
              <dt>Stack</dt>
              <dd>
                WordPress, WooCommerce, Sage, Bedrock, PHP, Google Gemini,
                Deployer PHP
              </dd>
            </div>
            <div>
              <dt>Code</dt>
              <dd>Private, owned by ZippyPaws</dd>
            </div>
          </dl>
          <Button href="https://zippypaws.com">Visit the site</Button>
        </div>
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
      </Band>

      <div className="wrap">
        <section className="split case-row">
          <h2>The brief</h2>
          <div>
            <p>
              One website had to serve two very different customers: people
              buying a toy for their dog, and retailers stocking their shelves.
            </p>
            <p>
              It also had to talk to the systems the business runs on, and it
              was carrying years of technical debt. As the hands-on technical
              lead, the whole thing is mine to look after.
            </p>
          </div>
        </section>
      </div>

      <div className="wrap">
        <div className="panel tone-black rails-band">
          <h2>Splitting it, then bringing it back</h2>
          <p>
            I architected the separation into dedicated consumer and wholesale
            platforms. Later I rebuilt both and consolidated them into one
            unified website.
          </p>
          <p>
            The hard part was the history. Customer accounts moved over from
            both sites with every past order and original order number intact.
          </p>
          <PlatformRails />
        </div>
      </div>

      <div className="wrap">
        <section className="split case-row">
          <h2>A codebase that can keep up</h2>
          <div>
            <p>
              The store runs on a custom WordPress theme in the Roots ecosystem.
              Sage structures the theme, and Bedrock manages WordPress and its
              dependencies.
            </p>
            <p>
              Modernizing the code and cutting accumulated technical debt made
              ongoing development easier to maintain.
            </p>
          </div>
          <Browser
            url="zippypaws.com/product-category/dogtoys/plush"
            src="/work/zippypaws-category.webp"
            alt="Plush toys category page with filters and a grid of products"
            width={1280}
            height={800}
          />
        </section>

        <section className="split case-row">
          <h2>AI that helps people shop</h2>
          <div>
            <p>
              The product discovery tool swaps filters for a short, animated
              quiz. Google Gemini is the brains behind it.
            </p>
            <p>
              There’s a reduce motion switch built into the experience for
              anyone who wants a calmer version.
            </p>
          </div>
          <Browser
            url="zippypaws.com"
            src="/work/toy-finder-start.webp"
            alt="Toy Finder start screen with a delivery truck, pets and boxes of toys"
            width={1140}
            height={680}
          />
        </section>

        <section className="split case-row">
          <h2>Starting over on rewards</h2>
          <div>
            <p>
              The redesigned rewards program came with rules the old system was
              never built for. Instead of bending the old code to fit, I planned
              and built a new plugin around the new rules, then moved every
              customer’s points balance across.
            </p>
            <p>
              Discontinued products got the same treatment: a purpose-built
              solution tied into the company’s ERP.
            </p>
          </div>
          <div className="case-pair" data-reveal="up">
            <div className="build panel tone-pink">
              <RewardsGraphic />
              <div>
                <h3>Rewards system</h3>
                <p>Customers earn points and get a special birthday reward.</p>
              </div>
            </div>
            <div className="build panel tone-black">
              <ErpGraphic />
              <div>
                <h3>Discontinued products</h3>
                <p>A custom solution integrated with the company’s ERP.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="split case-row">
          <h2>Getting it live</h2>
          <div>
            <p>
              I own releases from development through production, using Git and
              Deployer PHP. Claude and other AI tools support the work along the
              way: research, code generation, debugging and refactoring.
            </p>
            <Button to="/about" tone="line">
              More on how I lead
            </Button>
          </div>
        </section>
      </div>
    </Page>
  );
}
