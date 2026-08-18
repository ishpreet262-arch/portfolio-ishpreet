# Portfolio hero

Full-screen editorial hero with a cursor/touch-driven liquid-glass reveal.

## Setup

```
npm install
npm run dev
```

## Notes

- Replace `A. SINGH`, the headline, and subcopy in `components/glass-hero.tsx`
  with your own name and copy.
- Images live in `public/images/` — the mobile pair here was center-cropped
  from the desktop pair since only one 16:9 shoot was supplied. Swap in a
  true 9:16 pair (pixel-aligned base/reveal, same as the desktop pair) if
  you have one, keeping the exact filenames:
  - Base_image_desktop.png / Reveal_image_desktop.png (16:9)
  - Base_image_mobile.png / Reveal_image_mobile.png (9:16)
- The reveal circle follows the pointer on desktop and the finger on touch,
  with a soft feathered edge and a slow idle "breathe" until first
  interaction. Motion is disabled under `prefers-reduced-motion: reduce`.
