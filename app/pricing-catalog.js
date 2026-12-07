(() => {
  "use strict";

  const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
  const tiers = [
    { label: "1–4 vehicles", discount: 0 },
    { label: "5–9 vehicles", discount: 0.10 },
    { label: "10+ vehicles", discount: 0.15 }
  ];
  // These are the only fixed baseline rates currently published in the website's
  // estimator. They are not represented as a substitute for the controlled PDF.
  const categories = [
    { name: "Cars", note: "Car baseline", rates: { wash: 20, detail: 120, polish: null } },
    { name: "Small SUVs", note: "Combined SUV / pickup baseline; size-specific rate not published", rates: { wash: 35, detail: 160, polish: null } },
    { name: "Large SUVs", note: "Combined SUV / pickup baseline; size-specific rate not published", rates: { wash: 35, detail: 160, polish: null } },
    { name: "Passenger vans", note: "Inspection / quote; no fixed rate published", rates: { wash: null, detail: null, polish: null } },
    { name: "Cargo vans", note: "Inspection / quote; no fixed rate published", rates: { wash: null, detail: null, polish: null } },
    { name: "Pickup trucks", note: "Combined SUV / pickup baseline", rates: { wash: 35, detail: 160, polish: null } },
    { name: "Motorcycles", note: "Inspection / quote; no fixed rate published", rates: { wash: null, detail: null, polish: null } },
    { name: "Day-cab semis", note: "Truck / trailer baseline; confirm configuration and scope", rates: { wash: 60, detail: 220, polish: 150 } },
    { name: "Sleeper semis", note: "Truck / trailer baseline; confirm configuration and scope", rates: { wash: 60, detail: 220, polish: 150 } },
    { name: "Dry van trailers", note: "Truck / trailer baseline; confirm dimensions and scope", rates: { wash: 60, detail: 220, polish: 150 } },
    { name: "Reefer trailers", note: "Truck / trailer baseline; confirm dimensions and scope", rates: { wash: 60, detail: 220, polish: 150 } },
    { name: "Flatbed trailers", note: "Truck / trailer baseline; confirm dimensions and scope", rates: { wash: 60, detail: 220, polish: 150 } },
    { name: "Dump trailers", note: "Truck / trailer baseline; confirm dimensions and scope", rates: { wash: 60, detail: 220, polish: 150 } },
    { name: "RVs / motorhomes", note: "Inspection / quote; no fixed rate published", rates: { wash: null, detail: null, polish: null } },
    { name: "Compact heavy equipment", note: "Inspection / quote; no fixed rate published", rates: { wash: null, detail: null, polish: null } },
    { name: "Medium heavy equipment", note: "Inspection / quote; no fixed rate published", rates: { wash: null, detail: null, polish: null } },
    { name: "Large heavy equipment", note: "Inspection / quote; no fixed rate published", rates: { wash: null, detail: null, polish: null } },
    { name: "Specialty / metal-polishing add-ons", note: "Condition, material and scope dependent; inspection required", rates: { wash: null, detail: null, polish: null } }
  ];
  const serviceRows = [
    ["wash", "Exterior wash"],
    ["detail", "Full detail"],
    ["polish", "Metal polishing / restoration"]
  ];
  const callLink = "tel:+15632359136";
  const emailLink = "mailto:tommybrokus052184@gmail.com";

  function formatRate(rate, discount = 0) {
    return rate == null ? "Inspection / quote" : `${money.format(rate * (1 - discount))} / vehicle`;
  }

  function rateLines(rates, discount = 0) {
    return serviceRows.map(([key, title]) =>
      `<span><b>${title}:</b> ${formatRate(rates[key], discount)}</span>`
    ).join("");
  }

  function mount() {
    const pricingSection = document.querySelector(".pricing");
    if (!pricingSection || document.querySelector("#salesPricingGuide")) return;

    const style = document.createElement("style");
    style.textContent = `
      .sales-section { margin: 40px 0 0; }
      .sales-section h2 { margin: 0 0 8px; color: var(--navy); }
      .sales-lead, .sales-note { color: var(--muted); line-height: 1.65; }
      .sales-lead { margin: 0 0 18px; }
      .sales-panel { margin: 16px 0; padding: 22px; border: 1px solid var(--line); border-radius: 12px; background: #fff; box-shadow: 0 10px 28px rgba(16,42,67,.06); }
      .sales-panel h3 { margin: 0 0 12px; color: var(--navy); }
      .package-grid, .campaign-grid, .ad-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
      .sales-tile { padding: 17px; border: 1px solid var(--line); border-radius: 10px; background: linear-gradient(145deg, #fff, #f3f9fc); }
      .sales-tile h4 { margin: 0 0 8px; color: var(--navy); }
      .sales-tile p { margin: 0 0 12px; color: var(--muted); line-height: 1.55; }
      .sales-tile p:last-child { margin-bottom: 0; }
      .sales-tile a, .sales-contact a { color: var(--blue); font-weight: 800; }
      .menu-list { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin: 0; padding: 0; list-style: none; }
      .menu-list li { padding: 14px; border-radius: 9px; background: var(--cream); line-height: 1.55; }
      .menu-list strong { display: block; margin-bottom: 3px; color: var(--navy); }
      .price-catalog-wrap { overflow-x: auto; border: 1px solid var(--line); border-radius: 10px; }
      .price-catalog { width: 100%; min-width: 1000px; border-collapse: collapse; }
      .price-catalog th, .price-catalog td { padding: 13px; border-bottom: 1px solid var(--line); text-align: left; vertical-align: top; }
      .price-catalog th { background: var(--cream); color: var(--muted); font-size: 12px; }
      .price-catalog tbody tr:last-child td { border-bottom: 0; }
      .price-catalog td:first-child { min-width: 190px; color: var(--navy); font-weight: 800; }
      .price-catalog td small { display: block; margin-top: 5px; color: var(--muted); font-weight: 400; line-height: 1.45; }
      .rate-lines { display: grid; gap: 5px; min-width: 180px; font-size: 12px; line-height: 1.45; }
      .rate-lines b { color: var(--navy); }
      .sales-contact { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 24px; padding: 18px; border-radius: 10px; background: var(--navy); color: #fff; }
      .sales-contact a { color: #fff; }
      .sales-cta { display: inline-block; margin-top: 10px; padding: 10px 13px; border-radius: 7px; background: var(--orange); color: var(--navy) !important; text-decoration: none; font-weight: 800; }
      @media (max-width: 760px) { .package-grid, .campaign-grid, .ad-grid, .menu-list { grid-template-columns: 1fr; } }
      @media print { .toolbar, .card[aria-label="Service schedule"], .promotions, #serviceDialog, .sales-cta { display: none !important; } .sales-panel, .sales-tile { break-inside: avoid; box-shadow: none; } }
    `;
    document.head.append(style);

    const section = document.createElement("section");
    section.className = "sales-section";
    section.id = "salesPricingGuide";
    section.setAttribute("aria-labelledby", "salesPricingTitle");
    section.innerHTML = `
      <h2 id="salesPricingTitle">Service Pricing &amp; Fleet Sales Guide</h2>
      <p class="sales-lead">A practical guide to fleet washing, detailing and metal care. Rates are shown only where the current website estimator establishes a baseline. Confirm vehicle condition, dimensions and scope before promising a final price.</p>

      <section class="sales-panel" aria-labelledby="priceCatalogTitle">
        <h3 id="priceCatalogTitle">Individual vehicle prices and fleet tiers</h3>
        <p class="sales-note">Fleet tiers use the website's current quantity discounts: 1–4 vehicles at standard rate, 5–9 vehicles at 10% off, and 10+ vehicles at 15% off. Displayed amounts are per vehicle.</p>
        <div class="price-catalog-wrap" role="region" aria-label="Pricing by vehicle category and fleet tier; scroll horizontally to view all tiers" tabindex="0">
          <table class="price-catalog">
            <thead><tr><th scope="col">Vehicle category</th><th scope="col">Individual prices</th>${tiers.map(t => `<th scope="col">${t.label}</th>`).join("")}</tr></thead>
            <tbody>${categories.map(item => `<tr><td>${item.name}<small>${item.note}</small></td><td><div class="rate-lines">${rateLines(item.rates)}</div></td>${tiers.map(t => `<td><div class="rate-lines">${rateLines(item.rates, t.discount)}</div></td>`).join("")}</tr>`).join("")}</tbody>
          </table>
        </div>
        <p class="sales-note"><strong>Pricing source note:</strong> fixed website baselines currently available are exterior wash: car $20, SUV/pickup $35, truck/trailer $60; full detail: car $120, SUV/pickup $160, truck/trailer $220; truck/trailer metal polishing $150. These are broad vehicle-class baselines, not confirmed individual rates for every subtype. Other services and condition-sensitive work are inspection / quote. Taxes, travel and additional fees are not included. Do not treat this summary as the controlled business manual.</p>
      </section>

      <section class="sales-panel" aria-labelledby="packagesTitle">
        <h3 id="packagesTitle">Core service packages</h3>
        <div class="package-grid">
          <article class="sales-tile"><h4>Fleet Wash Program</h4><p>Exterior washing for working fleets, with service cadence and vehicle count discussed to fit the customer's operation. Request a fleet quote.</p></article>
          <article class="sales-tile"><h4>Complete Tractor Appearance</h4><p>Discuss tractor washing, detailing and suitable brightwork / metal-polishing work together. Confirm inclusions and price after vehicle review.</p></article>
          <article class="sales-tile"><h4>Showroom Shine</h4><p>Detailing and finish care for vehicles that need a refreshed, polished presentation. Scope and condition determine the final quote.</p></article>
        </div>
      </section>

      <section class="sales-panel" aria-labelledby="menusTitle">
        <h3 id="menusTitle">Washing, detailing and metal-care menus</h3>
        <ul class="menu-list">
          <li><strong>Fleet washing</strong>Exterior wash estimates by broad vehicle class; multi-vehicle discounts; recurring or one-time service discussion. Confirm size, access, location and soil level.</li>
          <li><strong>Vehicle detailing</strong>Full-detail baseline for the published car, SUV/pickup and truck/trailer classes. Confirm interior/exterior scope and condition before booking.</li>
          <li><strong>Metal polishing / restoration</strong>Brightwork and metal restoration considered according to material, oxidation, condition and requested finish. Inspection-based unless the controlled price schedule explicitly fixes the scope and rate.</li>
          <li><strong>Brightwork pricing</strong>Use only the controlled manual's fixed brightwork line items after verifying applicability. The source manual is not present in the accessible repository files, so no brightwork prices are invented or displayed here.</li>
        </ul>
      </section>

      <section class="sales-panel" aria-labelledby="conversationTitle">
        <h3 id="conversationTitle">Fleet sales conversation guide</h3>
        <ol>
          <li><strong>Understand the operation:</strong> ask vehicle types/count, service location, timing and how often the fleet needs attention.</li>
          <li><strong>Clarify the desired result:</strong> washing, full detail, tractor appearance, metal polishing, or a combination.</li>
          <li><strong>Confirm the scope:</strong> review vehicle dimensions, condition, access and requested finish; separate fixed rates from inspection-based work.</li>
          <li><strong>Present the next step:</strong> explain applicable fleet quantity tiers, identify exclusions, and provide a written quote for approval before scheduling.</li>
          <li><strong>Close clearly:</strong> confirm contact details, service location, preferred timing and who will approve the quote.</li>
        </ol>
        <p class="sales-note"><strong>Positioning:</strong> emphasize dependable fleet appearance, a clear scope and a convenient conversation about the customer's vehicles. Avoid guaranteeing outcomes or prices for work that needs inspection.</p>
      </section>

      <section class="sales-panel" aria-labelledby="campaignTitle">
        <h3 id="campaignTitle">Ready-to-adapt marketing copy</h3>
        <div class="campaign-grid">
          <article class="sales-tile"><h4>Fleet washing · Facebook / Instagram</h4><p>Keep your fleet looking ready for the road. Ask Tommy about exterior washing for your trucks and trailers and discuss a schedule that fits your operation.</p><a href="${callLink}">Call or text 563-235-9136</a></article>
          <article class="sales-tile"><h4>Metal polishing · LinkedIn</h4><p>Give your fleet's brightwork a closer look. Tommy's offers metal polishing and restoration discussions based on the vehicle, material and condition. Request an assessment and quote.</p><a href="${emailLink}">Email Tommy</a></article>
          <article class="sales-tile"><h4>Complete Tractor Appearance · All channels</h4><p>Washing, detailing and metal-care options for a more complete tractor appearance. Tell Tommy about your fleet and the finish you're looking for.</p><a href="${callLink}">Discuss your fleet</a></article>
          <article class="sales-tile"><h4>Showroom Shine · Facebook / Instagram</h4><p>Bring your vehicle in for a refreshed, detailed look. Share the vehicle type and service goals to get a quote tailored to the work.</p><a href="${emailLink}">Request a quote by email</a></article>
          <article class="sales-tile"><h4>Printable ad concept 1 · Fleet programs</h4><p><strong>A cleaner fleet. A sharper impression.</strong> Fleet washing and detailing for hardworking vehicles. Ask about multi-vehicle programs.</p><a href="${callLink}">Call / text 563-235-9136</a></article>
          <article class="sales-tile"><h4>Printable ad concepts 2 &amp; 3 · Metal care / detailing</h4><p><strong>Restore the shine.</strong> Metal polishing and detailing, scoped to your vehicle's condition. Contact Tommy to discuss options and pricing.</p><a href="${emailLink}">tommybrokus052184@gmail.com</a></article>
        </div>
        <p class="sales-note">These on-page concepts are editable marketing copy, not the Word/PDF print-ad package or its design files. Use the print control to save this page as a PDF if needed.</p>
      </section>

      <div class="sales-contact" aria-label="Contact Tommy">
        <strong>Tommy's Fleet Washing</strong>
        <a href="${callLink}">Call / Text: 563-235-9136</a>
        <a href="${emailLink}">Email: tommybrokus052184@gmail.com</a>
        <a class="sales-cta" href="${emailLink}?subject=Fleet%20service%20quote%20request">Request a fleet quote</a>
        <button type="button" class="secondary" id="printSalesGuide">Print / Save PDF</button>
      </div>
    `;

    pricingSection.insertAdjacentElement("afterend", section);
    document.querySelector("#printSalesGuide").addEventListener("click", () => window.print());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  } else {
    mount();
  }
})();
