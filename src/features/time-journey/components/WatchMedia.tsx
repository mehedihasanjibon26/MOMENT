"use client";

import { useState } from "react";
import { assetConfig } from "@/config/assets";
import styles from "../styles/journey.module.css";

export function WatchMedia() {
  const [failed, setFailed] = useState(false);
  return <div className={styles.watchWrap} aria-label="MOMENT watch product">
    {assetConfig.videoHasAlpha && !failed ? <video className={styles.watchVideo} autoPlay muted loop playsInline preload="metadata" onError={() => setFailed(true)} poster={assetConfig.watchPoster} aria-label="Animated MOMENT watch">
      <source src={assetConfig.watchVideo} type="video/webm" onError={() => setFailed(true)} />
    </video> : <img className={styles.watchPoster} src={assetConfig.watchPoster} alt="MOMENT automatic watch" />}
    <div className={styles.watchShadow} aria-hidden="true" />
  </div>;
}
