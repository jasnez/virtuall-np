"use client";

import Link from "next/link";
import React from "react";

import chrome from "@/content/site-chrome.json";
import { Button } from "@/components/primitives/Button";
import { Container } from "@/components/primitives/Container";
import { disableAnalytics, isAnalyticsConfigured, loadAnalytics } from "@/lib/analytics";
import { CONSENT_OPEN_EVENT, readConsent, writeConsent, type Consent } from "@/lib/consent";

const PENDING = "pending";

function subscribeToReopen(onChange: () => void) {
  window.addEventListener(CONSENT_OPEN_EVENT, onChange);
  return () => window.removeEventListener(CONSENT_OPEN_EVENT, onChange);
}

export function CookieBanner(): React.JSX.Element | null {
  const configured = isAnalyticsConfigured();
  // The server cannot know the visitor's decision; "pending" keeps the banner hidden until hydration.
  const stored = React.useSyncExternalStore(subscribeToReopen, readConsent, () => PENDING);
  // null: follow the stored decision; true/false: the visitor opened or closed the banner here.
  const [open, setOpen] = React.useState<boolean | null>(null);
  // Set once the visitor chooses here; choose() then handles analytics itself.
  const decidedHere = React.useRef(false);

  React.useEffect(() => {
    // A decision from an earlier visit.
    if (configured && stored === "accepted" && !decidedHere.current) loadAnalytics();
  }, [configured, stored]);

  React.useEffect(() => {
    if (!configured) return;
    const reopen = () => setOpen(true);
    window.addEventListener(CONSENT_OPEN_EVENT, reopen);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, reopen);
  }, [configured]);

  if (!configured) return null;

  const visible = open ?? stored === null;
  if (!visible) return null;

  const choose = (value: Consent) => {
    decidedHere.current = true;
    writeConsent(value);
    if (value === "accepted") loadAnalytics();
    else disableAnalytics();
    setOpen(false);
  };

  const copy = chrome.cookieBanner;

  return (
    <section
      aria-label={copy.label}
      className="fixed inset-x-0 bottom-0 z-50 border-t border-rule bg-paper py-4"
    >
      <Container className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p className="text-ui-sm text-ink">
          {copy.text}{" "}
          <Link href="/privacy-policy" className="text-teal underline underline-offset-4 hover:text-teal-deep">
            {chrome.footer.privacyLabel}
          </Link>
        </p>
        <div className="flex shrink-0 gap-3">
          <Button variant="secondary" onClick={() => choose("accepted")}>
            {copy.accept}
          </Button>
          <Button variant="secondary" onClick={() => choose("declined")}>
            {copy.decline}
          </Button>
        </div>
      </Container>
    </section>
  );
}
