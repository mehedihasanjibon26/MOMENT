# MOMENT

MOMENT is a scroll-driven cinematic watch experience built with Next.js, TypeScript, GSAP, ScrollTrigger, and Lenis.

## Run locally

```bash
npm install
npm run dev
```

On Windows PowerShell, if `npm` is blocked because `npm.ps1` is disabled by the execution policy, start the app with `npm.cmd run dev` or double-click `dev.cmd` from the project root. This uses the same Next.js development script without changing the machine execution policy.

Place production media in `public/assets/watch` and `public/assets/environments`. The app will use those assets automatically when they are available. Current workspace inspection found no supplied media, so the initial experience includes a CSS watch fallback and atmosphere layers.

## Visual tuning

- Scene copy, colors, image paths, and timeline stops: `src/features/time-journey/config/scenes.ts`
- Scroll distance and Lenis settings: `src/config/animation.ts`
- Watch placement and responsive values: `src/features/time-journey/styles/journey.module.css`
