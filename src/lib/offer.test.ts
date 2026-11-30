import {
  OfferSchema,
  PLAN_VOLUMES,
  contactHref,
  formatUsd,
  formatWords,
  offer,
  rateCardRows,
} from "./offer";

it("formats prices the way the brief writes them", () => {
  expect(formatUsd(0.1)).toBe("US$0.10");
  expect(formatUsd(125)).toBe("US$125");
  expect(formatUsd(1000)).toBe("US$1,000");
});

it("formats word counts with a thousands separator", () => {
  expect(formatWords(10000)).toBe("10,000");
  expect(formatWords(1000)).toBe("1,000");
});

it("keeps every plan label and price in step with its numbers", () => {
  for (const plan of offer.plans) {
    expect(plan.monthlyPrice).toBeCloseTo(plan.volume * offer.perWord.amount, 6);
    expect(plan.label).toBe(`${formatWords(plan.volume)} words per month`);
    expect(plan.display).toBe(formatUsd(plan.monthlyPrice));
  }
  expect(offer.plans.map((plan) => plan.volume)).toEqual([...PLAN_VOLUMES]);
  expect(offer.perWord.display).toBe(formatUsd(offer.perWord.amount));
  expect(offer.trial.display).toBe(formatUsd(offer.trial.price));
  expect(offer.trial.rateCardLabel).toContain(formatWords(offer.trial.maxWords));
  expect(offer.standalone.display).toBe(`From ${formatUsd(offer.standalone.fromPrice)}`);
});

it("builds enquiry links and applies volume only to retainers", () => {
  expect(contactHref("agency-trial")).toBe("/contact?service=agency-trial");
  expect(contactHref("standalone-article")).toBe("/contact?service=standalone-article");
  expect(contactHref("agency-retainer", 15000)).toBe("/contact?service=agency-retainer&volume=15000");
  expect(contactHref("agency-trial", 15000)).toBe("/contact?service=agency-trial");
});

it("lists the rate card rows in the order of the design", () => {
  expect(rateCardRows()).toEqual([
    { label: "Monthly plans, per word", value: "US$0.10" },
    { label: "10,000 words per month", value: "US$1,000" },
    { label: "15,000 words per month", value: "US$1,500", marker: "Recommended for a recurring queue" },
    { label: "20,000 words per month", value: "US$2,000", footnoteRef: true },
    { label: "Paid Agency Trial, up to 1,000 words", value: "US$125" },
    { label: "Standalone Briefed Article", value: "From US$150" },
  ]);
});

it("rejects an offer file with a missing plan price", () => {
  const broken = { ...offer, plans: [{ volume: 10000, label: "x", display: "y" }] };
  expect(OfferSchema.safeParse(broken).success).toBe(false);
});
