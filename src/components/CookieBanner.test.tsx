import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { disableAnalytics, isAnalyticsConfigured, loadAnalytics } from "@/lib/analytics";
import { CONSENT_OPEN_EVENT, readConsent, writeConsent } from "@/lib/consent";

import { CookieBanner } from "./CookieBanner";

jest.mock("@/lib/analytics");

const configured = isAnalyticsConfigured as jest.MockedFunction<typeof isAnalyticsConfigured>;

function clearStoredConsent() {
  window.localStorage.removeItem("cookie-consent");
  document.cookie = "cookie-consent=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
}

beforeEach(() => {
  jest.clearAllMocks();
  clearStoredConsent();
  configured.mockReturnValue(true);
});

it("renders nothing when analytics is not configured", () => {
  configured.mockReturnValue(false);
  const { container } = render(<CookieBanner />);
  expect(container).toBeEmptyDOMElement();
});

it("shows the region with two buttons and a policy link on a first visit", () => {
  render(<CookieBanner />);
  const region = screen.getByRole("region", { name: "Cookie consent" });
  expect(region).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Accept" })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Decline" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Privacy Policy" })).toHaveAttribute("href", "/privacy-policy");
});

it("Accept stores the decision, loads analytics and hides the banner", async () => {
  render(<CookieBanner />);
  await userEvent.click(screen.getByRole("button", { name: "Accept" }));
  expect(readConsent()).toBe("accepted");
  expect(loadAnalytics).toHaveBeenCalledTimes(1);
  expect(screen.queryByRole("region", { name: "Cookie consent" })).toBeNull();
});

it("Decline stores the decision, disables analytics and hides the banner", async () => {
  render(<CookieBanner />);
  await userEvent.click(screen.getByRole("button", { name: "Decline" }));
  expect(readConsent()).toBe("declined");
  expect(loadAnalytics).not.toHaveBeenCalled();
  expect(disableAnalytics).toHaveBeenCalledTimes(1);
  expect(screen.queryByRole("region", { name: "Cookie consent" })).toBeNull();
});

it("loads analytics on mount when consent was given earlier", () => {
  writeConsent("accepted");
  render(<CookieBanner />);
  expect(loadAnalytics).toHaveBeenCalled();
  expect(screen.queryByRole("region", { name: "Cookie consent" })).toBeNull();
});

it("reopens when the consent:open event fires", () => {
  writeConsent("declined");
  render(<CookieBanner />);
  expect(screen.queryByRole("region", { name: "Cookie consent" })).toBeNull();
  act(() => {
    window.dispatchEvent(new Event(CONSENT_OPEN_EVENT));
  });
  expect(screen.getByRole("region", { name: "Cookie consent" })).toBeInTheDocument();
});
