# Pitfalls

## Content
- **Single source of truth:** edit `src/data/profile.js` (resume), `src/data/story.js` and `src/data/personal.js` (story). Don't copy text into components.
- **Title:** resume PDF said "Member Technical Staff", the old site said "SDE 2". Both are shown as "SDE 2 (Member Technical Staff)". Keep them in sync.
- **No invented numbers:** the old site claimed "thousands of concurrent users" and "led WCAG". Removed because no figures were provided. Add real metrics to `EXPERIENCE` when available.
- **Private repos:** `pet-slm` and `ally-checker` are private, so they are named without links. Status labels ("Scaffold", "Early") must match the repo; update them as the repos grow.
- **video-gen is a hobby:** story only, deliberately not on the resume. Shown as "Hobby", not a project. Private repo, no link. It does not use LoRA (its own PITFALLS.md says so).
- **"Next" slide is a draft** of future goals. The owner should reword it.
- **Personal facts:** `src/data/personal.js` holds only what the owner gave (travel route, interests, values). Don't add anecdotes, dates or places. Doodles of Palani (hills) and Dubai (skyline) are deliberately neutral.
- **Outlook line:** `PERSONAL.outlook` ("I'm a liberal.") is the owner's choice and is shown plainly on the Values slide. It is one field; deleting it hides the line.

## Routing
- Hash routes (`#/resume`) because GitHub Pages has no server rewrites. Path routes would 404 on refresh. `base` in `vite.config.js` must stay `/my-portfolio/`.

## Resume / PDF
- "Download PDF" uses the browser's print dialog. Choose "Save as PDF" and turn off headers and footers. Keep the resume to one A4 page; check the print preview after any edit.
- ATS-friendly on purpose: single column, real text, no icons or images.

## Accessibility
- Story slide changes move focus to the slide heading so screen readers announce it. The year stamp and the whole paper world are `aria-hidden`; every fact is also in the text panel.
- Animations switch off under `prefers-reduced-motion` (see `index.css`).

## AI-readable metadata
- `index.html` has Person JSON-LD and `public/llms.txt` summarises the site. Update both when title or links change.

## Sketchbook story (src/pages/Story/sketch)
- **Why not 3D any more:** the owner wanted a pale paper look with grids and doodles, not space. Plain HTML, CSS and SVG give that with no WebGL, so three.js and @react-three/fiber were removed. No WebGL means no "no-WebGL" fallback is needed; the text panel never depended on the drawings anyway.
- **Sketchbook world:** one big sheet in px. Each slide has a stop in `sketch/layout.js` (centre of its drawing). Row 1 (y ~ 0) is "About me"; row 2 (`WORK_ROW_Y`) is work, with x growing with the year (`yearToX` drives the ruler ticks). Add a stop and a drawing in `sketch/sets/index.js` when you add a slide, or the camera has nowhere to go.
- **Camera:** the camera never moves; layers do. `Layer.jsx` translates a sheet by `camera x depth`; grids move by `background-position` so the pattern never runs out. Every layer uses the same `--pan` duration and `--ease`, or the parallax tears. Depths: blueprint 0.25, graph 0.5, dots 0.75, drawings 1, loose bits 1.4.
- **Focus point (`--fx`, `--fy`):** where the current drawing lands on screen. On wide screens it's kept right of the text panel (`max(66vw, 33.5rem + half the drawing)`); below 1000px the layout stacks (drawing on top, text below). `sketch.css` and `story.css` share these breakpoints: change both together.
- **Dolly:** the slight pull-back mid-move is a Web Animations call on `.lens` using the separate `scale` property, so it never fights the CSS `rotate`/`transform` transitions. Skipped under reduced motion.
- **Self-drawing strokes:** every `<Ink>` path has `pathLength="1"`, so `stroke-dasharray: 1 1` + `stroke-dashoffset` 1 -> 0 draws any path without measuring it. The resting style is fully drawn; the animation only runs on `.set.is-active`. So with animations off (reduced motion) everything is simply visible.
- **Stroke width:** SVGs are scaled by their viewBox, which would make strokes thick or thin. `Doodle` sets `--k = viewBox width / CSS width` and strokes use `calc(2.6px * var(--k))`. Frame doodles use a fixed `--k: 0.8`.
- **Pencil trail:** one path per leg between stops (`Trail.jsx`); legs before the current slide are inked. Long jumps swoop below the row; drops go down first and climbs go across first, so the line doesn't cross a drawing.
- **Doodle labels:** small words inside drawings (e.g. "View", "car") live in the set files because they are part of the picture. Facts (places, interests, values, project names) come from `src/data`.
- **Headless screenshots lie about motion:** with `--virtual-time-budget`, Chrome sometimes shows strokes mid-animation or blank. Use `--force-prefers-reduced-motion` for layout checks; check motion in a real browser (or a real-time CDP screenshot).
- **Autoplay:** on by default. Any key, click, scroll or touch turns it off (except the Play and Music buttons, marked `data-keep-playing`). Dwell time grows with the number of cards.
- **Music:** generated live with the Web Audio API (`src/audio/ambient.js`): a soft triangle pad and music-box notes, tuned lighter for the paper look. Off by default; browsers only allow sound after a click, which the toggle provides.
- **Lint:** `react-hooks/immutability` rejects mutating objects built in render, and setState inside effects is flagged. Derive values in render; keep side effects (like the dolly) free of state.
- **Logos:** the four project logos are dark tiles; on paper they're shown inside polaroid frames, which keeps them readable without redrawing them.
- **Font:** Caveat (handwriting, OFL) via `@fontsource/caveat`, latin subset only, used for decoration, kickers and short labels. Body text stays in the system font for readability.
- **Colours:** coral `#e8706a` is too light for text on paper (about 2.8:1). Text uses `--coral-ink` `#b4443d` (5:1+). The story palette is scoped to `.story`, so the resume's look is untouched. `index.css` paints the root in paper colour only to avoid a dark flash on first load.

## Story position across the resume
- The story rewrites the URL to `#/?slide=<id>` on every slide (`history.replaceState`, so no extra history entries and no `hashchange`). Browser Back from the resume therefore lands on the same slide.
- The resume's "Back to the story" link reads the last slide id from `sessionStorage` (`story:lastSlide`); with nothing stored it falls back to `#/` (first slide).
- Returning restarts autoplay from that slide, same as any deep link.
