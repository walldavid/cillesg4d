# Cilles GFD — Gaelic for Dads

Recruitment website for the Gaelic for Dads group at St. Colmcilles GAA, Bettystown/Piltown, Co. Meath.

## Deployment

**One-time bucket setup (only needed once):**
```bash
gcloud storage buckets create gs://cilles-gfd \
  --project=adams-world --location=europe-west1 --uniform-bucket-level-access

gcloud storage buckets add-iam-policy-binding gs://cilles-gfd \
  --member=allUsers --role=roles/storage.objectViewer
```

**Deploy:**
```bash
bash deploy.sh
```
Live URL: https://storage.googleapis.com/cilles-gfd/index.html

## Tech Stack
- Static HTML/CSS/JS — no build step, no frameworks, no npm
- Google Fonts: Inter (headings) + Source Sans 3 (body)
- GCS bucket in GCP project `adams-world`, region `europe-west1`

## Club Colours
- Navy:     #132244
- Sky Blue: #4ab8e8

## Sessions
- Monday evenings, 9:00pm–10:00pm
- The Astro, Piltown, Bettystown, Co. Meath

## Form
- Currently shows a placeholder note — no backend submission
- To enable submissions, either:
  - Add Formspree: set `<form action="https://formspree.io/f/YOURCODE" method="POST">`
  - Remove the `.preventDefault()` call in main.js form handler
  - Free tier at formspree.io handles up to 50 submissions/month

## Adding Photos
1. Add photo files to the `/images/` folder
2. Replace `<div class="img-placeholder ...">` blocks in index.html with `<img src="images/yourfile.jpg" alt="...">`
3. Official GAA Dads & Lads assets: https://learning.gaa.ie/dadsandladsresources

## File Structure
- `index.html`  — single-page site, all sections
- `styles.css`  — all styles; custom properties at top of :root
- `main.js`     — nav scroll, mobile nav, smooth scroll, fade-in, form validation
- `deploy.sh`   — GCS deployment
- `images/`     — drop photos here, then update index.html src attributes

## Architecture Notes
- All brand colours as CSS custom properties in `:root` (styles.css)
- BEM-style class names: `.block__element--modifier`
- Responsive breakpoints: 900px (tablet), 640px (mobile), 480px (small)
- Fade-in animations use IntersectionObserver on `.fade-in` elements
