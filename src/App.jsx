import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import {
  Route,
  Routes,
  useLocation,
  useNavigationType,
} from 'react-router-dom';
import { ScrollTrigger, motionIsOn } from './lib/gsap.js';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Wipe from './components/Wipe.jsx';
import Home from './pages/Home.jsx';
import Work from './pages/Work.jsx';
import CaseStudy from './pages/CaseStudy.jsx';
import Projects from './pages/Projects.jsx';
import Project from './pages/Project.jsx';
import Exp from './pages/Exp.jsx';
import Resume from './pages/Resume.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import NotFound from './pages/NotFound.jsx';

window.history.scrollRestoration = 'manual';

// The router changes the address straight away. `shown` is the page on screen,
// which only changes once the wipe has covered the old one.
export default function App() {
  const location = useLocation();
  const navType = useNavigationType();
  const [shown, setShown] = useState(location);
  const latest = useRef({ location, navType });
  const wipe = useRef(null);
  const scrolls = useRef(new Map());
  const first = useRef(true);

  useLayoutEffect(() => {
    latest.current = { location, navType };
    if (location.key === shown.key) return;
    if (!wipe.current.busy()) scrolls.current.set(shown.key, window.scrollY);
    if (location.pathname === shown.pathname || !motionIsOn()) {
      // The old page's scroll position has to be saved before it is replaced.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setShown(location);
    } else {
      wipe.current.cover(location.pathname, () =>
        setShown(latest.current.location)
      );
    }
    // Runs once per navigation. `shown` changing must not start another one.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location]);

  useLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const back =
      latest.current.navType === 'POP'
        ? (scrolls.current.get(shown.key) ?? 0)
        : 0;
    window.scrollTo(0, 0);
    ScrollTrigger.refresh();
    window.scrollTo(0, back);
    // Move focus to the new page's heading so it is announced.
    document.querySelector('main h1')?.focus({ preventScroll: true });
    wipe.current.reveal();
  }, [shown.key]);

  const setInert = useCallback((on) => {
    document.getElementById('main').inert = on;
    document.getElementById('footer').inert = on;
  }, []);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header onMenu={setInert} />
      <main id="main" tabIndex={-1} key={shown.pathname}>
        <Routes location={shown}>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/work/zippypaws" element={<CaseStudy />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<Project />} />
          <Route path="/exp" element={<Exp />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer path={shown.pathname} />
      <Wipe ref={wipe} />
    </>
  );
}
