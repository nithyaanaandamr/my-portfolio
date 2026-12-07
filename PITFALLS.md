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
