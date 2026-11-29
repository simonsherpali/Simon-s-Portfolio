import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

/** Adds `is-visible` to any `.reveal` element once it scrolls into view. */
export function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export type Theme = "light" | "dark" | "sage" | "burgundy";

export const THEME_OPTIONS: { id: Theme; label: string }[] = [
  { id: "light", label: "Light" },
  { id: "dark", label: "Dark" },
  { id: "sage", label: "Sage" },
  { id: "burgundy", label: "Burgundy" },
];

const META_COLOR: Record<Theme, string> = {
  light: "#F6F3EC",
  dark: "#0E0E0E",
  sage: "#E5E8CE",
  burgundy: "#790B13",
};

const readTheme = (): Theme => {
  const t = document.documentElement.getAttribute("data-theme");
  return t === "dark" || t === "sage" || t === "burgundy" ? t : "light";
};

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(readTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", META_COLOR[theme]);
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  const select = useCallback((next: Theme) => {
    const root = document.documentElement;
    if (root.getAttribute("data-theme") === next) return;

    const apply = () => {
      root.setAttribute("data-theme", next);
      setTheme(next);
    };

    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { finished: Promise<unknown> };
    };
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!doc.startViewTransition || reduceMotion) {
      apply();
      return;
    }

    // Pause every element's own color transitions while the page cross-fades
    root.classList.add("theme-switching");
    const transition = doc.startViewTransition(() => {
      flushSync(apply);
    });
    transition.finished.finally(() => root.classList.remove("theme-switching"));
  }, []);

  return { theme, select };
}

/** Live clock for Nepal Time (HH:MM). */
export function useNepalClock() {
  const fmt = () =>
    new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: "Asia/Kathmandu",
    }).format(new Date());
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 15000);
    return () => clearInterval(id);
  }, []);
  return time;
}

/** Toggle the `inert` attribute (works regardless of React typings). */
export function useInert<T extends HTMLElement>(inert: boolean) {
  const ref = useRef<T>(null);
  useEffect(() => {
    if (!ref.current) return;
    if (inert) ref.current.setAttribute("inert", "");
    else ref.current.removeAttribute("inert");
  }, [inert]);
  return ref;
}

/** Returns the id of the section currently in view. */
export function useScrollSpy(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const on = () => {
      const line = window.innerHeight * 0.35;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ids.join("|")]);
  return active;
}

/** Drives the thin reading-progress bar at the top of the page. */
export function useScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
        if (ref.current) ref.current.style.transform = `scaleX(${p})`;
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);
  return ref;
}