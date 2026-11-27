# Architecture

`TimeJourney` owns the pinned stage and the single master ScrollTrigger timeline. `WatchMedia` mounts one persistent video element and leaves playback independent from scene progress. `TimeNavigation` converts scene progress into scroll positions.

The scene model is the shared source of truth for copy, colors, image paths, and timeline stops.
