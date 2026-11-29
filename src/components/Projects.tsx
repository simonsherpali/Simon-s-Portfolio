import type { CSSProperties } from "react";
import { PROJECTS } from "../data";

const d = (n: number) => ({ "--d": n }) as CSSProperties;

export default function Projects() {
  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <div className="container">
                <div className="section-head section-head--center">
          <span className="eyebrow">05 — Selected work</span>
          <div className="section-head__action">
            <h2 id="projects-title" className="reveal">
              Featured <em>coursework</em> &amp; projects
            </h2>
          </div>
        </div>

        <div className="project-grid">
          {PROJECTS.map((p, i) => (
            <div className="reveal" key={p.title} style={d(i)}>
              <article className="project-card">
                <div className="project-media">
                  <span className="project-corner">Fig. {p.num}</span>
                  <span className="tag project-status">{p.status}</span>
                  <span className={`project-glyph${p.mono ? " project-glyph--mono" : ""}`}>{p.glyph}</span>
                </div>
                <div className="project-body">
                  <div className="project-meta">
                    <span className="mono">{p.num}</span>
                    <span className="mono">{p.label}</span>
                  </div>
                  <h3 className="project-title">{p.title}</h3>
                  <p className="project-desc">{p.desc}</p>
                  <div className="project-footer">
                    {p.tags.map((t) => (
                      <span className="tag" key={t}>{t}</span>
                    ))}
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}