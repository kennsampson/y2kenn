import wrappedCode from './code/wrapped.txt?raw';
import spindleCode from './code/spindle.txt?raw';
import expCode from './code/exp.txt?raw';
import snesCode from './code/snes-room.txt?raw';
import { site } from './site.js';

// The excerpts are copied unchanged from the repositories. Each link points at
// the exact lines and commit they came from.
const repo = (name) => `https://github.com/kennsampson/${name}`;

export const projects = [
  {
    slug: 'spindle',
    title: 'Spindle',
    line: 'A living 3D shelf for a Discogs music collection.',
    about: [
      'Album covers hang on an endless wall you can drag around. Pick one and its jewel case flies out. You can turn it, open the lid, lift the disc and read the tracklist on the back.',
      'It imports a real Discogs collection through a small Express server. Records with no cover get a sleeve drawn from their own details.',
    ],
    stack: ['Three.js', 'GSAP', 'Express', 'Discogs API'],
    poster: '/projects/spindle.webp',
    width: 1152,
    height: 720,
    alt: 'Spindle showing a CD jewel case beside its tracklist, over a wall of album covers',
    video: '/projects/spindle.mp4',
    videoText:
      'The cover wall is dragged, one record is picked, its case flies forward and opens, and the disc lifts out.',
    demo: '/demos/spindle/index.html',
    demoNote:
      'This demo uses a crate of invented records saved in your browser. Drag the wall, or use the arrow keys.',
    repo: repo('spindle'),
    code: {
      file: 'public/js/jewelcase.js',
      source: spindleCode,
      href: `${repo('spindle')}/blob/31393da6120ffebb617b8fb320074894f53dbd26/public/js/jewelcase.js#L323-L336`,
      why: 'Closing the case can’t just shut the lid. If the disc is out it has to go back first, so each step works out how long to wait for the one before it.',
    },
  },
  {
    slug: 'unwrapped',
    title: 'Unwrapped',
    line: 'Your year in music, made from your own Apple Music library.',
    about: [
      'Drop in a library export and it becomes a story you tap through: top artists, minutes played, skips, and a listening personality.',
      'The file is read by a worker inside the browser and is never uploaded. If you leave album art on, only artist and album names go to Apple’s search.',
    ],
    stack: ['GSAP', 'Matter.js', 'Web Workers', 'Vite'],
    poster: '/projects/wrapped.webp',
    width: 1152,
    height: 720,
    alt: 'Unwrapped story card listing top artists like a festival lineup',
    video: '/projects/wrapped.mp4',
    videoText:
      'Story cards play in turn: plays for the year, minutes of music, albums in the library, then a lineup of top artists.',
    demo: '/demos/wrapped/index.html',
    demoNote:
      'No export handy? Choose the sample library. Its artists and songs are made up.',
    repo: repo('wrapped'),
    code: {
      file: 'src/parser.worker.js',
      source: wrappedCode,
      href: `${repo('wrapped')}/blob/9c05520b3c7567c76c185cbd685140015d4ceb11/src/parser.worker.js#L17-L64`,
      why: 'Library exports can be huge. This reads one in a single pass with a small stack, instead of building a full XML document in memory.',
    },
  },
  {
    slug: 'exp',
    to: '/exp',
    title: 'EXP',
    line: 'My career as a walkable JRPG town.',
    stack: ['Phaser', 'Tiled', 'GSAP', 'Web Audio'],
    poster: '/projects/exp.webp',
    width: 960,
    height: 720,
    alt: 'EXP, a pixel-art town where the player is talking to a villager',
    video: '/projects/exp.mp4',
    videoText:
      'The player crosses a bridge into a pixel-art town, walks up the path, and talks to a villager.',
    demo: site.exp,
    repo: repo('exp'),
    code: {
      file: 'src/game/managers/ProgressManager.js',
      source: expCode,
      href: `${repo('exp')}/blob/2439be17d071ceb45b43d9640a048ad77f9b9e60/src/game/managers/ProgressManager.js#L21-L50`,
      why: 'Villagers only open up once you’ve met the right people. The rules are pure functions, kept apart from the game engine so they can be tested without a browser.',
    },
  },
  {
    slug: 'snes-room',
    title: 'SNES Room',
    line: 'A 90s bedroom in 3D, with a Super Nintendo on the floor.',
    status: 'In progress',
    about: [
      'A Three.js scene with a CRT, a console, game boxes and posters, lit like it’s past bedtime.',
      'The room is modeled and lit. Powering on the console and picking a game come next, so there’s no demo to play yet.',
    ],
    stack: ['Three.js', 'GSAP', 'Webpack'],
    poster: '/projects/snes-room.webp',
    width: 1152,
    height: 648,
    alt: 'A dim bedroom in 3D with a Super Nintendo and controller on a rug, and a skateboard by the wall',
    repo: repo('snes-room'),
    code: {
      file: 'src/js/modules/Objects.js',
      source: snesCode,
      href: `${repo('snes-room')}/blob/bcec3614b4999a9214fa4aef8769c119ae8a03b6/src/js/modules/Objects.js#L19-L43`,
      why: 'Everything in the room goes through one loader. It places the model, turns on shadows, then lets each object adjust its own materials.',
    },
  },
];
