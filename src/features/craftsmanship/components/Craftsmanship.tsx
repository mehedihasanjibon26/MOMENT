"use client";

import { useEffect, useRef, useState } from "react";
import { CircleDot, Layers, Watch, ScanLine, RotateCw } from "lucide-react";
import { Watch360Viewer } from "./Watch360Viewer";
import styles from "../styles/craftsmanship.module.css";

const features = [
  { number: "01", label: "DIAL", title: "Remarkable depth.", description: "A signature navy-blue sunburst finish.", Icon: CircleDot },
  { number: "02", label: "CASE", title: "Refined precision.", description: "Clean lines and a polished steel silhouette.", Icon: Layers },
  { number: "03", label: "STRAP", title: "Natural character.", description: "Rich brown leather with fine stitching.", Icon: Watch },
  { number: "04", label: "FORM", title: "Timeless elegance.", description: "Considered proportions from every angle.", Icon: ScanLine },
];

function Feature({ index, active }: { index: number; active: boolean }) {
  const { number, label, title, description, Icon } = features[index];
  return (
    <article className={`${styles.feature} ${active ? styles.active : ""}`}>
      <div className={styles.featureMeta}>
        <Icon size={19} strokeWidth={1.35} aria-hidden="true" />
        <span>{number} / {label}</span>
        <span className={styles.indicator} aria-hidden="true" />
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
}

export function Craftsmanship() {
  const root = useRef<HTMLElement>(null);
  const [entered, setEntered] = useState(false);
  const [view, setView] = useState(0);

  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setEntered(true);
        observer.disconnect();
      }
    }, { threshold: 0.15 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={root} id="story" className={`${styles.section} ${entered ? styles.entered : ""}`}>
      <div className={styles.topBar}>
        <span>02 / THE TIME GALLERY</span>
        <span className={styles.brand}>MOMENT</span>
      </div>
      <header className={styles.heading}>
        <p>PRECISION WITHOUT COMPROMISE</p>
        <h2>An object of <em>time.</em></h2>
      </header>
      <div id="details" className={styles.layout}>
        <div className={`${styles.featureColumn} ${styles.left}`}>
          <Feature index={0} active={view === 0} />
          <Feature index={1} active={view === 1} />
        </div>
        <figure className={styles.showcase}>
          <div className={styles.aura} aria-hidden="true" />
          <div className={styles.media}><Watch360Viewer onViewChange={setView} /></div>
        </figure>
        <div className={`${styles.featureColumn} ${styles.right}`}>
          <Feature index={2} active={view === 2} />
          <Feature index={3} active={view === 3} />
        </div>
      </div>
      <footer className={styles.footer}>
        <span className={styles.footerNote}>THE SIGNATURE TIMEPIECE / 001</span>
        <div className={styles.hint}>
          <RotateCw size={20} strokeWidth={1.35} aria-hidden="true" />
          <span className={styles.desktopHint}>MOVE TO EXPLORE</span>
          <span className={styles.touchHint}>SWIPE TO EXPLORE</span>
        </div>
        <span className={styles.footerNote}>360° / 02</span>
      </footer>
    </section>
  );
}
