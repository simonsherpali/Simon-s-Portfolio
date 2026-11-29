import type { CSSProperties } from "react";
import { ACHIEVEMENTS } from "../data";

const d = (n: number) => ({ "--d": n }) as CSSProperties;

export default function Achievements() {
  return (
    <section className="section section--alt" id="achievements" aria-labelledby="achievements-title">
      <div className="container">
        <div className="section-head section-head--center">
          <span className="eyebrow">02 — Achievements</span>
          <div className="section-head__action">
            <h2 id="achievements-title" className="reveal">
              Certificates &amp; <em>achievements</em>
            </h2>
          </div>
        </div>

        <div className="award-grid">
          {ACHIEVEMENTS.map((a, i) => (
            <div className="reveal" key={`${a.title}-${i}`} style={d(i)}>
              <article className="award-card">
                <div className="award-card__top">
                  <span className="tag">{a.kind}</span>
                  <span className="mono">{a.year}</span>
                </div>
                <h3 className="award-card__title">{a.title}</h3>
                <p className="award-card__issuer">{a.issuer}</p>
                {a.link && (
                  <a className="link-arrow" href={a.link} target="_blank" rel="noopener noreferrer">
                    View <span aria-hidden="true">↗</span>
                  </a>
                )}
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}