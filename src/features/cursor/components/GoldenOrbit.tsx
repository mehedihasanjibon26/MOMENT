"use client";

import { useEffect, useRef } from "react";
import styles from "../styles/goldenOrbit.module.css";

const nativeTarget = 'input, textarea, select, iframe, [contenteditable]:not([contenteditable="false"]), [data-native-cursor]';
const watchTarget = '#story [aria-label^="360 degree watch"], #story [class*="watch360_viewer"], #story canvas';
const imageTarget = '#beyond-the-dial [class*="_visual__"], #beyond-the-dial [role="img"], #beyond-the-dial figure';
const linkTarget = 'a[href], button:not(:disabled), [role="button"], [role="link"], summary, label[for]';

export function GoldenOrbit() {
  const overlay = useRef<HTMLDivElement>(null);
  const follower = useRef<HTMLDivElement>(null);
  const point = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = overlay.current;
    const ring = follower.current;
    const dot = point.current;
    if (!root || !ring || !dot) return;

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let active = false;
    let frame = 0;
    let lastTime = 0;
    let x = 0, y = 0, rx = 0, ry = 0;
    let pressed = false;

    const eligible = () => fine.matches && !reduced.matches;
    const place = (el: HTMLElement, px: number, py: number) => {
      el.style.transform = `translate3d(${px}px, ${py}px, 0)`;
    };

    const hide = () => {
      active = false;
      pressed = false;
      root.dataset.visible = "false";
      root.dataset.pressed = "false";
      delete document.body.dataset.momentCursor;
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
    };

    const animate = (now: number) => {
      frame = 0;
      if (!active) return;
      const dt = lastTime ? Math.min(now - lastTime, 50) : 16.67;
      lastTime = now;
      const blend = 1 - Math.exp(-dt / 88);
      rx += (x - rx) * blend;
      ry += (y - ry) * blend;
      if (Math.abs(x - rx) + Math.abs(y - ry) < 0.2) {
        rx = x; ry = y;
        lastTime = 0;
        place(ring, rx, ry);
        return;
      }
      place(ring, rx, ry);
      frame = requestAnimationFrame(animate);
    };

    const setMode = (target: Element | null) => {
      root.dataset.mode = target?.closest(watchTarget) ? "watch"
        : target?.closest(imageTarget) ? "image"
        : target?.closest(linkTarget) ? "link"
        : "normal";
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !eligible()) {
        hide(); return;
      }
      const target = event.target instanceof Element ? event.target : null;
      if (!target || target.closest(nativeTarget)) {
        hide(); return;
      }
      x = event.clientX; y = event.clientY;
      setMode(target);
      place(dot, x, y);
      if (!active) {
        active = true;
        rx = x; ry = y;
        place(ring, rx, ry);
        root.dataset.visible = "true";
        document.body.dataset.momentCursor = "active";
      }
      if (!frame) frame = requestAnimationFrame(animate);
    };

    const onDown = (event: PointerEvent) => {
      if (!active || event.pointerType !== "mouse") return;
      pressed = true;
      root.dataset.pressed = "true";
    };
    const onUp = () => {
      if (!pressed) return;
      pressed = false;
      root.dataset.pressed = "false";
    };
    const onOut = (event: PointerEvent) => {
      if (event.relatedTarget === null) hide();
    };
    const onScroll = () => {
      if (!active) return;
      const target = document.elementFromPoint(x, y);
      if (!target || target.closest(nativeTarget)) { hide(); return; }
      setMode(target);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Tab") hide();
    };
    const onVisibility = () => { if (document.hidden) hide(); };
    const onMediaChange = () => { if (!eligible()) hide(); };

    window.addEventListener("pointermove", onMove, { passive: true, capture: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("pointercancel", hide);
    window.addEventListener("pointerout", onOut);
    window.addEventListener("blur", hide);
    window.addEventListener("scroll", onScroll, { passive: true, capture: true });
    window.addEventListener("keydown", onKey);
    document.addEventListener("visibilitychange", onVisibility);
    fine.addEventListener("change", onMediaChange);
    reduced.addEventListener("change", onMediaChange);

    return () => {
      window.removeEventListener("pointermove", onMove, true);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", hide);
      window.removeEventListener("pointerout", onOut);
      window.removeEventListener("blur", hide);
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("visibilitychange", onVisibility);
      fine.removeEventListener("change", onMediaChange);
      reduced.removeEventListener("change", onMediaChange);
      hide();
    };
  }, []);

  return (
    <div ref={overlay} className={styles.overlay} aria-hidden="true" data-visible="false" data-mode="normal" data-pressed="false">
      <div ref={follower} className={styles.anchor}>
        <div className={styles.ring}>
          <span className={styles.watchLabel}>360&deg;</span>
          <span className={styles.imageLabel}>EXPLORE</span>
        </div>
      </div>
      <div ref={point} className={styles.anchor}>
        <span className={styles.dot} />
      </div>
    </div>
  );
}
