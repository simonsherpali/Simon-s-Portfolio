import { useEffect, useRef } from "react";

/* --------------------------------------------------------------------------
   IdleFireflies (jonaki)
   15s idle → fireflies arrive and orbit the cursor. No text.
   Any movement, scroll, click or key press scatters them.
   -------------------------------------------------------------------------- */

const IDLE_MS = 15000;
const COUNT = 8;
const ARRIVE_MS = 1600;
const SCATTER_MS = 750;

type Phase = "hidden" | "arriving" | "orbit" | "scatter";

interface Fly {
  el: HTMLSpanElement;
  orbit: number;
  start: number;
  angle: number;
  speed: number;
  wobble: number;
  wobbleSpeed: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  op: number;
}

const rand = (min: number, max: number) => min + Math.random() * (max - min);
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

export default function IdleFireflies() {
  const rootRef = useRef<HTMLDivElement>(null);
  const flyRefs = useRef<HTMLSpanElement[]>([]);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    const root = rootRef.current;
    if (!root) return;

    let mx = 0;
    let my = 0;
    let ax = 0; // where the mouse was when it stopped
    let ay = 0;
    let hasPointer = false;
    let phase: Phase = "hidden";
    let phaseStart = 0;
    let last = 0;
    let raf = 0;
    let idleTimer = 0;

    const flies: Fly[] = flyRefs.current.map((el) => ({
      el, orbit: 0, start: 0, angle: 0, speed: 0, wobble: 0, wobbleSpeed: 0,
      x: 0, y: 0, vx: 0, vy: 0, op: 0,
    }));

    const place = (f: Fly) => {
      f.el.style.transform = `translate3d(${f.x}px, ${f.y}px, 0)`;
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const t = now - phaseStart;

      if (phase === "arriving" || phase === "orbit") {
        if (phase === "arriving" && t >= ARRIVE_MS) phase = "orbit";
        const p = phase === "arriving" ? easeOut(t / ARRIVE_MS) : 1;

        for (const f of flies) {
          f.angle += f.speed * dt;
          f.wobble += f.wobbleSpeed * dt;

          const baseR = f.start + (f.orbit - f.start) * p;
          const r = baseR + Math.sin(f.wobble) * 6;
          f.x = Math.cos(f.angle) * r;
          f.y = Math.sin(f.angle) * r * 0.8 + Math.cos(f.wobble * 1.3) * 3;
          f.el.style.opacity = String(p);
          place(f);
        }
      } else if (phase === "scatter") {
        const p = Math.min(t / SCATTER_MS, 1);
        const drag = Math.pow(0.08, dt);

        for (const f of flies) {
          f.x += f.vx * dt;
          f.y += f.vy * dt;
          f.vx *= drag;
          f.vy *= drag;
          f.el.style.opacity = String(f.op * (1 - p));
          place(f);
        }

        if (p >= 1) {
          phase = "hidden";
          return;
        }
      }

      raf = requestAnimationFrame(tick);
    };

    const summon = () => {
      if (!hasPointer || phase === "arriving" || phase === "orbit") return;

      root.style.transform = `translate3d(${mx}px, ${my}px, 0)`;

      flies.forEach((f, i) => {
        f.orbit = rand(20, 48);
        f.start = rand(110, 170);
        f.angle = (i / COUNT) * Math.PI * 2 + rand(-0.4, 0.4);
        f.speed = rand(0.5, 1.1) * (Math.random() < 0.5 ? -1 : 1);
        f.wobble = rand(0, Math.PI * 2);
        f.wobbleSpeed = rand(1.2, 2.4);
        f.el.style.opacity = "0";
        f.el.style.setProperty("--tw-delay", `${rand(0, 2).toFixed(2)}s`);
        f.el.style.setProperty("--tw-dur", `${rand(1.4, 2.6).toFixed(2)}s`);
      });

      root.classList.add("is-active");

      phase = "arriving";
      phaseStart = last = performance.now();
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(tick);
    };

    const scatter = () => {
      if (phase !== "arriving" && phase !== "orbit") return;

      for (const f of flies) {
        const len = Math.hypot(f.x, f.y) || 1;
        const speed = rand(260, 420);
        f.vx = (f.x / len) * speed + rand(-40, 40);
        f.vy = (f.y / len) * speed + rand(-40, 40);
        f.op = Number(f.el.style.opacity || 0);
      }

      root.classList.remove("is-active");
      phase = "scatter";
      phaseStart = performance.now();
    };

    const wake = () => {
      clearTimeout(idleTimer);
      scatter();
      if (!hasPointer) return;
      idleTimer = window.setTimeout(summon, IDLE_MS);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      mx = e.clientX;
      my = e.clientY;
      // ignore tiny hand jitter (under 4px)
      if (hasPointer && Math.hypot(mx - ax, my - ay) < 4) return;
      ax = mx;
      ay = my;
      hasPointer = true;
      wake();
    };

    const onLeave = () => {
      hasPointer = false;
      wake();
    };

    const html = document.documentElement;
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", wake, { passive: true });
    window.addEventListener("keydown", wake);
    window.addEventListener("wheel", wake, { passive: true });
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("blur", onLeave);
    html.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", wake);
      window.removeEventListener("keydown", wake);
      window.removeEventListener("wheel", wake);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("blur", onLeave);
      html.removeEventListener("mouseleave", onLeave);
      clearTimeout(idleTimer);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={rootRef} className="ff" aria-hidden="true">
      {Array.from({ length: COUNT }, (_, i) => (
        <span
          key={i}
          className="ff-fly"
          ref={(el) => {
            if (el) flyRefs.current[i] = el;
          }}
        >
          <span className="ff-glow" />
        </span>
      ))}
    </div>
  );
}