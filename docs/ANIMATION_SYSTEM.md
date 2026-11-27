# Animation system

`src/config/animation.ts` controls the pinned journey distance, scrub amount, and Lenis settings. Scene transitions are composed in one GSAP timeline inside `TimeJourney.tsx`. The video is outside that timeline, so its native loop stays continuous while the environment changes.
