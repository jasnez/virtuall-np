import { buildContentSecurityPolicy } from "./next.config";

const CURRENT_POLICY =
  "default-src 'self'; " +
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com; " +
  "connect-src 'self' https://www.google-analytics.com https://www.googletagmanager.com https://region1.google-analytics.com; " +
  "img-src 'self' data: https: blob:; " +
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; " +
  "font-src 'self' https://fonts.gstatic.com; " +
  "frame-ancestors 'none'; base-uri 'self'; form-action 'self'";

const directive = (csp: string, name: string) =>
  csp.split("; ").find((part) => part.startsWith(`${name} `));

describe("Content-Security-Policy", () => {
  it("is unchanged when Turnstile is off", () => {
    expect(buildContentSecurityPolicy({ turnstile: false })).toBe(CURRENT_POLICY);
  });

  it("allows the Turnstile script and frame when it is on", () => {
    const csp = buildContentSecurityPolicy({ turnstile: true });
    expect(directive(csp, "script-src")).toContain("https://challenges.cloudflare.com");
    expect(directive(csp, "frame-src")).toBe("frame-src https://challenges.cloudflare.com");
  });
});
