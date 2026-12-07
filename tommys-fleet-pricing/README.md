# Tommy's Fleet Pricing & Estimate Tool

A standalone, responsive fleet estimate calculator for Tommy's Fleet Washing, Detailing & Metal Polishing Solutions. It runs with plain HTML, CSS, and JavaScript and can be deployed from GitHub Pages without a build step.

## Run locally

From the repository root, start the existing static server with `npm run dev`, then open `/tommys-fleet-pricing/`. Or run `python -m http.server 8000` and visit `http://localhost:8000/tommys-fleet-pricing/`.

## Deploy on GitHub Pages

The calculator lives in the `tommys-fleet-pricing/` subfolder of the existing site. Publish the repository root with GitHub Pages; the calculator will be available at `/tommys-fleet-pricing/`. Relative asset paths are used so it also works when the repository is hosted under a project URL.

## Pricing setup

All package rates, vehicle style adjustments, condition multipliers, add-on service amounts, volume discounts, and frequency discounts are in `js/pricing-data.js`. These are starter estimates: confirm business rates before sharing estimates with customers.

Travel/onsite fees and tax percentage can be edited directly in the calculator. Travel fees are entered as a one-time fleet fee. Tax is applied to the discounted service amount plus entered fees; verify applicable tax treatment with a qualified advisor.

## VIN handling

Each vehicle row includes a separate VIN field and asset/unit number. VIN input is normalized to uppercase and checked for 17 characters using the standard excluded letters I, O, and Q. This only checks the format; it does not decode the VIN or verify vehicle identity.

## Estimate and privacy

The calculator can print or save an estimate as PDF from the browser. Data entered in the form stays in the current page and is not submitted to a server or saved by this tool. Avoid entering sensitive customer information on shared devices.

## Package manifest

`MANIFEST.md` lists the files in this calculator package. The manifest documents the ZIP contents; it is not itself a generated ZIP archive.

## Accessibility

The form uses labels, keyboard-visible focus, live estimate announcements, responsive layouts, and print formatting. Test with keyboard navigation, screen readers, zoom, and mobile devices before production.
