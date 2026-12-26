import gsap from 'gsap';
import { useSyncExternalStore } from 'react';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';

gsap.registerPlugin(
  useGSAP,
  ScrollTrigger,
  SplitText,
  DrawSVGPlugin,
  MotionPathPlugin
);
ScrollTrigger.config({ ignoreMobileResize: true });

// Motion preference. Follows the operating system until the visitor uses the
// switch in the header, then remembers their choice.
const KEY = 'y2kenn-motion';
const system = window.matchMedia('(prefers-reduced-motion: reduce)');
const read = () => {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
};
const listeners = new Set();
let motion;

function apply() {
  motion = read() ? read() === 'on' : !system.matches;
  document.documentElement.dataset.motion = motion ? 'on' : 'off';
}
apply();
const notify = () => {
  apply();
  listeners.forEach((fn) => fn());
};
system.addEventListener('change', notify);

export const motionIsOn = () => motion;
export function setMotion(on) {
  try {
    localStorage.setItem(KEY, on ? 'on' : 'off');
  } catch {
    /* private mode */
  }
  document.documentElement.dataset.motion = on ? 'on' : 'off';
  motion = on;
  listeners.forEach((fn) => fn());
}
const subscribe = (fn) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};
export const useMotionOn = () => useSyncExternalStore(subscribe, motionIsOn);

// Every animation on the site goes through this hook. With motion off nothing
// runs and the page shows its finished layout. `wide` is true when there is
// room for pinned scenes. The CSS uses the same breakpoint.
export const WIDE = '(min-width: 900px) and (min-height: 620px)';

export function useMotion(setup, { scope, deps = [] } = {}) {
  const on = useMotionOn();
  useGSAP(
    (context, contextSafe) => {
      if (!on) return;
      gsap.matchMedia().add(
        {
          wide: WIDE,
          compact: `not all and ${WIDE}`,
          hover: '(hover: hover)',
        },
        (mm) => setup(mm.conditions, contextSafe)
      );
    },
    { scope, dependencies: [on, ...deps], revertOnUpdate: true }
  );
}

// Entrances wait for the page wipe to clear when there is one.
export const wipe = { active: false };
export const enterDelay = () => (wipe.active ? 0.3 : 0.05);

export { gsap, ScrollTrigger, SplitText };
