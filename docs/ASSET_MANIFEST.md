# Asset manifest

The workspace was inspected before implementation. It contained only the pasted specification and no watch video, transparent watch image, or environment images.

Expected production locations are listed in `src/config/assets.ts`.

| Purpose | Path | Status |
| --- | --- | --- |
| Animated watch | `public/assets/watch/watch-loop.webm` | Missing in source workspace |
| Watch poster | `public/assets/watch/watch-poster.webp` | Missing in source workspace |
| Morning | `public/assets/environments/morning.webp` | Missing in source workspace |
| Noon | `public/assets/environments/noon.webp` | Missing in source workspace |
| Evening | `public/assets/environments/evening.webp` | Missing in source workspace |
| Midnight | `public/assets/environments/midnight.webp` | Missing in source workspace |

No video transparency or codec could be verified because no source video was available. The UI uses an inline CSS watch fallback until those files are added.
