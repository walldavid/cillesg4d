# Cilles G4D · Gaelic for Dads · 30 December 2026

**Baseline** — Pulled main through `986aa46` before the documentation update. The Dads & Lads recruitment page lists Monday sessions from 9pm to 10pm at the Astro in Piltown. The sign-up form has a notification backend.

**Handoff** — Added the shared [session workflow](AGENTS.md) and recorded recent history. No application edits in this update.

**Local verification** — Both JavaScript files passed syntax checks. No email was sent. Browser layout and the deployed function were not tested.

**Open work** — No outstanding feature request from this session. The current deploy.sh exclusions omit some internal files. Stage only index.html, styles.css, main.js and public images for the cilles-gfd bucket. Keep functions, Markdown and local files out of the bucket. Deploy the notification handler separately if it changes.

**Resume** — Check `git status -sb` and `git log --oneline 986aa46..HEAD` for newer work. See [change history](CHANGELOG.md) for context. Live service and deployment state have not been verified.
