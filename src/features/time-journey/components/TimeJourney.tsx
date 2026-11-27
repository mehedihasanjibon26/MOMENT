"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { CircleDot as DialIcon, Watch as StrapIcon, Layers as CaseIcon, ChevronDown as ScrollCueIcon } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { animationConfig } from "@/config/animation";
import { scenes } from "../config/scenes";
import { WatchMedia } from "./WatchMedia";
import { TimeNavigation } from "./TimeNavigation";
import styles from "../styles/journey.module.css";

gsap.registerPlugin(ScrollTrigger);

export function TimeJourney() {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    if (!root.current || !stage.current || !copy.current) return;
    const lenis = new Lenis(animationConfig.lenis);
    const raf = (time: number) => { lenis.raf(time * 1000); };
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    const ctx = gsap.context(() => {
      const bg = gsap.utils.toArray<HTMLElement>("[data-bg]", root.current!);
      const title = copy.current!.querySelector("[data-title]") as HTMLElement;
      const description = copy.current!.querySelector("[data-description]") as HTMLElement;
      const timeline = gsap.timeline({
        scrollTrigger: { id: "moment-hero-scenes", trigger: root.current, start: "top top", end: () => "+=" + (window.innerHeight * animationConfig.journeyScrollVh / 100),  invalidateOnRefresh: true,  scrub: animationConfig.scrub,  onUpdate: (self) => setActive(Math.min(scenes.length - 1, Math.round(self.progress * (scenes.length - 1)))) },
      });
      
      // FULL HERO OVERLAP
      const journeyDistance = () =>
        window.innerHeight * animationConfig.journeyScrollVh / 100;

      gsap.set(root.current, {
        paddingBottom: journeyDistance(),
      });

      ScrollTrigger.create({
        id: "moment-hero-cover",
        trigger: root.current,
        start: "top top",
        end: () =>
          "+=" + (
            journeyDistance() +
            (stage.current?.offsetHeight ?? window.innerHeight)
          ),
        pin: stage.current,
        pinSpacing: false,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onRefreshInit: () => {
          if (root.current) {
            root.current.style.paddingBottom =
              `${journeyDistance()}px`;
          }
        },
      });
bg.forEach((layer, index) => { gsap.set(layer, { opacity: index === 0 ? 1 : 0, scale: 1.04 }); });
      scenes.slice(1).forEach((scene, i) => {
        const index = i + 1;
        const start = scene.progress;
        timeline.to(bg[index], { opacity: 1, scale: 1, duration: .18 }, start).to(bg[index - 1], { opacity: 0, scale: 1.06, duration: .18 }, start);
        timeline.to(stage.current, { "--accent": scene.accentColor, "--ambient": scene.ambientColor, "--text": scene.textColor, "--overlay": scene.overlayOpacity, duration: .18 }, start);
      });
      timeline.to(title, { yPercent: -35, opacity: 0, duration: .08 }, 0.29).to(title, { yPercent: 35, duration: 0.001 }, 0.34).to(title, { yPercent: 0, opacity: 1, duration: .08 }, 0.39);
      timeline.to(description, { yPercent: -25, opacity: 0, duration: .08 }, 0.29).to(description, { yPercent: 25, duration: 0.001 }, 0.34).to(description, { yPercent: 0, opacity: 1, duration: .08 }, 0.39);
    }, root);
    return () => { gsap.ticker.remove(raf); lenis.off('scroll', ScrollTrigger.update); ctx.revert(); lenis.destroy(); };
  }, []);


  const goTo = (index: number) => {
    const trigger = ScrollTrigger.getAll().find(
      (item) => item.trigger === root.current
    );
    if (trigger) {
      window.scrollTo({
        top: trigger.start +
          (trigger.end - trigger.start) * scenes[index].progress,
        behavior: "smooth"
      });
    }
  };
  return <main ref={root} className={styles.journey} style={{ "--accent": scenes[0].accentColor, "--ambient": scenes[0].ambientColor, "--text": scenes[0].textColor, "--overlay": scenes[0].overlayOpacity } as React.CSSProperties}>
    <link rel="preload" as="image" href={scenes[0].background} />
    <section ref={stage} className={styles.stage}>
      <div className={styles.backgrounds}>{scenes.map((scene) => <div key={scene.id} data-bg className={styles.background} style={{ backgroundImage: `url(${scene.background})`, backgroundPosition: scene.backgroundPosition }} />)}</div>
      <div className={styles.atmosphere} /><div className={styles.grain} />
      <header className={styles.header}><a className={styles.logo} href="#top" aria-label="MOMENT home">MOMENT<span>Â®</span></a><div className={styles.headerRight}><a href="#story">The story</a><a href="#details">Details</a><button className={styles.menuButton} aria-label="Open menu"><i /><i /></button></div></header>
      <div className={styles.content} ref={copy}><div className={styles.contentMeta}><span className="eyebrow">{scenes[active].label}</span><span className={styles.line} /></div><h1 data-title>{scenes[active].headline}</h1><p data-description>{scenes[active].description}</p><a className={styles.cta} href="#details">Discover the watch <ArrowUpRight size={15} strokeWidth={1.4} /></a></div>
      <div className={styles.watchArea}><WatchMedia /></div>
      <TimeNavigation
        scenes={scenes}
        active={active}
        onSelect={goTo}
      />

      <div className={styles.featureStrip}>
        <div className={styles.featureItem}>
          <DialIcon size={23} strokeWidth={1.2} />
          <span>Blue<br />Dial</span>
        </div>
        <div className={styles.featureItem}>
          <StrapIcon size={23} strokeWidth={1.2} />
          <span>Leather<br />Strap</span>
        </div>
        <div className={styles.featureItem}>
          <CaseIcon size={23} strokeWidth={1.2} />
          <span>Polished<br />Case</span>
        </div>
      </div>

      <div className={styles.scrollCue} aria-hidden="true">
        <span>SCROLL</span>
        <ScrollCueIcon size={18} strokeWidth={1.3} />
      </div>

    </section>
  </main>;
}





