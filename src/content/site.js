// Everything you are likely to edit lives in this file.

export const site = {
  name: 'Kenn Sampson',
  email: 'kennsampson@gmail.com',
  github: 'https://github.com/kennsampson',
  linkedin: 'https://www.linkedin.com/in/kennsampson',
  // The PDF in /public. Replace the file to update it.
  resume: '/kenn-sampson-resume.pdf',
  // EXP, built into this site by `npm run demos` so it is always playable here.
  exp: '/demos/exp/index.html',
};

export const pages = [
  { to: '/exp', label: 'EXP' },
  { to: '/work', label: 'Work' },
  { to: '/projects', label: 'Projects' },
  { to: '/resume', label: 'Resume' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export const responsibilities = [
  {
    icon: 'eye',
    title: 'Direction',
    body: 'I lead web development and set the technical direction for the website and online store, architecture first.',
  },
  {
    icon: 'chat',
    title: 'Team',
    body: 'I oversee the web development team and stay hands-on in the code alongside them.',
  },
  {
    icon: 'layers',
    title: 'Platform',
    body: 'A custom WordPress theme and plugins on the Roots stack, with technical debt paid down so the next change is easier than the last.',
  },
  {
    icon: 'link',
    title: 'Integrations',
    body: 'Custom API connections between the store, third-party services and internal business systems, including the ERP.',
  },
  {
    icon: 'branch',
    title: 'Releases',
    body: 'I own the deployment workflow with Git and Deployer PHP, from development through to production.',
  },
  {
    icon: 'code',
    title: 'AI in the workflow',
    body: 'Claude for research, code generation, debugging and refactoring. Google Gemini inside a customer-facing product.',
  },
];

// Oldest first. `year` is what the big counter lands on. Jobs with a `shot`
// also appear under earlier work on the Work page.
export const career = [
  {
    company: 'Truong An Gifts',
    title: 'Web Designer',
    year: 2006,
    to: '2009',
    tone: 'white',
    shot: {
      site: 'Truong An Gifts',
      src: '/work/truong-an.webp',
      alt: 'Truong An Gifts homepage with a red Chinese New Year 2011 banner and feng shui, medicine and tea categories',
    },
    lede: 'I created and maintained website experiences. It’s where I built my foundation in web design and development.',
    points: [],
  },
  {
    company: 'Outward Hound',
    title: 'Lead Web Designer',
    year: 2009,
    to: '2014',
    tone: 'black',
    shot: {
      site: 'Kyjen',
      company: 'Outward Hound (formerly Kyjen)',
      src: '/work/kyjen.webp',
      alt: 'Kyjen product page from 2011 for a plush hedgehog dog toy, under a blue and orange banner of dogs',
    },
    lede: 'I led web design work, bringing visual design and web production together.',
    points: [],
  },
  {
    company: 'Paradise Pen',
    title: 'Web Manager',
    year: 2014,
    to: '2018',
    tone: 'cyan',
    shot: {
      site: 'Paradise Pen',
      src: '/work/paradise-pen.webp',
      alt: 'Paradise Pen homepage with a Montblanc banner above fountain, roller ball and ball point pens',
    },
    lede: 'I managed the company’s web presence and supported ongoing development and digital operations.',
    points: [
      'Planned e-commerce campaigns.',
      'Managed an email subscriber base of over 100,000 people.',
    ],
  },
  {
    company: 'ZippyPaws',
    title: 'Web Manager / Senior Developer',
    year: 2018,
    to: 'now',
    tone: 'pink',
    lede: 'I own the web development ecosystem as its hands-on technical lead, from architecture through integrations, deployment and upkeep.',
    points: [
      'Lead web development and technical direction, and oversee the web development team.',
      'Split one website into dedicated consumer and wholesale platforms, then rebuilt and consolidated them into one.',
      'Modernized the codebase and cut accumulated technical debt.',
      'Built custom WordPress plugins: a rewards system, AI product discovery with Google Gemini, and discontinued-product handling tied to the ERP.',
      'Own releases with Git and Deployer PHP, from development through production.',
    ],
  },
];

export const education = {
  school: 'Westwood College, Denver',
  course: 'Visual Communications',
  year: '2006',
};

export const stack = [
  [
    'Front end',
    'HTML5, CSS3, JavaScript, Bootstrap, Tailwind CSS, responsive development, UI implementation',
  ],
  [
    'Back end',
    'PHP, Laravel, MySQL, custom plugin development, REST API integrations',
  ],
  ['WordPress', 'WordPress, WooCommerce, Roots.io, Sage, Bedrock'],
  ['Platforms', 'Magento, CS-Cart'],
  [
    'Tools and delivery',
    'Git, Visual Studio Code, Deployer PHP, deployment workflows',
  ],
  [
    'AI and design',
    'Claude, Google Gemini, AI-assisted development, Adobe Photoshop',
  ],
];
