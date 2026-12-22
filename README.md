# The Geology Grove — independent v0.1
Created for Ashley May. A companion to eclectic.fyi, with its own hosting and repository.

## GitHub
Create a NEW repository named `geology-grove` at https://github.com/new (public if you wish to share the source; private is also compatible with authorized Cloudflare integration). Extract the ZIP. Upload its contents to the new repository root, preserving the `public/`, `tests/` and `research/` folders. Do not upload the ZIP itself or add these files to eclectic-fyi-main. Commit to main. The source is original except for references to external educational sites; linked material remains under its original license.

## Deploy ONE of the following options
### Cloudflare Workers (recommended to match your Unbound Library setup)
Workers & Pages → Create application → connect/import the NEW GitHub repository → select geology-grove. Worker name: geology-grove. Branch: main. Root directory: repository root. Build command: blank. Deploy command: npx wrangler deploy. The included wrangler.jsonc deploys only public/ and has no custom-domain routes, no bindings and no existing site name. Verify your new workers.dev address. Do NOT select or attach eclectic-fyi-main or its custom domain.

### Cloudflare Pages (alternative)
Create a new Pages project connected only to geology-grove. Framework preset: None; production branch main; build command blank or exit 0; build output directory public; root directory repository root. The included Wrangler config is meant for Workers; if Pages flags it, use a separate branch removing wrangler.jsonc for Pages. Do not create both projects unless intentional.

After confirming the independent site works, optionally attach a NEW subdomain geology.eclectic.fyi via its Custom Domains settings. Do not change the apex eclectic.fyi domain, www, existing Workers, or current routing. The source does not configure any domain automatically.

## Test locally
From repository root: `python -m http.server 8765 --directory public`; open http://localhost:8765/. Run `node --test tests/geology.test.cjs`. No npm packages required for local preview or tests.

## What is included
All 21 RC18 departments, 101 resource records (75 reviewed evidence, 26 research leads including disabled MyFossil link), 55 county research-start profiles, 6 paths, 12 printable sheets, calculators, local specimen notebook, grid sketch workshop, quiz, and scoped offline caching. External links need internet. Independent v0.1 does not yet offer GPS, live GIS maps, public atlas publishing, definitive rock identification, virtual excavation, or professional licensing credentials. The directory is educational, not a verified collecting-access list.

## Private records and migration
The independent origin and storage key differ from the Eclectic module. Export notebook JSON from the existing geology page, then import it through the new site's notebook. Records are local to the device and browser origin; no credentials, GPS permissions or cloud storage. Export backups before clearing data; photos may retain original metadata. Lesson completion and map sketches are not automatically transferred. Enable offline lessons once on the NEW site using HTTPS or localhost. This is an independent copy; no existing Eclectic files are modified.

## Verification
Prior module data and learning material retained unchanged; local links adjusted, cache isolated, Worker configuration added. Run the included tests. Browser/Cloudflare deployment not verified in this environment. Test initial page, resources search, calculator, notebook import/export, field-kit print and offline use in the new preview before adding any custom domain.
