import { EMAIL, NAV, SOCIALS } from "../data";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <p className="footer-statement">
            Still learning. <em>Always</em> building.
          </p>
          <div className="footer-cols">
            <div>
              <h4 className="meta-label">Sections</h4>
              <ul>
                {NAV.map((n) => (
                  <li key={n.id}>
                    <a href={`#${n.id}`}>{n.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="meta-label">Elsewhere</h4>
              <ul>
                {SOCIALS.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer">
                      {s.label} ↗
                    </a>
                  </li>
                ))}
                <li>
                  <a href={`mailto:${EMAIL}`}>Email ↗</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span className="meta">© {new Date().getFullYear()} Simon — Dang, Nepal</span>
          <button type="button" className="meta" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
