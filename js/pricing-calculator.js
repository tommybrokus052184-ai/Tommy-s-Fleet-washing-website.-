// Example estimates only. Replace these placeholder amounts with approved business rates.
const PRICING = {
  services: {
    tractor: { label: "Tractor wash", base: { standard: 75, large: 95, heavy: 125 } },
    trailer: { label: "Trailer wash", base: { standard: 65, large: 85, heavy: 110 } },
    detailing: { label: "Vehicle detailing", base: { standard: 180, large: 240, heavy: 320 } },
    polishing: { label: "Metal polishing", base: { standard: 250, large: 375, heavy: 525 } },
    interior: { label: "Interior detail", price: 185 },
    polishLight: { label: "Metal polish - maintenance", price: 175 },
    polishFull: { label: "Metal polish - full", price: 375 },
    engine: { label: "Engine bay cleaning", price: 85 },
    degrease: { label: "Heavy degreasing", price: 125 },
    odor: { label: "Odor treatment", price: 75 },
    wax: { label: "Protective wax / sealant", price: 95 },
    wheels: { label: "Wheel polish", price: 140 }
  },
  conditionMultipliers: { light: 1, average: 1.2, heavy: 1.5 },
  recurringDiscount: 0.1,
  fleetVolumeDiscounts: [
    { minimum: 10, rate: 0.15 },
    { minimum: 5, rate: 0.1 }
  ]
};

(() => {
  const form = document.querySelector("#calculator-form");
  if (!form) return;

  const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
  const fields = {
    service: form.elements.service,
    vehicle: form.elements.vehicle,
    condition: form.elements.condition,
    quantity: form.elements.quantity,
    recurring: form.elements.recurring
  };
  const output = {
    unit: document.querySelector("#unit-price"),
    subtotal: document.querySelector("#subtotal"),
    discount: document.querySelector("#discount"),
    total: document.querySelector("#estimate-total"),
    message: document.querySelector("#calculator-message")
  };

  function updateEstimate() {
    const quantity = Number(fields.quantity.value);
    const service = PRICING.services[fields.service.value];
    const basePrice = service?.base
      ? service.base[fields.vehicle.value]
      : service?.price;
    const condition = PRICING.conditionMultipliers[fields.condition.value];
    const validQuantity = Number.isInteger(quantity) && quantity >= 1 && quantity <= 1000;

    if (!validQuantity || !Number.isFinite(basePrice) || !Number.isFinite(condition)) {
      fields.quantity.setCustomValidity("Enter a whole number between 1 and 1,000.");
      output.unit.textContent = output.subtotal.textContent = output.discount.textContent = output.total.textContent = "—";
      output.message.textContent = "Enter a whole number between 1 and 1,000 vehicles to see an estimate.";
      return;
    }
    fields.quantity.setCustomValidity("");
    const unitPrice = Math.round(basePrice * condition * 100) / 100;
    const subtotal = unitPrice * quantity;
    const volumeDiscount = PRICING.fleetVolumeDiscounts.find((rule) => quantity >= rule.minimum)?.rate || 0;
    const recurringDiscount = fields.recurring.checked ? PRICING.recurringDiscount : 0;
    const combinedDiscount = 1 - (1 - volumeDiscount) * (1 - recurringDiscount);
    const savings = subtotal * combinedDiscount;
    const total = subtotal - savings;

    output.unit.textContent = currency.format(unitPrice);
    output.subtotal.textContent = currency.format(subtotal);
    output.discount.textContent = savings ? `−${currency.format(savings)} (${Math.round(combinedDiscount * 100)}%)` : currency.format(0);
    output.total.textContent = currency.format(total);
    output.message.textContent = "Preliminary estimate only; final pricing depends on vehicle condition, location, and service requirements.";
  }

  form.addEventListener("input", updateEstimate);
  form.addEventListener("change", updateEstimate);
  updateEstimate();
})();

// Export the configuration for future modules and simple browser-console review.
if (typeof window !== "undefined") window.TOMMYS_PRICING = PRICING;
