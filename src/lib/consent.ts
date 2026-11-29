export type Consent = "accepted" | "declined";

export const CONSENT_KEY = "cookie-consent";
export const CONSENT_OPEN_EVENT = "consent:open";

const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

function asConsent(value: string | null | undefined): Consent | null {
  return value === "accepted" || value === "declined" ? value : null;
}

function readCookie(): string | null {
  const prefix = `${encodeURIComponent(CONSENT_KEY)}=`;
  const match = document.cookie
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(prefix));
  return match ? decodeURIComponent(match.slice(prefix.length)) : null;
}

/**
 * The stored decision, or null when there is none, it is not one we know, or
 * storage is blocked (private mode, sandboxed frames). Never throws.
 */
export function readConsent(): Consent | null {
  if (typeof window === "undefined") return null;

  try {
    const fromCookie = asConsent(readCookie());
    if (fromCookie) return fromCookie;
  } catch (error) {
    console.warn("Could not read the consent cookie", error);
  }

  try {
    return asConsent(window.localStorage.getItem(CONSENT_KEY));
  } catch (error) {
    console.warn("Could not read consent from localStorage", error);
    return null;
  }
}

/** Stores the decision in a cookie and in localStorage. Never throws. */
export function writeConsent(value: Consent): void {
  if (typeof window === "undefined") return;

  try {
    const { protocol, hostname } = window.location;
    const secure = protocol === "https:" || hostname === "localhost";
    document.cookie =
      `${encodeURIComponent(CONSENT_KEY)}=${encodeURIComponent(value)}; path=/; ` +
      `max-age=${ONE_YEAR_SECONDS}; samesite=lax${secure ? "; secure" : ""}`;
  } catch (error) {
    console.warn("Could not write the consent cookie", error);
  }

  try {
    window.localStorage.setItem(CONSENT_KEY, value);
  } catch (error) {
    console.warn("Could not write consent to localStorage", error);
  }
}

/** Asks the cookie banner to show itself again (from "Cookie settings"). */
export function requestConsentBanner(): void {
  window.dispatchEvent(new Event(CONSENT_OPEN_EVENT));
}
