/* All dollar amounts and discounts below are starter examples; confirm profitable approved rates. */
window.FLEET_PRICING_DATA = {
  currency: "USD",
  packages: {
    essential: { label: "Essential Wash", description: "Exterior maintenance wash", rates: { tractor: 75, semi: 95, trailer: 65, pickup: 45, van: 55, other: 80 } },
    professional: { label: "Professional Clean", description: "Thorough wash and refresh", rates: { tractor: 145, semi: 185, trailer: 125, pickup: 95, van: 115, other: 155 } },
    premium: { label: "Premium Detail", description: "Premium interior and exterior detail", rates: { tractor: 325, semi: 425, trailer: 275, pickup: 225, van: 265, other: 350 } },
    restoration: { label: "Restoration", description: "Restoration-level cleaning and finish work", rates: { tractor: 575, semi: 750, trailer: 495, pickup: 425, van: 475, other: 625 } }
  },
  vehicleStyles: {
    tractor: { label: "Tractor / day cab", multiplier: 1 },
    semi: { label: "Sleeper semi", multiplier: 1.2 },
    trailer: { label: "Trailer", multiplier: 1 },
    pickup: { label: "Pickup / light truck", multiplier: 0.8 },
    van: { label: "Van", multiplier: 0.9 },
    other: { label: "Other / specialty", multiplier: 1.15 }
  },
  conditions: {
    good: { label: "Good / light soil", multiplier: 1 },
    average: { label: "Average condition", multiplier: 1.2 },
    heavy: { label: "Heavy soil / extra work", multiplier: 1.5 }
  },
  additionalServices: {
    interior: { label: "Interior detail", price: 185 },
    polishLight: { label: "Metal polish - maintenance", price: 175 },
    polishFull: { label: "Metal polish - full", price: 375 },
    engine: { label: "Engine bay cleaning", price: 85 },
    degrease: { label: "Heavy degreasing", price: 125 },
    odor: { label: "Odor treatment", price: 75 },
    wax: { label: "Protective wax / sealant", price: 95 },
    wheels: { label: "Wheel polish", price: 140 }
  },
  volumeDiscounts: [
    { minimum: 10, rate: 0.15 },
    { minimum: 5, rate: 0.1 }
  ],
  frequencyDiscounts: {
    oneTime: { label: "One-time", rate: 0 },
    weekly: { label: "Weekly", rate: 0.15 },
    biweekly: { label: "Biweekly", rate: 0.1 },
    monthly: { label: "Monthly", rate: 0.05 }
  }
};
