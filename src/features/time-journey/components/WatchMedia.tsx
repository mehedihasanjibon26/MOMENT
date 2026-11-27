"use client";

import { assetConfig } from "@/config/assets";
import styles from "../styles/journey.module.css";

export function WatchMedia() {
  return <div className={styles.watchWrap} aria-label="MOMENT watch product">
    {assetConfig.videoHasAlpha ? <video className={styles.watchVideo} autoPlay muted loop playsInline poster={assetConfig.watchPoster} aria-label="Animated MOMENT watch">
      <source src={assetConfig.watchVideo} type="video/mp4" />
    </video> : <img className={styles.watchPoster} src={assetConfig.watchPoster} alt="MOMENT automatic watch" />}
    <div className={styles.watchShadow} aria-hidden="true" />
  </div>;
}
