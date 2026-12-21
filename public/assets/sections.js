// Manual section names for digest items where the digest HTML has no section heading.
// Key: "<topic>/<date>". Value: one entry per item in digest order; "" means no section.
export const SECTION_OVERRIDES = {
  "hardware/2026-12-15": ["Keenetic", "Keenetic", "Echo Shows", "Echo Shows"],
  "hardware/2026-12-16": ["Echo Shows", "Echo Shows", "Echo Shows", "Echo Shows", "Keenetic"],
  "hardware/2026-12-21": ["Echo Shows", "Xpenology", "Xpenology", "GeekMagic SmallTV Pro"],
};

// Digests where the numbered headings are section names, not news items.
// Their items are the bold-lead paragraphs under each heading.
export const SECTION_HEADINGS = ["hardware/2026-12-20"];
