import type { CSSProperties } from "react";
import { COURSES, EMAIL, LOGS, SOCIALS } from "../data";

const d = (n: number) => ({ "--d": n }) as CSSProperties;

export function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">01 — Introduction</span>
          <div className="section-head__main">
            <h2 id="about-title" className="visually-hidden">About</h2>
            <p className="statement statement--wide reveal">
              I’m Simon, a BSc. CSIT student from <em>Dang, Nepal</em>. This portfolio documents my
              journey through the foundational years of computer science.
            </p>
          </div>
        </div>

        <div className="split">
          <div />
          <div className="reveal">
            <p className="mt-2">
              <a href="#coursework" className="link-arrow">
                See what I’m studying <span aria-hidden="true">→</span>
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Coursework() {
  return (
    <section className="section" id="coursework" aria-labelledby="coursework-title">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">02 — Coursework</span>
          <div className="section-head__action">
            <h2 id="coursework-title" className="reveal">
              What I’m <em>studying</em> right now
            </h2>
          </div>
        </div>

        <div className="course-list">
          {COURSES.map((c, i) => (
            <div className="course-row reveal" key={c.name} style={d(i)}>
              <span className="course-num">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="course-name">{c.name}</h3>
              <p className="course-desc">{c.desc}</p>
              <div className="course-meta">
                {c.tags.map((t) => (
                  <span className="tag" key={t}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LearningLog() {
  return (
    <section className="section section--alt" id="log" aria-labelledby="log-title">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">06 — Learning log</span>
          <div className="section-head__action">
            <h2 id="log-title" className="reveal">
              Notes from the <em>notebook</em>
            </h2>
          </div>
        </div>

        <div className="log-list">
          {LOGS.map((l, i) => (
            <article className="log-item reveal" key={l.title} style={d(i)}>
              <a className="log-link" href="#log">
                <div className="log-date">
                  <span>{l.date}</span>
                  <span>{l.read}</span>
                </div>
                <div>
                  <h3 className="log-title">{l.title}</h3>
                  <p className="log-excerpt">{l.excerpt}</p>
                </div>
                <div className="log-tags">
                  <span className="tag">{l.tag}</span>
                </div>
                <span className="log-arrow" aria-hidden="true">→</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CtaBand() {
  const linkedin = SOCIALS.find((s) => s.label === "LinkedIn")!;
  return (
    <section className="cta-band" id="contact" aria-labelledby="cta-title">
      <div className="container">
        <span className="eyebrow reveal">07 — Contact</span>
        <h2 className="cta-title reveal" id="cta-title" style={d(1)}>
          Got an idea? <a href={`mailto:${EMAIL}`}>Say hello.</a>
        </h2>
        <div className="cta-actions reveal" style={d(2)}>
          <a className="btn btn--primary" href={`mailto:${EMAIL}`}>
            Email me <span className="arrow" aria-hidden="true">→</span>
          </a>
          <a className="btn" href={linkedin.href} target="_blank" rel="noopener noreferrer">
            Connect on LinkedIn <span className="arrow" aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}