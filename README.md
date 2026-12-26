# KEPT — A Film in Chapters

A cinematic film-studio / story template built around **original film
footage made for the page** — not stock, not code-drawn placeholders.
The motion carries the whole page: the visitor literally cranks the
film forward by scrolling.

Built for AnimatedWebs reapplication (Loop & Lumen) after the
Dec 26, 2026 decline of the code-only templates. Not yet submitted.

## What's inside

- `index.html` / `style.css` / `script.js` — plain HTML/CSS/JS,
  **zero dependencies, no build step, full source**.
- `media/` — 8 original muted film loops (1280×720, ~8 s each,
  H.264, faststart) with matching poster stills, exported from the
  studio's own films *The Light He Kept* and *Ross & Lyla*:
  hero lighthouse/door, radio room, locked door, harbor keeper,
  map room, firelight, kitchen table, first morning.
  Total media ≈ 7 MB.
- `screenshots/` — desktop (1440×900) and mobile (390×844) captures:
  hero, scrub scene, chapters, second story, screening.
- `kept-film-template.zip` — the complete source, ready to upload.

## The experience

1. **Hero** — full-frame original footage, letterbox bars that open,
   staggered serif title, film grain, slow drift.
2. **Scroll-scrubbed scene** — a 320vh sticky scene where scrolling
   drives the radio-room footage frame by frame (eased, hand-cranked
   feel), with a live timecode, progress rail, and three story beats
   that crossfade as the reel advances.
3. **Chapters** — four living chapter cards; each film clip plays
   only while on screen (IntersectionObserver), pauses off screen.
4. **Parallax interlude** — poster still drifting behind a pull-quote.
5. **Second story** — light editorial section for *Ross & Lyla* with
   animated counters and offset film stills that play in view.
6. **Marquee + screening form** — validated demo form with success
   state; wire `script.js` to any endpoint.

## Craft details

- `prefers-reduced-motion` respected throughout.
- Videos are muted/looped/`playsinline`; chapter clips lazy-load
  (`preload="none"` until first in view).
- Responsive with no horizontal overflow at 390 px; type scales
  with `clamp()`; touch targets stay large.
- One rAF-throttled scroll loop for progress, scrub, and parallax.

## Run it

```sh
python3 -m http.server 8000   # then open http://localhost:8000
```

Any static host works. To swap in your own film: replace the clips
and posters in `media/` (same filenames), edit the copy in
`index.html`, done.

## Licence

Single-buyer licence — see `LICENSE`. The included film footage is
original to Loop & Lumen and is licensed for use within this
template as delivered.
