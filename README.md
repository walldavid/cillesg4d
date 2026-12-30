# Cilles G4D · Gaelic for Dads

## Project documentation

For a new Codex or ChatGPT session, provide access to the current checkout and start with [AGENTS.md](AGENTS.md) and [the handoff](STATUS.md). See [setup](SETUP.md), [architecture](ARCHITECTURE.md), [decisions](DECISIONS.md) and [change history](CHANGELOG.md).

The Dads & Lads recruitment page lists Monday sessions from 9pm to 10pm at the Astro in Piltown. The sign-up form has a notification backend.

[The form](index.html) is validated by [main.js](main.js), which posts JSON to [the notification function](functions/notify/index.js). It checks name and email and uses Nodemailer. Both Cilles sites post JSON to the same cilles-gfd-notify endpoint. The club site sends the enquiry reason as `experience`. Keep that field compatible with the recruitment form and check both callers before changing the handler.
