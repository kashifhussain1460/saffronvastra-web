// Single source of truth for the brand name and brand-owned addresses. Import from here; never type them inline.
export const BRAND = {
  name: "SaffronVastra",
  domain: "saffronvastra.com",
  // Legal identity and contact details, as published in the Privacy Policy.
  displayName: "Saffron Vastra",
  legalName: "Saffron Vastra",
  // the canonical origin (the bare domain only redirects here); lib/site's SITE_URL is the per-environment value
  url: "https://www.saffronvastra.com",
  supportEmail: "support@saffronvastra.com",
  phone: "+91 92521 29396",
  address: "125, Hameed Nagar, Jaipur, Rajasthan 302001, India",
  grievanceContact: "Arshad Hussain Naqvi",
  // GST registration (owner, 2026-12-10). The state decides CGST + SGST (same state) or IGST (other states).
  gstin: "08BBXPN4854Q1ZD",
  gstState: "Rajasthan",
} as const;

export const BRAND_NAME_UPPER = BRAND.name.toUpperCase();

/**
 * How an order's GST is shown on its invoice: CGST + SGST (half each) when it is delivered in the shop's own state,
 * IGST otherwise. Amounts in paise; the GST itself is worked out by the backend at checkout.
 */
export function gstBreakdown(taxMinor: number, deliveryState: string | null | undefined) {
  const sameState = (deliveryState || "").trim().toLowerCase() === BRAND.gstState.toLowerCase();
  if (!sameState) return [{ label: "IGST", amountMinor: taxMinor }];
  const cgst = Math.floor(taxMinor / 2);
  return [
    { label: "CGST", amountMinor: cgst },
    { label: "SGST", amountMinor: taxMinor - cgst },
  ];
}
