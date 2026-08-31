export interface UtmParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
}

const UTM_KEYS: (keyof UtmParams)[] = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
];

const STORAGE_KEY = "strada_utm_params";

/**
 * Capture UTM parameters from URL search query string and persist in sessionStorage and cookies.
 */
export function captureUtmParams(): UtmParams | null {
  if (typeof window === "undefined") return null;

  try {
    const searchParams = new URLSearchParams(window.location.search);
    const captured: UtmParams = {};
    let hasUtm = false;

    UTM_KEYS.forEach((key) => {
      const val = searchParams.get(key);
      if (val) {
        captured[key] = val;
        hasUtm = true;
      }
    });

    if (hasUtm) {
      // Merge with existing stored params if any
      const existing = getStoredUtmParams();
      const updated = { ...existing, ...captured };
      const serialized = JSON.stringify(updated);
      
      window.sessionStorage.setItem(STORAGE_KEY, serialized);
      
      // Also persist in cookie for 30 days
      document.cookie = `${STORAGE_KEY}=${encodeURIComponent(
        serialized
      )}; path=/; max-age=${30 * 24 * 60 * 60}; SameSite=Lax`;

      return updated;
    }
  } catch (error) {
    console.error("Error capturing UTM params:", error);
  }

  return getStoredUtmParams();
}

/**
 * Retrieve saved UTM parameters from sessionStorage or cookies.
 */
export function getStoredUtmParams(): UtmParams {
  if (typeof window === "undefined") return {};

  try {
    const sessionData = window.sessionStorage.getItem(STORAGE_KEY);
    if (sessionData) {
      return JSON.parse(sessionData);
    }

    const cookieMatch = document.cookie
      .split("; ")
      .find((row) => row.startsWith(`${STORAGE_KEY}=`));

    if (cookieMatch) {
      const cookieVal = cookieMatch.split("=")[1];
      if (cookieVal) {
        const parsed = JSON.parse(decodeURIComponent(cookieVal));
        window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
        return parsed;
      }
    }
  } catch (error) {
    console.error("Error reading stored UTM params:", error);
  }

  return {};
}
