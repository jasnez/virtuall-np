"use client";

import chrome from "@/content/site-chrome.json";
import { isAnalyticsConfigured } from "@/lib/analytics";
import { requestConsentBanner } from "@/lib/consent";

export function CookieSettingsButton({ className }: { className?: string }): React.JSX.Element | null {
  if (!isAnalyticsConfigured()) return null;

  return (
    <button type="button" className={className} onClick={requestConsentBanner}>
      {chrome.footer.cookieSettingsLabel}
    </button>
  );
}
