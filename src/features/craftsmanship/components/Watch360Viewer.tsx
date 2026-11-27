"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import styles from "../styles/watch360.module.css";

const COUNT = 300;
const WIDTH = 720;
const HEIGHT = 1280;
const REVOLUTION_MS = 12000;
const PIXELS_PER_TURN = 680;
const MAX_CACHE = 48;
const CONCURRENCY = 6;
const wrap = (n: number) => ((n % COUNT) + COUNT) % COUNT;
const url = (index: number) => `/assets/watch/frames-360/frame-${String(wrap(index) + 1).padStart(3, "0")}.webp`;
const frameDistance = (a: number, b: number) => Math.min(wrap(a - b), wrap(b - a));

export function Watch360Viewer({ onViewChange }: { onViewChange?: (view: number) => void } = {}) {
  const host = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const current = useRef(0);
  const target = useRef(0);
  const hovered = useRef(false);
  const focused = useRef(false);
  const touch = useRef<number | null>(null);
  const lastX = useRef<number | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const node = host.current;
    const surface = canvas.current;
    if (!node || !surface) return;
    const ctx = surface.getContext("2d", { alpha: true });
    if (!ctx) return;
    const compact = window.matchMedia("(pointer: coarse)").matches;
    const maxCache = compact ? 24 : MAX_CACHE;
    const ahead = compact ? 14 : 24;
    const behind = compact ? 6 : 10;
    const concurrency = compact ? 4 : CONCURRENCY;
    const cache = new Map<number, ImageBitmap>();
    const pending = new Set<number>();
    const retryAt = new Map<number, number>();
    const abort = new AbortController();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let disposed = false;
    let visible = false;
    let painted = false;
    let displayed = -1;
    let lastView = -1;
    let raf = 0;
    let previous = 0;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      previous = 0;
    }, { rootMargin: "100px" });
    observer.observe(node);

    function load(index: number) {
      const i = wrap(index);
      if (cache.has(i) || pending.has(i) || pending.size >= concurrency || (retryAt.get(i) ?? 0) > performance.now()) return;
      pending.add(i);
      void fetch(url(i), { signal: abort.signal })
        .then(res => { if (!res.ok) throw new Error("Frame unavailable"); return res.blob(); })
        .then(blob => createImageBitmap(blob))
        .then(bitmap => {
          if (disposed) { bitmap.close(); return; }
          cache.set(i, bitmap);
          retryAt.delete(i);
        })
        .catch(() => { if (!disposed) retryAt.set(i, performance.now() + 3000); })
        .finally(() => pending.delete(i));
    }

    function trim(index: number) {
      if (cache.size <= maxCache) return;
      const farthest = [...cache.keys()].sort((a, b) => frameDistance(b, index) - frameDistance(a, index));
      for (const key of farthest) {
        if (cache.size <= maxCache) break;
        if (key === displayed) continue;
        cache.get(key)?.close();
        cache.delete(key);
      }
    }

    function tick(now: number) {
      raf = requestAnimationFrame(tick);
      const dt = previous ? Math.min(now - previous, 50) : 0;
      previous = now;
      if (!visible || document.hidden) return;
      const manual = hovered.current || focused.current || touch.current !== null;
      const direction = manual && target.current < current.current ? -1 : 1;
      if (painted) {
        if (manual) {
          current.current += (target.current - current.current) * (1 - Math.exp(-dt / 65));
          if (Math.abs(target.current - current.current) < 0.08) current.current = target.current;
        } else if (!reduced.matches) {
          const next = current.current + dt * COUNT / REVOLUTION_MS;
          if (cache.has(wrap(Math.round(next)))) current.current = next;
          target.current = current.current;
        }
      }
      const i = wrap(Math.round(current.current));
      load(i);
      if (manual) load(Math.round(target.current));
      for (let offset = 1; offset <= ahead; offset++) {
        load(i + offset * direction);
        if (offset <= behind) load(i - offset * direction);
      }
      const bitmap = cache.get(i);
      if (bitmap && displayed !== i && ctx) {
        ctx.clearRect(0, 0, WIDTH, HEIGHT);
        ctx.drawImage(bitmap, 0, 0, WIDTH, HEIGHT);
        displayed = i;
        const view = Math.floor((i + COUNT / 8) / (COUNT / 4)) % 4;
        if (view !== lastView) {
          lastView = view;
          onViewChange?.(view);
        }
        if (!painted) { painted = true; setReady(true); }
      }
      trim(i);
    }
    raf = requestAnimationFrame(tick);
    return () => {
      disposed = true;
      abort.abort();
      observer.disconnect();
      cancelAnimationFrame(raf);
      cache.forEach(bitmap => bitmap.close());
      cache.clear();
    };
  }, [onViewChange]);

  const begin = (x: number) => { lastX.current = x; target.current = current.current; };
  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch" ? touch.current !== event.pointerId : !hovered.current) return;
    if (lastX.current !== null) target.current -= (event.clientX - lastX.current) * COUNT / PIXELS_PER_TURN;
    lastX.current = event.clientX;
  };
  const release = () => { touch.current = null; lastX.current = null; target.current = current.current; };

  return (
    <div ref={host} className={styles.viewer} tabIndex={0} role="group"
      aria-label="360 degree watch. Move the pointer left or right, swipe, or use arrow keys to rotate."
      onPointerEnter={event => { if (event.pointerType !== "touch") { hovered.current = true; begin(event.clientX); } }}
      onPointerLeave={event => { if (event.pointerType !== "touch") { hovered.current = false; lastX.current = null; target.current = current.current; } }}
      onPointerMove={move}
      onPointerDown={event => { if (event.pointerType === "touch") { touch.current = event.pointerId; begin(event.clientX); event.currentTarget.setPointerCapture(event.pointerId); } }}
      onPointerUp={event => { if (event.pointerType === "touch") release(); }}
      onPointerCancel={release}
      onLostPointerCapture={release}
      onFocus={event => { focused.current = event.currentTarget.matches(":focus-visible"); target.current = current.current; }}
      onBlur={() => { focused.current = false; target.current = current.current; }}
      onKeyDown={event => { if (event.key === "ArrowLeft" || event.key === "ArrowRight") { event.preventDefault(); focused.current = true; target.current += event.key === "ArrowLeft" ? 8 : -8; } }}>
      {!ready && <img className={styles.poster} src={url(0)} loading="lazy" decoding="async" alt="Blue dial wristwatch" draggable={false} />}
      <canvas ref={canvas} width={WIDTH} height={HEIGHT} className={styles.canvas} aria-hidden="true" />
    </div>
  );
}

