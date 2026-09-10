/**
 * Helper to resolve a clean, human-readable location name
 * Fallback to parsing from name/slug if Strapi returns area: null (e.g. Palm Parks in 6th of October)
 */

const KNOWN_AREAS: { pattern: RegExp; name: string }[] = [
  { pattern: /6th\s*of\s*october|october/i, name: "6th of October City" },
  { pattern: /sheikh\s*zayed|zayed/i, name: "Sheikh Zayed" },
  { pattern: /new\s*cairo|fifth\s*settlement|tagamoa/i, name: "New Cairo" },
  { pattern: /north\s*coast|sahel/i, name: "North Coast" },
  { pattern: /ain\s*sokhna|sokhna/i, name: "Ain Sokhna" },
  { pattern: /mostakbal\s*city|mostakbal/i, name: "Mostakbal City" },
  { pattern: /new\s*capital|administrative\s*capital/i, name: "New Administrative Capital" },
  { pattern: /el\s*gouna|gouna/i, name: "El Gouna" },
  { pattern: /shorouk/i, name: "El Shorouk" },
  { pattern: /madinaty/i, name: "Madinaty" },
  { pattern: /maadi/i, name: "Maadi" },
  { pattern: /zamalek/i, name: "Zamalek" },
  { pattern: /heliopolis/i, name: "Heliopolis" },
  { pattern: /nasr\s*city/i, name: "Nasr City" },
  { pattern: /katameya|kattameya/i, name: "New Cairo" },
];

export function resolveLocationName(
  area?: { name?: string | null; slug?: string | null } | null,
  textFallback?: string | null
): string {
  if (area?.name && area.name.trim().length > 0) {
    return area.name.trim();
  }

  if (area?.slug) {
    for (const item of KNOWN_AREAS) {
      if (item.pattern.test(area.slug)) {
        return item.name;
      }
    }
  }

  if (textFallback) {
    for (const item of KNOWN_AREAS) {
      if (item.pattern.test(textFallback)) {
        return item.name;
      }
    }

    // Try extracting pattern "in <Location> by"
    const match = textFallback.match(/\bin\s+([^,]+?)(?:\s+by|\s*$)/i);
    if (match && match[1]) {
      return match[1].trim();
    }
  }

  return "";
}
