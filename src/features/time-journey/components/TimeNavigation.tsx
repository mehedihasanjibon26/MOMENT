"use client";

import type { Scene } from "../types";
import styles from "../styles/journey.module.css";

export function TimeNavigation({ scenes, active, onSelect }: { scenes: Scene[]; active: number; onSelect: (index: number) => void }) {
  return <nav className={styles.timeNav} aria-label="Time of day">
    <div className={styles.progressRail}><span style={{ height: `${(active / (scenes.length - 1)) * 100}%` }} /></div>
    <div className={styles.timeItems}>{scenes.map((scene, index) => <button key={scene.id} className={`${styles.timeItem} ${active === index ? styles.active : ""}`} onClick={() => onSelect(index)} aria-label={`Go to ${scene.label}`} aria-current={active === index ? "step" : undefined}><span className={styles.timeDot} /><span><b>{scene.time}</b><small>{scene.label}</small></span></button>)}</div>
  </nav>;
}
