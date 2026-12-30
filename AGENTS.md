# Cilles GFD — Gaelic for Dads

## Session workflow

1. Read [STATUS.md](STATUS.md) and [CHANGELOG.md](CHANGELOG.md). Review [ARCHITECTURE.md](ARCHITECTURE.md), [DECISIONS.md](DECISIONS.md), [README.md](README.md) and [SETUP.md](SETUP.md) before changing related behaviour.
2. Check `git status -sb`, `git log -5 --oneline` and local diffs. Preserve uncommitted work. On a clean main branch use `git pull --ff-only origin main` to catch up. Investigate divergence before merging. Treat previous next steps as context, not authorisation.
3. Keep session details consistent throughout the page. Both Cilles sites post JSON to the same cilles-gfd-notify endpoint. The club site sends the enquiry reason as `experience`. Keep that field compatible with the recruitment form and check both callers before changing the handler.
4. Run relevant project checks from SETUP and check documentation links and `git diff --check`. Keep secrets, private data and personal correspondence out of handoffs.
5. After every meaningful change, refresh STATUS with the date, completed work, checks and limitations, unfinished changes, blockers and next steps. Add a dated CHANGELOG entry. Update ARCHITECTURE for structural changes, DECISIONS for lasting choices and reasons, README for usage and SETUP for environments.
6. Include the documentation with the related commit. When pushing, verify the remote revision and distinguish local checks from deployment results. If stopping early, leave a handoff that another session can use without chat history.

Recruitment website for the Gaelic for Dads group at St. Colmcilles GAA, Bettystown/Piltown, Co. Meath.

## Deployment

**One-time bucket setup (only needed once):**
```bash
gcloud storage buckets create gs://cilles-gfd \
  --project=adams-world --location=europe-west1 --uniform-bucket-level-access

gcloud storage buckets add-iam-policy-binding gs://cilles-gfd \
  --member=allUsers --role=roles/storage.objectViewer
```

**Publishing:** Follow [SETUP.md](SETUP.md). The existing deploy script can copy internal files.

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

[The form](index.html) is validated by [main.js](main.js), which posts JSON to [the notification function](functions/notify/index.js). It checks name and email and uses Nodemailer. Both Cilles sites post JSON to the same cilles-gfd-notify endpoint. The club site sends the enquiry reason as `experience`. Keep that field compatible with the recruitment form and check both callers before changing the handler.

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
