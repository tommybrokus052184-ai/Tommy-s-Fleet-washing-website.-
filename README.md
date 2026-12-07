# Tommy's Fleet Washing, Detailing & Metal Polishing Solutions

A responsive, framework-free static website for Tommy's Fleet Washing, Detailing & Metal Polishing Solutions. The public marketing website is built with plain HTML, CSS, and JavaScript and can be hosted on GitHub Pages without a framework or build process.

## Project Structure

```text
Tommy-s-Fleet-washing-website.-/
├── .gitignore
├── LICENSE
├── README.md
├── index.html                 # Root public marketing website
├── package.json               # Playwright browser QA test command
├── assets/
│   └── logo-placeholder.svg
├── css/
│   ├── print.css
│   └── styles.css
├── js/
│   ├── main.js
│   └── pricing-calculator.js
├── app/                        # Existing service schedule demo and pricing catalog
├── config/                     # Schedule data mapping used by browser QA
├── qa/                         # Playwright browser verification tests
└── .github/workflows/          # Browser QA and GitHub Pages workflows
```

## Quick Start

### Option 1: Open the website directly

1. Download or clone the repository.
2. Open `index.html` in a web browser.

### Option 2: Run a local development server with Node.js

Install Node.js, then run this command from the repository root:

```bash
npx --yes serve .
```

Open the local address displayed in the terminal.

### Option 3: Use Python's local server

Run this command from the repository root:

```bash
python -m http.server 8000
```

Then visit [http://localhost:8000](http://localhost:8000).

## GitHub Setup

This project is already hosted in this repository. To clone it:

```bash
git clone https://github.com/tommybrokus052184-ai/Tommy-s-Fleet-washing-website.-.git
cd Tommy-s-Fleet-washing-website.-
```

To push a local copy to another repository, create that repository on GitHub and replace `YOUR_REPOSITORY_URL` with its URL:

```bash
git remote add origin YOUR_REPOSITORY_URL
git push -u origin main
```

## GitHub Pages Deployment

The root `index.html` and its assets make up the standalone marketing site. To publish it from the root directory:

1. Open the repository on GitHub and select **Settings**.
2. Select **Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose the `main` branch and `/ (root)` folder.
5. Select **Save**.

The static website does not need a build step. This repository also has a Pages workflow; if Pages is configured to publish through that workflow, keep its source and deployment settings consistent with the root website. The existing app in `app/` is separate from the root landing page.

Published site: [Tommy's Fleet Washing](https://tommybrokus052184-ai.github.io/Tommy-s-Fleet-washing-website.-/)

## Pricing Configuration

Pricing is controlled in `js/pricing-calculator.js`. Edit the `PRICING` object to change:

- Tractor wash prices
- Trailer wash prices
- Detailing prices
- Metal-polishing prices
- Vehicle-condition multipliers
- Recurring-service discounts
- Fleet-volume discounts

Example configuration:

```js
const PRICING = {
  services: {
    tractor: { label: "Tractor wash", base: { standard: 75, large: 95, heavy: 125 } },
    trailer: { label: "Trailer wash", base: { standard: 65, large: 85, heavy: 110 } },
    detailing: { label: "Vehicle detailing", base: { standard: 180, large: 240, heavy: 320 } },
    polishing: { label: "Metal polishing", base: { standard: 250, large: 375, heavy: 525 } }
  },
  conditionMultipliers: { light: 1, average: 1.2, heavy: 1.5 },
  recurringDiscount: 0.1,
  fleetVolumeDiscounts: [
    { minimum: 10, rate: 0.15 },
    { minimum: 5, rate: 0.1 }
  ]
};
```

These rates are example placeholders, not approved business rates. All displayed calculator amounts are estimates. Confirm final prices after inspecting the vehicles and reviewing service requirements.

## Estimate Form

The starter estimate form opens the customer's email application through a `mailto:` workflow. It does not collect or store customer information on a server.

Before production use, update `BUSINESS_EMAIL` in `js/main.js`. The form can later be connected to:

- A secure server-side form processor
- A customer relationship management system
- Microsoft Forms
- Power Automate
- A scheduling or estimating platform

Do not publish private credentials, API keys, payment information, or customer records in this repository.

## Replacing the Logo

Replace `assets/logo-placeholder.svg` with the final business logo. If the replacement file has a different name, update the logo path in `index.html` (including the favicon path if needed).

Recommended formats:

- SVG for crisp scaling
- Transparent PNG
- WebP

## Testing

The repository includes Playwright browser checks for the existing schedule demo and the public root website. Run them with:

```bash
npm ci
npx playwright install --with-deps chromium
npm test
```

The Browser QA GitHub Actions workflow runs tests on pushes and pull requests.

## Customization Checklist

Before publishing:

- [ ] Replace the placeholder logo
- [ ] Confirm all package prices and calculator assumptions
- [ ] Verify service descriptions
- [ ] Confirm service-area wording
- [ ] Add the business email address
- [ ] Add business operating hours
- [ ] Add insurance and licensing information when applicable
- [ ] Add real before-and-after photos
- [ ] Add a privacy policy
- [ ] Add customer terms
- [ ] Connect the estimate form to a secure service if needed
- [ ] Test the website on a phone
- [ ] Test printing and PDF output
- [ ] Test all buttons and links

## Accessibility

This starter includes semantic HTML, visible keyboard-focus indicators, labeled form controls, a skip-navigation link, responsive type and spacing, status announcements for calculator changes, and reduced-motion support. Continue testing with keyboard navigation, screen readers, browser zoom, and mobile devices before production deployment.

## Security

Never commit any of the following to a public repository:

- Passwords
- Payment account numbers
- Customer information
- Private invoices
- ACH or banking instructions
- API keys
- Access tokens
- Private service agreements

Use repository secrets and a secure backend when integrations are added.

## Pricing Disclaimer

Website and calculator prices are preliminary estimates only. Final pricing may change based on vehicle size, condition, contamination, oxidation, accessibility, location, water availability, travel requirements, environmental requirements, and requested service frequency.

## License

This starter uses the MIT License. Review `LICENSE` and replace the copyright holder if needed before public distribution.
