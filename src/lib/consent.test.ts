import { CONSENT_OPEN_EVENT, readConsent, requestConsentBanner, writeConsent } from "./consent";

function clearStoredConsent() {
  window.localStorage.removeItem("cookie-consent");
  document.cookie = "cookie-consent=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
}

beforeEach(() => {
  clearStoredConsent();
});

afterEach(() => {
  jest.restoreAllMocks();
  clearStoredConsent();
});

it("returns null instead of throwing when storage is blocked", () => {
  jest.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
    throw new DOMException("denied", "SecurityError");
  });
  expect(readConsent()).toBeNull();
});

it("does not throw when it cannot write to storage", () => {
  jest.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new DOMException("denied", "SecurityError");
  });
  expect(() => writeConsent("accepted")).not.toThrow();
});

it("treats an unexpected stored value as no decision", () => {
  window.localStorage.setItem("cookie-consent", "yes");
  expect(readConsent()).toBeNull();
});

it("round-trips a decision", () => {
  writeConsent("declined");
  expect(readConsent()).toBe("declined");
});

it("asks the banner to open with a window event", () => {
  const listener = jest.fn();
  window.addEventListener(CONSENT_OPEN_EVENT, listener);
  requestConsentBanner();
  window.removeEventListener(CONSENT_OPEN_EVENT, listener);
  expect(listener).toHaveBeenCalledTimes(1);
});
