# Cilles G4D · Gaelic for Dads architecture

The Dads & Lads recruitment page lists Monday sessions from 9pm to 10pm at the Astro in Piltown. The sign-up form has a notification backend.

## How the parts interact

[The form](index.html) is validated by [main.js](main.js), which posts JSON to [the notification function](functions/notify/index.js). It checks name and email and uses Nodemailer. Both Cilles sites post JSON to the same cilles-gfd-notify endpoint. The club site sends the enquiry reason as `experience`. Keep that field compatible with the recruitment form and check both callers before changing the handler.

## Change boundaries

Keep session details consistent throughout the page. Both Cilles sites post JSON to the same cilles-gfd-notify endpoint. The club site sends the enquiry reason as `experience`. Keep that field compatible with the recruitment form and check both callers before changing the handler.

See [design decisions](DECISIONS.md) and the [operating guide](README.md).
