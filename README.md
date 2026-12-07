# Tommy's Fleet Washing, Detailing & Metal Polishing Solutions

A responsive, framework-free static website for Tommy's Fleet Washing, Detailing & Metal Polishing Solutions. The root website uses plain HTML, CSS, and JavaScript and can be hosted on GitHub Pages without a build process.

## Quick Start

### Open the website directly

1. Download or clone this repository.
2. Open `index.html` in a web browser.

### Run a local development server

With Node.js installed, run `npx serve .` from the repository root, then open the local address displayed in the terminal.

Alternatively, with Python installed, run `python -m http.server 8000` and visit [http://localhost:8000](http://localhost:8000).

## GitHub Setup

To clone this repository:

```bash
git clone https://github.com/tommybrokus052184-ai/Tommy-s-Fleet-washing-website.-.git
```

To push a local copy to a different repository, replace `YOUR_REPOSITORY_URL` with that repository's URL:

```bash
git remote add origin YOUR_REPOSITORY_URL
git push -u origin main
```

## GitHub Pages Deployment

The root `index.html` and its assets are a self-contained static website and need no build step. To publish the root website, open the repository's **Settings → Pages**, choose **Deploy from a branch**, select the `main` branch and `/ (root)` folder, then save. If Pages is currently configured to publish a different folder or workflow, adjust that setting to publish the root.

## Pricing Configuration

Edit the `PRICING` object in `js/pricing-calculator.js` to configure tractor wash, trailer wash, detailing, metal-polishing, condition-multiplier, recurring-service discount, and fleet-volume discount estimates. These example amounts are placeholders—not approved business rates.

All calculator amounts are estimates. Confirm final prices after inspecting vehicles and reviewing service requirements.

## Estimate Form

The estimate form opens the visitor's email application using a `mailto:` link. It does not collect or store customer information on a server. Before production use, update `BUSINESS_EMAIL` in `js/main.js` and consider connecting a secure server-side form processor, CRM, Microsoft Forms, Power Automate, or scheduling/estimating platform.

Never publish private credentials, API keys, payment information, or customer records in this repository.

## Replacing the Logo

Replace `assets/logo-placeholder.svg` with the final logo, or update the logo path in `index.html` if the new file has a different name. SVG is recommended for crisp scaling; transparent PNG and WebP also work.

## Customization Checklist

Before publishing:

- [ ] Replace the placeholder logo
- [ ] Confirm all package prices and calculator assumptions
- [ ] Verify service descriptions and service-area wording
- [ ] Add the business email address and operating hours
- [ ] Add insurance and licensing information when applicable
- [ ] Add real before-and-after photos
- [ ] Add a privacy policy and customer terms
- [ ] Connect the estimate form to a secure service if needed
- [ ] Test on a phone, with keyboard navigation, and at browser zoom
- [ ] Test printing/PDF output and all buttons and links

## Accessibility

The starter uses semantic HTML, a skip-navigation link, visible keyboard-focus indicators, labeled form controls, responsive sizing, live announcements for calculator updates, and reduced-motion support. Continue testing with keyboards, screen readers, browser zoom, and mobile devices before production deployment.

## Security

Do not commit passwords, payment account numbers, customer information, private invoices, banking instructions, API keys, access tokens, or private service agreements. Use repository secrets and a secure backend when integrations are added.

## Pricing Disclaimer

Website and calculator prices are preliminary estimates only. Final pricing may change based on vehicle size, condition, contamination, oxidation, accessibility, location, water availability, travel requirements, environmental requirements, and requested service frequency.

## Existing App and QA

The repository also contains the existing app in `app/`, including its schedule demo and pricing catalog, and Playwright browser checks in `qa/`. The root website is an additional standalone marketing-site starter; publishing the root with Pages is separate from the existing app-folder setup.

## License

This starter is provided under the MIT License. Review `LICENSE` and update its copyright holder if needed before public distribution.
