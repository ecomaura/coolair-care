# CoolAir Care website

Multi-page static website for an AC sales, service and AMC business. Plain HTML, CSS and JS — no build step.

**Pages:** Home, AC Sales, AC Service, AMC Plans, Brands, About, Contact, 404

## Things to update
- **WhatsApp / phone number:** `js/main.js` (`WA_NUMBER`) and the `tel:` links in the HTML (currently +91 98201 45678).
- **Placeholder images:** replace the SVGs in `assets/img/` (keep the file names, or update the `<img>` tags).
- **Placeholder content:** prices, stats, testimonials, team, address and email are samples.
- **Asset versioning:** CSS, JS and logo links use `?v=1.0.0`. Bump the version (e.g. `1.0.1`) in every page when you change those files, so browsers fetch the new copy.

## Run locally
Open `index.html`, or run `python3 -m http.server` in this folder.
