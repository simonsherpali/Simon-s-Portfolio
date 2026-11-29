import { Fragment, useEffect, useRef, useState } from "react";
import { EMAIL, NAV, SOCIALS } from "../data";
import { THEME_OPTIONS, useInert, useNepalClock, useScrollSpy, useTheme, type Theme } from "../hooks";

 
/* Desktop: "Appearance" pill inside the menu */
function AppearanceMenu({
  theme,
  onSelect,
  menuOpen,
}: {
  theme: Theme;
  onSelect: (t: Theme) => void;
  menuOpen: boolean;
}) {
  const [open, setOpen] = useState(false);
 
  // Fold the options away whenever the menu itself closes
  useEffect(() => {
    if (!menuOpen) setOpen(false);
  }, [menuOpen]);
 
  return (
    <div className="appearance">
      <button
        type="button"
        className="appearance-btn"
        aria-expanded={open}
        aria-controls="appearance-options"
        onClick={() => setOpen((o) => !o)}
      >
        <span>Appearance</span>
        <svg
          className="appearance-chevron"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      <div className={`appearance-options${open ? " is-open" : ""}`} id="appearance-options" role="group" aria-label="Theme">
        <div className="appearance-options__inner">
          <div className="appearance-switch">
            {THEME_OPTIONS.map((o, i) => (
              <Fragment key={o.id}>
                {i > 0 && <span className="appearance-sep" aria-hidden="true">/</span>}
                <button
                  type="button"
                  className="appearance-opt"
                  aria-pressed={theme === o.id}
                  onClick={() => onSelect(o.id)}
                >
                  {o.label}
                </button>
              </Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
 
/* Phone: round theme button in the top bar with a drop-down list */
function ThemePopover({
  theme,
  onSelect,
  menuOpen,
}: {
  theme: Theme;
  onSelect: (t: Theme) => void;
  menuOpen: boolean;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
 
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);
 
  // Close the list when the menu opens
  useEffect(() => {
    if (menuOpen) setOpen(false);
  }, [menuOpen]);
 
  return (
    <div className="theme-pop" ref={ref}>
      <button
        type="button"
        className="theme-pop__btn"
        aria-expanded={open}
        aria-controls="theme-pop-panel"
        aria-label="Change theme"
        onClick={() => setOpen((o) => !o)}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" />
          <path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" />
        </svg>
      </button>
      <div className={`theme-pop__panel${open ? " is-open" : ""}`} id="theme-pop-panel" role="group" aria-label="Theme">
        <div className="appearance-switch">
          {THEME_OPTIONS.map((o) => (
            <button
              key={o.id}
              type="button"
              className="appearance-opt"
              aria-pressed={theme === o.id}
              onClick={() => {
                onSelect(o.id);
                setOpen(false);
              }}
            >
              {o.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
 
export default function Header() {
  const { theme, select } = useTheme();
  const [open, setOpen] = useState(false);
  const time = useNepalClock();
  const active = useScrollSpy(NAV.map((n) => n.id));
  const drawerRef = useInert<HTMLElement>(!open);
 
  useEffect(() => {
    document.documentElement.classList.toggle("drawer-open", open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("drawer-open");
    };
  }, [open]);
 
  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a href="#top" className="brand" aria-label="Simon — Home" onClick={() => setOpen(false)}>
            <span className="brand-mark" aria-hidden="true">S</span>
            <span className="brand-text">
              <span className="brand-name">Simon</span>
              <span className="brand-tag">BSc. CSIT</span>
            </span>
          </a>
 
          <div className="header-actions">
            <ThemePopover theme={theme} onSelect={select} menuOpen={open} />
            <button
              className="menu-btn"
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="drawer"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            >
              <span className="menu-label">{open ? "Close" : "Menu"}</span>
              <span className="menu-icon" aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>
 
      <nav
        className={`drawer${open ? " is-open" : ""}`}
        id="drawer"
        ref={drawerRef}
        aria-label="Main navigation"
        aria-hidden={!open}
      >
        <div className="drawer-inner container">
          <ol className="drawer-nav">
            {NAV.map((item, i) => (
              <li key={item.id} style={{ "--i": i } as React.CSSProperties}>
                <a
                  className={`drawer-link${active === item.id ? " is-active" : ""}`}
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                >
                  <span className="num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="label">{item.label}</span>
                </a>
              </li>
            ))}
          </ol>
 
          <aside className="drawer-side">
            <div className="drawer-block">
              <AppearanceMenu theme={theme} onSelect={select} menuOpen={open} />
            </div>
            <div className="drawer-block">
              <p className="meta-label">Say hello</p>
              <a className="big" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </div>
            <div className="drawer-block">
              <p className="meta-label">Elsewhere</p>
              <div className="drawer-socials">
                {SOCIALS.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
            <p className="meta">Dang, Nepal — <span>{time}</span> NPT</p>
          </aside>
        </div>
      </nav>
    </>
  );
}
 
