"use client";

import type { CSSProperties } from "react";
import { ArrowUp } from "lucide-react";
import styles from "../styles/footer.module.css";

const drops = Array.from({ length: 112 }, (_, i) => {
  const random = (salt: number) => {
    let n = Math.imul(i + 1, 0x9e3779b1);
    n ^= Math.imul(salt + 1, 0x85ebca6b);
    n = Math.imul(n ^ (n >>> 16), 0x7feb352d);
    n = Math.imul(n ^ (n >>> 15), 0x846ca68b);
    return (n ^ (n >>> 16)) >>> 0;
  };

  const duration = 320 + (random(2) % 581);
  const delay = random(5) % duration;

  return {
    left: `${(random(1) % 10000) / 100}%`,
    "--drop-size": `${(100 + random(3) % 171) / 100}px`,
    "--drop-opacity": `${(20 + random(4) % 53) / 100}`,
    "--drop-duration": `${duration / 100}s`,
    "--drop-delay": `${-delay / 100}s`,
  } as CSSProperties;
});


export function MomentFooter() {
  const backToTop = () => {
    window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.rain} aria-hidden="true">
        {drops.map((style, i) => <span key={i} className={styles.drop} style={style} />)}
      </div>
      <div className={styles.inner}>
        <div className={styles.main}>
          <div className={styles.brand}>
            <span className={styles.wordmark}>MOMENT<span className={styles.registered}>Â®</span></span>
            <span className={styles.tagline}>TIME. CRAFT. CHARACTER.</span>
          </div>
          <nav className={styles.nav} aria-label="Footer navigation">
            <button type="button" onClick={backToTop}>The Journey</button>
            <a href="#story">The Gallery</a>
            <a href="#details">The Details</a>
          </nav>
          <button type="button" className={styles.top} onClick={backToTop}>
            <span>BACK TO TOP</span><span className={styles.arrow}><ArrowUp size={15} strokeWidth={1.5} /></span>
          </button>
        </div>
        <div className={styles.bottom}>
          <span>Â© {new Date().getFullYear()} MOMENT</span>
          <span className={styles.signature}>MADE FOR THE MOMENTS THAT MATTER.</span>
          <span>M / 001</span>
        </div>
      </div>
    </footer>
  );
}

