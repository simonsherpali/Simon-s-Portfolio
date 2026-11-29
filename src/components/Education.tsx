import type { CSSProperties } from "react";
import { MILESTONES } from "../data";

const d = (n: number) => ({ "--d": n }) as CSSProperties;

export default function Education() {
  return (
    <section className="section" id="education" aria-labelledby="education-title">
      <div className="container">
        <div className="section-head section-head--center">
          <span className="eyebrow">03 — Education</span>
          <div className="section-head__action">
            <h2 id="education-title" className="reveal">
              Education <em>milestones</em>
            </h2>
          </div>
        </div>

        <ol className="milestones">
          {MILESTONES.map((m, i) => (
            <li className="milestone reveal" key={`${m.title}-${i}`} style={d(i)}>
              <span className="milestone__year">{m.year}</span>
              <div className="milestone__body">
                <h3 className="milestone__title">{m.title}</h3>
                <span className="milestone__place mono">{m.place}</span>
                <p className="milestone__desc">{m.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}