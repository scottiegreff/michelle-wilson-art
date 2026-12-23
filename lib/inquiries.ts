// Inquiry types and pages, shared by the navigation, the Inquiries
// overview, the contact form and the email the form sends.

/**
 * Types offered in the inquiry form, in display order.
 * `value` is what the form submits: keep values stable and change labels freely.
 */
export const inquiryTypes = [
  { value: "original-artwork", label: "Original painting" },
  { value: "commission", label: "Commission" },
  { value: "collaboration", label: "Creative collaboration" },
  { value: "art-rental-staging", label: "Art rental & staging" },
  { value: "studio-visit", label: "Studio visit" },
  { value: "gallery-press-curatorial", label: "Gallery, press or curatorial inquiry" },
  { value: "other", label: "Other" },
] as const;

export type InquiryType = (typeof inquiryTypes)[number]["value"];

export function isInquiryType(value: unknown): value is InquiryType {
  return inquiryTypes.some((t) => t.value === value);
}

export function inquiryLabel(value: string) {
  return inquiryTypes.find((t) => t.value === value)?.label;
}

/** The central inquiry form on /inquiries, with an inquiry type preselected. */
export function inquiryFormHref(type: InquiryType) {
  return `/inquiries?type=${type}#inquiry-form`;
}

/** Detail pages beneath Inquiries, in navigation order. */
export const inquiryPages = [
  { label: "Original Paintings", href: "/inquiries/original-paintings" },
  { label: "Commissions", href: "/inquiries/commissions" },
  { label: "Creative Collaborations", href: "/inquiries/collaborations" },
  { label: "Art Rental & Staging", href: "/inquiries/art-rental" },
] as const;
