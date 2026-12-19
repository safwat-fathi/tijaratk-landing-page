// Required fields per market. Regulations change: edit this one file, not the UI.
// Always keep the user-facing disclaimer: this tool does not verify permits.
export type RuleField = {
  id: string;
  kind: "text" | "date" | "qr";
  required: boolean;
};

export const COMPLIANCE_RULES: Record<"dubai" | "ksa", RuleField[]> = {
  dubai: [
    { id: "permitNo", kind: "text", required: true },
    { id: "qr", kind: "qr", required: true },
    { id: "expiry", kind: "date", required: false },
  ],
  ksa: [
    { id: "adLicenseNo", kind: "text", required: true },
    { id: "falNo", kind: "text", required: true },
    { id: "expiry", kind: "date", required: true },
    { id: "qr", kind: "qr", required: true },
  ],
};

export type Market = keyof typeof COMPLIANCE_RULES;

/** Required fields that are still empty. `values` holds text/date by id; qr is the image data URL. */
export function missingFields(
  market: Market,
  values: Record<string, string | null | undefined>,
): string[] {
  return COMPLIANCE_RULES[market]
    .filter((f) => f.required && !values[f.id]?.trim())
    .map((f) => f.id);
}

export const isExpired = (expiryISO: string | undefined, todayISO: string) =>
  !!expiryISO && expiryISO < todayISO;
