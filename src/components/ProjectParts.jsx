import { useEffect, useRef, useState } from 'react';
import { gsap, useMotion } from '../lib/gsap.js';
import { Button } from './ui.jsx';

// Still image that plays its clip while hovered. The project page has the same
// clip with full controls, so nothing depends on hovering.
export function HoverClip({ project: p }) {
  const root = useRef(null);
  useMotion(
    ({ hover }) => {
      const video = root.current.querySelector('video');
      if (!hover || !video) return;
      const card = root.current.closest('.project');
      const on = () => {
        video.currentTime = 0;
        video
          .play()
          .then(() => gsap.to(video, { opacity: 1, duration: 0.2 }))
          .catch(() => {});
      };
      const off = () => {
        video.pause();
        gsap.to(video, { opacity: 0, duration: 0.2 });
      };
      card.addEventListener('pointerenter', on);
      card.addEventListener('pointerleave', off);
      return () => {
        card.removeEventListener('pointerenter', on);
        card.removeEventListener('pointerleave', off);
        video.pause();
      };
    },
    { scope: root }
  );
  return (
    <div className="clip" ref={root}>
      <img
        className="cover"
        src={p.poster}
        alt={p.alt}
        width={p.width}
        height={p.height}
        loading="lazy"
      />
      {p.video && (
        <video
          className="cover"
          src={p.video}
          muted
          loop
          playsInline
          preload="none"
          tabIndex={-1}
          aria-hidden="true"
        />
      )}
    </div>
  );
}

// Loads the running project only when asked for.
export function Demo({ title, src, poster, note, start = `Run ${title}` }) {
  const [on, setOn] = useState(false);
  const frame = useRef(null);
  const root = useRef(null);
  const opened = useRef(false);
  useEffect(() => {
    if (on) {
      opened.current = true;
      frame.current.focus();
    } else if (opened.current)
      root.current.querySelector('.demo-stage button')?.focus();
  }, [on]);
  return (
    <div className="demo" ref={root}>
      <div className="demo-bar">
        <span>{title}</span>
        <div>
          {on && (
            <button type="button" onClick={() => setOn(false)}>
              Stop
            </button>
          )}
          <a href={src} target="_blank" rel="noreferrer">
            Open full size<span className="sr"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
      <div className="demo-stage">
        {on ? (
          <iframe
            ref={frame}
            src={src}
            title={`${title}, running`}
            allow="autoplay; fullscreen; gamepad"
          />
        ) : (
          <>
            <img className="cover" src={poster} alt="" />
            <Button tone="pink" onClick={() => setOn(true)}>
              {start}
            </Button>
          </>
        )}
      </div>
      {note && <p className="demo-note">{note}</p>}
    </div>
  );
}

const TOKEN =
  /(\/\*[\s\S]*?\*\/|\/\/[^\n]*)|('(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|`(?:\\.|[^`\\])*`)|\b(const|let|if|else|for|while|return|new|function|export|async|await|switch|case|default|break|continue|this|typeof|null|true|false)\b/g;

function paint(source) {
  const out = [];
  let last = 0;
  for (const m of source.matchAll(TOKEN)) {
    out.push(source.slice(last, m.index));
    out.push(
      <span
        key={m.index}
        className={
          m[1] ? 'token-comment' : m[2] ? 'token-string' : 'token-keyword'
        }
      >
        {m[0]}
      </span>
    );
    last = m.index + m[0].length;
  }
  return [...out, source.slice(last)];
}

export function Code({ code }) {
  return (
    <section className="code">
      <div className="wrap split">
        <div>
          <h2>From the source</h2>
          <p>{code.why}</p>
          <div className="btns">
            <Button href={code.href} tone="line">
              See it on GitHub
            </Button>
          </div>
        </div>
        <figure className="panel tone-black">
          <figcaption>{code.file}</figcaption>
          <pre tabIndex={0} role="region" aria-label={`Code from ${code.file}`}>
            <code>{paint(code.source.trimEnd())}</code>
          </pre>
        </figure>
      </div>
    </section>
  );
}
