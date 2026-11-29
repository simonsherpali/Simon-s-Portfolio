import type { CSSProperties } from "react";
import { INTERESTS } from "../data";

const d = (n: number) => ({ "--d": n }) as CSSProperties;

export default function Interests() {
  return (
    <section className="section" id="interests" aria-labelledby="interests-title">
      <div className="container">
        <div className="section-head section-head--center">
          <span className="eyebrow">01 — Interests</span>
          <div className="section-head__action">
            <h2 id="interests-title" className="reveal">
              Interests beyond <em>computer science</em>
            </h2>
          </div>
        </div>

        <div className="interest-grid">
          {INTERESTS.map((it, i) => (
            <div className="reveal" key={it.name} style={d(i)}>
              <article className="interest-card">
                <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="interest-card__name">{it.name}</h3>
                {it.desc && <p className="interest-card__desc">{it.desc}</p>}
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}