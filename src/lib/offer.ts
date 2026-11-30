import { z } from "zod";

import offerJson from "@/content/offer.json";

export const SERVICE_IDS = ["agency-retainer", "agency-trial", "standalone-article", "other"] as const;
export type ServiceId = (typeof SERVICE_IDS)[number];

export const PLAN_VOLUMES = [10000, 15000, 20000] as const;
export type PlanVolume = (typeof PLAN_VOLUMES)[number];

const text = z.string().min(1);
const price = z.number().positive();

export const OfferSchema = z.object({
  rateCard: z.object({ title: text, note: text, footnote: text }),
  perWord: z.object({ label: text, amount: price, display: text }),
  plans: z
    .array(
      z.object({
        volume: z.number().int().positive(),
        label: text,
        monthlyPrice: price,
        display: text,
        recommendedLabel: text.optional(),
        subjectToAvailability: z.boolean().optional(),
      }),
    )
    .min(1),
  retainer: z.object({ name: text, cta: text, href: text }),
  trial: z.object({
    name: text,
    rateCardLabel: text,
    price,
    maxWords: z.number().int().positive(),
    display: text,
    cta: text,
  }),
  standalone: z.object({ name: text, rateCardLabel: text, fromPrice: price, display: text, cta: text }),
});

export type Offer = z.infer<typeof OfferSchema>;

/** The offer from offer.json; a file that does not match the schema fails the import. */
export const offer: Offer = OfferSchema.parse(offerJson);

/** 0.1 -> "US$0.10", 125 -> "US$125", 1000 -> "US$1,000". */
export function formatUsd(amount: number): string {
  const digits = Number.isInteger(amount) ? 0 : 2;
  const number = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(amount);
  return `US$${number}`;
}

/** 10000 -> "10,000". */
export function formatWords(count: number): string {
  return new Intl.NumberFormat("en-US").format(count);
}

/** Enquiry link; the volume is kept only for monthly retainers. */
export function contactHref(service: ServiceId, volume?: PlanVolume): string {
  const params = new URLSearchParams({ service });
  if (service === "agency-retainer" && volume !== undefined) params.set("volume", String(volume));
  return `/contact?${params.toString()}`;
}

export type RateCardRow = { label: string; value: string; marker?: string; footnoteRef?: boolean };

export function rateCardRows(): RateCardRow[] {
  return [
    { label: offer.perWord.label, value: offer.perWord.display },
    ...offer.plans.map((plan) => ({
      label: plan.label,
      value: plan.display,
      ...(plan.recommendedLabel ? { marker: plan.recommendedLabel } : {}),
      ...(plan.subjectToAvailability ? { footnoteRef: true } : {}),
    })),
    { label: offer.trial.rateCardLabel, value: offer.trial.display },
    { label: offer.standalone.rateCardLabel, value: offer.standalone.display },
  ];
}
