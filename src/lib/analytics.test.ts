import { disableAnalytics, isAnalyticsConfigured, loadAnalytics, trackEvent } from "./analytics";

const scripts = () =>
  document.head.querySelectorAll('script[src^="https://www.googletagmanager.com/gtag/js"]');

beforeEach(() => {
  document.head.innerHTML = "";
  delete window.gtag;
  delete window.dataLayer;
  delete process.env.NEXT_PUBLIC_GA_ID;
  delete (window as unknown as Record<string, unknown>)["ga-disable-G-TEST123"];
});

it("adds nothing when no measurement id is set", () => {
  expect(isAnalyticsConfigured()).toBe(false);
  loadAnalytics();
  expect(scripts()).toHaveLength(0);
});

it("adds the loader once", () => {
  process.env.NEXT_PUBLIC_GA_ID = "G-TEST123";
  expect(isAnalyticsConfigured()).toBe(true);
  loadAnalytics();
  loadAnalytics();
  expect(scripts()).toHaveLength(1);
  expect(scripts()[0].getAttribute("src")).toContain("id=G-TEST123");
});

it("trackEvent is a no-op before the loader runs", () => {
  expect(() => trackEvent("generate_lead", { service: "agency-trial" })).not.toThrow();
  expect(window.dataLayer).toBeUndefined();
});

it("disableAnalytics sets the opt-out flag for the measurement id", () => {
  process.env.NEXT_PUBLIC_GA_ID = "G-TEST123";
  disableAnalytics();
  expect((window as unknown as Record<string, unknown>)["ga-disable-G-TEST123"]).toBe(true);
});
