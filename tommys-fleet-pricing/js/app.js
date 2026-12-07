(() => {
  "use strict";

  const pricing = window.FLEET_PRICING_DATA;
  const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: pricing.currency });
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const fields = {
    customer: $("#customer-name"), date: $("#estimate-date"), package: $("#package-select"),
    frequency: $("#frequency-select"), travel: $("#travel-fee"), onsite: $("#onsite-fee"), tax: $("#tax-rate")
  };
  const list = $("#vehicles-list");
  const template = $("#vehicle-template");
  let nextVehicleNumber = 0;

  function fillSelect(select, options, selectedKey) {
    for (const [value, item] of Object.entries(options)) {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = item.label;
      if (value === selectedKey) option.selected = true;
      select.append(option);
    }
  }

  function addVehicle() {
    nextVehicleNumber += 1;
    const card = template.content.firstElementChild.cloneNode(true);
    card.dataset.vehicleNumber = String(nextVehicleNumber);
    card.querySelector("h3").textContent = `Vehicle ${nextVehicleNumber}`;
    fillSelect($(".style-select", card), pricing.vehicleStyles, "tractor");
    fillSelect($(".condition-select", card), pricing.conditions, "good");
    const addonContainer = $(".addon-options", card);
    for (const [key, service] of Object.entries(pricing.additionalServices)) {
      const label = document.createElement("label");
      label.className = "addon-option";
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.value = key;
      checkbox.className = "addon-checkbox";
      const text = document.createElement("span");
      text.textContent = `${service.label} (${currency.format(service.price)})`;
      label.append(checkbox, text);
      addonContainer.append(label);
    }
    list.append(card);
    return card;
  }

  function getVehicleAmounts() {
    return $$(".vehicle-card", list).map((card) => {
      const styleKey = $(".style-select", card).value;
      const conditionKey = $(".condition-select", card).value;
      const pkg = pricing.packages[fields.package.value];
      const style = pricing.vehicleStyles[styleKey];
      const condition = pricing.conditions[conditionKey];
      const base = pkg.rates[styleKey];
      const packageAmount = base * style.multiplier * condition.multiplier;
      const selectedAddons = $$(".addon-checkbox:checked", card).map((checkbox) => ({
        key: checkbox.value,
        ...pricing.additionalServices[checkbox.value]
      }));
      const addonsAmount = selectedAddons.reduce((sum, service) => sum + service.price, 0);
      const amount = Math.round((packageAmount + addonsAmount) * 100) / 100;
      return { card, styleKey, style, condition, packageAmount, selectedAddons, amount };
    });
  }

  function moneyText(elementId, amount) {
    $(elementId).textContent = currency.format(amount);
  }

  function renderEstimate() {
    const vehicles = getVehicleAmounts();
    const serviceSubtotal = vehicles.reduce((sum, vehicle) => sum + vehicle.amount, 0);
    const volumeRate = pricing.volumeDiscounts.find((rule) => vehicles.length >= rule.minimum)?.rate || 0;
    const frequency = pricing.frequencyDiscounts[fields.frequency.value];
    // Discounts apply sequentially to service subtotal; fees are added after discounts.
    const volumeSavings = serviceSubtotal * volumeRate;
    const frequencySavings = (serviceSubtotal - volumeSavings) * frequency.rate;
    const discount = volumeSavings + frequencySavings;
    const travel = Math.max(0, Number(fields.travel.value) || 0);
    const onsite = Math.max(0, Number(fields.onsite.value) || 0);
    const fees = travel + onsite;
    const taxableAmount = serviceSubtotal - discount + fees;
    const taxRate = Math.min(100, Math.max(0, Number(fields.tax.value) || 0)) / 100;
    const tax = taxableAmount * taxRate;
    const total = taxableAmount + tax;

    vehicles.forEach((vehicle) => {
      $(".vehicle-price strong", vehicle.card).textContent = currency.format(vehicle.amount);
      const asset = $(".asset-input", vehicle.card).value.trim();
      $(".vehicle-heading h3", vehicle.card).textContent = asset ? `Vehicle ${vehicle.card.dataset.vehicleNumber} · ${asset}` : `Vehicle ${vehicle.card.dataset.vehicleNumber}`;
    });

    const lineItems = $("#estimate-lines");
    lineItems.replaceChildren();
    vehicles.forEach(({ card, style, selectedAddons, amount }) => {
      const row = document.createElement("tr");
      const assetCell = document.createElement("td");
      assetCell.textContent = $(".asset-input", card).value.trim() || `Vehicle ${card.dataset.vehicleNumber}`;
      const vinCell = document.createElement("td");
      vinCell.textContent = $(".vin-input", card).value.trim() || "Not entered";
      const packageCell = document.createElement("td");
      const packageName = pricing.packages[fields.package.value].label;
      packageCell.textContent = `${packageName} · ${style.label}${selectedAddons.length ? ` · ${selectedAddons.map((service) => service.label).join(", ")}` : ""}`;
      const amountCell = document.createElement("td");
      amountCell.className = "numeric";
      amountCell.textContent = currency.format(amount);
      row.append(assetCell, vinCell, packageCell, amountCell);
      lineItems.append(row);
    });

    $("#estimate-customer").textContent = `Customer: ${fields.customer.value.trim() || "Not specified"} · Date: ${fields.date.value || "Not specified"} · ${frequency.label}`;
    moneyText("#service-subtotal", serviceSubtotal);
    moneyText("#discount-total", -discount);
    moneyText("#fees-total", fees);
    moneyText("#tax-total", tax);
    moneyText("#grand-total", total);
  }

  function setDefaultDate() {
    const now = new Date();
    fields.date.value = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  }

  Object.entries(pricing.packages).forEach(([key, pkg]) => {
    const option = document.createElement("option");
    option.value = key;
    option.textContent = `${pkg.label} — ${pkg.description}`;
    fields.package.append(option);
  });
  fillSelect(fields.frequency, pricing.frequencyDiscounts, "oneTime");
  setDefaultDate();
  addVehicle();
  renderEstimate();

  $("#add-vehicle").addEventListener("click", () => {
    const card = addVehicle();
    card.querySelector(".vin-input").focus();
    renderEstimate();
  });
  list.addEventListener("input", (event) => {
    if (event.target.matches(".vin-input")) {
      const input = event.target;
      const normalized = input.value.toUpperCase().replace(/[^A-Z0-9]/g, "");
      input.value = normalized;
      const valid = /^[A-HJ-NPR-Z0-9]{17}$/.test(normalized);
      input.setCustomValidity(valid || normalized.length === 0 ? "" : "VIN must be exactly 17 characters and cannot contain I, O, or Q.");
    }
    renderEstimate();
  });
  list.addEventListener("change", renderEstimate);
  list.addEventListener("click", (event) => {
    const removeButton = event.target.closest(".remove-vehicle");
    if (!removeButton) return;
    const cards = $$(".vehicle-card", list);
    if (cards.length === 1) {
      cards[0].querySelector(".vin-input").value = "";
      cards[0].querySelector(".asset-input").value = "";
      cards[0].querySelectorAll(".addon-checkbox").forEach((checkbox) => { checkbox.checked = false; });
    } else {
      removeButton.closest(".vehicle-card").remove();
    }
    renderEstimate();
  });
  Object.values(fields).forEach((field) => {
    field.addEventListener("input", renderEstimate);
    field.addEventListener("change", renderEstimate);
  });
  $("#print-estimate").addEventListener("click", () => {
    const invalidVin = $$(".vin-input", list).find((input) => input.value && !input.checkValidity());
    if (invalidVin) {
      invalidVin.reportValidity();
      invalidVin.focus();
      return;
    }
    window.print();
  });
})();
