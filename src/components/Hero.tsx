import { useRef, useState } from "react";
import type { CSSProperties, MouseEvent } from "react";
import { SOCIALS } from "../data";
import { useNepalClock } from "../hooks";

const lineDelay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

const ICONS: Record<string, React.ReactNode> = {
  GitHub: (
    <>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </>
  ),
  Instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </>
  ),
  LinkedIn: (
    <>
      <path d="M6 9v9M6 6v.01M10 18v-9M10 13a4 4 0 0 1 8 0v5" />
    </>
  ),
};

export default function Hero() {
  const time = useNepalClock();
  const figRef = useRef<HTMLElement>(null);
  const [imgOk, setImgOk] = useState(true);

  // Subtle pointer-driven tilt / parallax on the portrait
  const onMove = (e: MouseEvent<HTMLElement>) => {
    const el = figRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--rx", `${(-y * 6).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(x * 8).toFixed(2)}deg`);
    el.style.setProperty("--px", `${(-x * 14).toFixed(1)}px`);
    el.style.setProperty("--py", `${(-y * 14).toFixed(1)}px`);
  };
  const onLeave = () => {
    const el = figRef.current;
    if (!el) return;
    ["--rx", "--ry", "--px", "--py"].forEach((v) => el.style.removeProperty(v));
  };

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__shell">
        <div className="hero__main container">
          <div className="hero__copy">
            <h1 className="hero__title" id="hero-title">
              <span className="hero__line">
                <span className="hero__line-inner" style={lineDelay(0.1)}>Hi,</span>
              </span>
              <span className="hero__line">
                <span className="hero__line-inner" style={lineDelay(0.22)}>
                  I’m <em>Simon</em>
                </span>
              </span>
                          <span className="hero__line">
                <span className="hero__line-inner" style={lineDelay(0.34)} aria-hidden="true">
                  &nbsp;
                </span>
              </span>
            </h1>

            <p className="hero__intro">
                            A BSc. CSIT student from Dang, Nepal. This is where I share my work, my projects and what I’m
              learning along the way.
            </p>

            <div className="hero__actions">
              <a className="hero__btn hero__btn--primary" href="#about">
                Meet Simon <span className="hero__btn-arrow" aria-hidden="true">→</span>
              </a>
              <a className="hero__btn hero__btn--ghost" href="#log">
                Read the learning log <span className="hero__btn-arrow" aria-hidden="true">→</span>
              </a>
            </div>

            <ul className="hero__social" aria-label="Social links">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      {ICONS[s.label]}
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <figure className="hero__portrait" ref={figRef} onMouseMove={onMove} onMouseLeave={onLeave}>
            <div className="hero__frame">
              <div className="hero__frame-inner">
                <div className="hero__media">
                  <div className="hero__fallback" aria-hidden="true">
                    <span>S</span>
                  </div>
                  {/* Optional: drop a photo at /public/portrait.jpg and it will appear here */}
                  <img
                    className="hero__img"
                    src="/portrait.jpg"
                    alt="Portrait of Simon"
                    hidden={!imgOk}
                    onError={() => setImgOk(false)}
                  />
                </div>
              </div>
            </div>
          </figure>
        </div>

        <div className="hero__strip container">
          <dl className="hero__meta">
            <div className="hero__meta-item">
              <dt>BASED IN</dt>
              <dd>Dang, Nepal</dd>
            </div>
            <div className="hero__meta-item">
              <dt>STUDYING</dt>
              <dd>BSc. CSIT</dd>
            </div>
            <div className="hero__meta-item">
              <dt>LOCAL TIME</dt>
              <dd>{time} NPT</dd>
            </div>
          </dl>
          <a className="hero__scroll" href="#about">
            SCROLL <span className="hero__scroll-arrow" aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}