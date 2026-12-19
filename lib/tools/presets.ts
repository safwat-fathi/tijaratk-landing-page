// Standard VAT rates by country; editable in the UI. Commission is deliberately NOT preset
// here as a "market rate": it varies by contract, so the UI asks the user for their own number.
export const VAT_PRESETS = [
  { id: "eg", rate: 14, currency: "EGP" },
  { id: "ae", rate: 5, currency: "AED" },
  { id: "sa", rate: 15, currency: "SAR" },
] as const;
