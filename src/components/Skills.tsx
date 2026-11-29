import type { CSSProperties } from "react";
import { SKILLS } from "../data";

const d = (n: number) => ({ "--d": n }) as CSSProperties;

export default function Skills() {
  return (
    <section className="section section--alt" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">04 — Skills</span>
          <div className="section-head__action">
            <h2 id="skills-title" className="reveal">
              Skills <em>portfolio</em>
            </h2>
          </div>
        </div>

        <div className="skill-groups">
          {SKILLS.map((g, i) => (
            <div className="skill-group reveal" key={g.title} style={d(i)}>
              <div className="skill-group__head">
                <h3>{g.title}</h3>
                <span className="skill-level">{g.level}</span>
              </div>
              <div className="skill-list">
                {g.items.map((s) => (
                  <div className="skill-item" key={s.name}>
                    <span className="skill-name">{s.name}</span>
                    <span className="skill-level">{s.level}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}