"use client";

import { useEffect, useRef, useState } from "react";
import styles from "../styles/beyondTheDial.module.css";

const stories = [
  { id: "01", name: "The play of light", text: "A different expression with every reflection.", asset: "/assets/details/dial-macro.png", crop: "dialCrop", alt: "Close-up of the blue watch dial and silver hands" },
  { id: "02", name: "A sense of touch", text: "The warmth and character of stitched leather.", asset: "/assets/details/leather-macro.png", crop: "strapCrop", alt: "Close-up of the brown leather strap and stitching" },
  { id: "03", name: "Defined by form", text: "A silhouette shaped by light and polished steel.", asset: "/assets/details/case-macro.png", crop: "caseCrop", alt: "Close-up of the polished watch case" },
] as const;

export function BeyondTheDial() {
  const section = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const node = section.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        setRevealed(true);
        observer.disconnect();
      }
    }, { threshold: 0.12 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  
  // Directional image reveal
  useEffect(() => {
    const node = section.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const tiles = node.querySelectorAll<HTMLElement>(
      `.${styles.tile}`
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.entered = "true";
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -5% 0px",
      }
    );

    node.dataset.directionalReveal = "true";

    tiles.forEach((tile) => observer.observe(tile));

    return () => {
      observer.disconnect();
      delete node.dataset.directionalReveal;
      tiles.forEach((tile) => delete tile.dataset.entered);
    };
  }, []);
return (
    <section id="beyond-the-dial" ref={section} className={`${styles.section} ${revealed ? styles.revealed : ""}`} aria-labelledby="beyond-title">
      <div className={styles.top}><span>03 / BEYOND THE DIAL</span><span>MOMENT</span></div>
      <div className={styles.heading}>
        <div><p className={styles.eyebrow}>BEAUTY IN THE UNSEEN</p><h2 id="beyond-title">Greatness lives<br /><em>in the details.</em></h2></div>
        <p className={styles.intro}>Look a little closer. The character of a timepiece is found in the details we rarely stop to notice.</p>
      </div>
      <div className={styles.editorial}>
        {stories.map((story) => (
          <figure key={story.id} className={`${styles.tile} ${story.id === "01" ? styles.lead : ""}`}>
            <div className={styles.visual}>
              <div className={`${styles.photo} ${styles[story.crop]}`} role="img" aria-label={story.alt} style={{ backgroundImage: `url("${story.asset}")` }} />
              <span className={styles.imageIndex} aria-hidden="true">{story.id}</span>
            </div>
            <figcaption className={styles.caption}>
              <div><span className={styles.number}>{story.id} /</span><h3>{story.name}</h3></div>
              <p>{story.text}</p>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className={styles.footer}><span>NOTHING WITHOUT PURPOSE.</span><span>03</span></div>
    </section>
  );
}

