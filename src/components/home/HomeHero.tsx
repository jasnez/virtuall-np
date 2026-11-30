import homepage from "@/content/homepage.json";
import { Button } from "@/components/primitives/Button";
import { Heading } from "@/components/primitives/Heading";
import { Prose } from "@/components/primitives/Prose";
import { Section } from "@/components/primitives/Section";
import { Sheet } from "@/components/primitives/Sheet";
import { RateCard } from "@/components/offer/RateCard";
import { contactHref, offer, rateCardRows } from "@/lib/offer";

export function HomeHero(): React.JSX.Element {
  const { hero } = homepage;
  return (
    <Section tone="alt" labelledBy="hero-heading" data-testid="hero">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-8">
        <div className="lg:col-span-7">
          <Heading level={1} size="display" id="hero-heading">
            {hero.heading}
          </Heading>
          <Prose lead className="mt-6">
            <p>{hero.body}</p>
          </Prose>
          <div className="mt-8 flex flex-col gap-3 lg:flex-row">
            <Button href={offer.retainer.href} className="w-full lg:w-auto">
              {offer.retainer.cta}
            </Button>
            <Button variant="secondary" href={contactHref("agency-trial")} className="w-full lg:w-auto">
              {offer.trial.cta}
            </Button>
          </div>
        </div>
        <div className="lg:col-span-5">
          <Sheet stacked>
            <RateCard
              title={offer.rateCard.title}
              note={offer.rateCard.note}
              rows={rateCardRows()}
              footnote={offer.rateCard.footnote}
            />
          </Sheet>
        </div>
      </div>
    </Section>
  );
}
