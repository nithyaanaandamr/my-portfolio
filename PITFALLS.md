# Pitfalls

## Content
- **Single source of truth:** edit `src/data/profile.js` (resume) and `src/data/story.js` (story). Don't copy text into components.
- **Title:** resume PDF said "Member Technical Staff", the old site said "SDE 2". Both are shown as "SDE 2 (Member Technical Staff)". Keep them in sync.
- **No invented numbers:** the old site claimed "thousands of concurrent users" and "led WCAG". Removed because no figures were provided. Add real metrics to `EXPERIENCE` when available.
- **Private repos:** `pet-slm` and `ally-checker` are private, so they are named without links. Status labels ("Scaffold", "Early") must match the repo; update them as the repos grow.
- **video-gen is a hobby:** story only, deliberately not on the resume. Shown as "Hobby", not a project. Private repo, no link. It does not use LoRA (its own PITFALLS.md says so).
- **"Next" slide is a draft** of future goals. The owner should reword it.

## Routing
- Hash routes (`#/resume`) because GitHub Pages has no server rewrites. Path routes would 404 on refresh. `base` in `vite.config.js` must stay `/my-portfolio/`.

## Resume / PDF
- "Download PDF" uses the browser's print dialog. Choose "Save as PDF" and turn off headers and footers. Keep the resume to one A4 page; check the print preview after any edit.
- ATS-friendly on purpose: single column, real text, no icons or images.

## Accessibility
- Story slide changes move focus to the slide heading so screen readers announce it. The year counter is `aria-hidden`.
- Animations switch off under `prefers-reduced-motion` (see `index.css`).

## AI-readable metadata
- `index.html` has Person JSON-LD and `public/llms.txt` summarises the site. Update both when title or links change.

## 3D story (src/pages/Story/scene)
- **World layout:** the timeline runs along the x axis (past = -x, future = +x), 20 units per year (`UNITS_PER_YEAR`). Each slide id has a camera pose in `scene/constants.js`. Add a pose when you add a slide, or the camera has nowhere to go.
- **Camera flight:** a curve from wherever the camera is now to the new pose (`Director.jsx`). That's why clicking mid-flight still looks smooth. The "future" pose has a `via` point that flies through the present gate.
- **Lazy load:** three.js (~0.7 MB) loads only on the story page, so the resume stays light.
- **Fallbacks:** no WebGL, or a scene crash, shows a plain gradient and the text panel still works. Reduced motion: no autoplay, instant camera cuts, no grain.
- **Autoplay:** on by default. Any key, click, scroll or touch turns it off (except the Play and Music buttons, marked `data-keep-playing`). Dwell time grows with the number of cards.
- **Music:** generated live with the Web Audio API (`src/audio/ambient.js`), no audio files, no licences. Off by default; browsers only allow sound after a click, which the toggle provides.
- **Lint:** `react-hooks/immutability` rejects mutating objects built in render. Build mutable animation state lazily inside `useFrame` (see `CollegeSet.jsx`).
- **Testing headless:** `#/?slide=<id>` deep-links a slide. Chrome headless needs `--use-angle=swiftshader --enable-unsafe-swiftshader` for WebGL.
- **Look:** no post-processing glow; halos are additive sprites. Cheaper, works on weak GPUs.
- **Logos, not models:** pet-slm and LLM Gateway are flat SVG logos (`src/assets/logos/`) shown as floating emblems (`sets/Emblem.jsx`) and on the story cards. Textures load without suspending (a suspending texture blanked the whole scene until it loaded). Emblems use `yaw` to face the camera: + when looking at the past, - when looking at the future. They are double-sided as a safety net.
