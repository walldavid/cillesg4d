# Cilles G4D · Gaelic for Dads setup

From a clean checkout of main, run `git pull --ff-only origin main` and read [the current handoff](STATUS.md). Keep machine-specific settings outside Git.

## Local development and checks

Run `python3 -m http.server 8000 --bind 127.0.0.1` from the root and open http://127.0.0.1:8000/index.html. This serves files only. Run `node --check main.js` and `node --check functions/notify/index.js`. Use mocked responses to check errors and successful submission. The function needs EMAIL_USER and EMAIL_PASS on its host.

## Before release

The current deploy.sh exclusions omit some internal files. Stage only index.html, styles.css, main.js and public images for the cilles-gfd bucket. Keep functions, Markdown and local files out of the bucket. Deploy the notification handler separately if it changes.

Review [project instructions](AGENTS.md) and [operating notes](README.md) before publishing.
