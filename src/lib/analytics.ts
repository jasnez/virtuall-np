declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const LOADER_URL = "https://www.googletagmanager.com/gtag/js";

function measurementId(): string {
  return process.env.NEXT_PUBLIC_GA_ID ?? "";
}

function optOutFlags(): Record<string, unknown> {
  return window as unknown as Record<string, unknown>;
}

export function isAnalyticsConfigured(): boolean {
  return measurementId().length > 0;
}

/** Adds gtag.js once and configures it. Does nothing without a measurement id. */
export function loadAnalytics(): void {
  const id = measurementId();
  if (!id || typeof window === "undefined") return;

  optOutFlags()[`ga-disable-${id}`] = false;

  if (document.head.querySelector(`script[src^="${LOADER_URL}"]`)) return;

  const script = document.createElement("script");
  script.async = true;
  script.src = `${LOADER_URL}?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer ?? [];
  window.gtag =
    window.gtag ??
    function gtag() {
      // gtag.js reads the `arguments` object itself, not an array copy.
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments);
    };
  window.gtag("js", new Date());
  window.gtag("config", id, { anonymize_ip: true });
}

/** Stops gtag.js from sending anything for this measurement id. */
export function disableAnalytics(): void {
  const id = measurementId();
  if (!id || typeof window === "undefined") return;
  optOutFlags()[`ga-disable-${id}`] = true;
}

export function trackEvent(name: string, params?: Record<string, string>): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", name, params);
}
