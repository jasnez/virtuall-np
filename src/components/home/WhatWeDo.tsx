import homepage from "@/content/homepage.json";
import { Heading } from "@/components/primitives/Heading";
import { Prose } from "@/components/primitives/Prose";
import { Section } from "@/components/primitives/Section";
import { OfferRow } from "@/components/offer/OfferRow";
import { contactHref, offer } from "@/lib/offer";

export function WhatWeDo(): React.JSX.Element {
  const copy = homepage.whatWeDo;
  return (
    <Section labelledBy="what-we-do-heading">
      <Heading level={2} id="what-we-do-heading">
        {copy.heading}
      </Heading>
      <Prose lead className="mt-4">
        <p>{copy.intro}</p>
      </Prose>
      <div className="mt-10">
        <OfferRow
          name={offer.retainer.name}
          headingLevel={3}
          cta={{ label: offer.retainer.cta, href: offer.retainer.href }}
        >
          <p>{copy.retainer}</p>
        </OfferRow>
        <OfferRow
          name={offer.trial.name}
          headingLevel={3}
          cta={{ label: offer.trial.cta, href: contactHref("agency-trial") }}
        >
          <p>{copy.trial}</p>
        </OfferRow>
        <OfferRow
          name={offer.standalone.name}
          headingLevel={3}
          cta={{ label: offer.standalone.cta, href: contactHref("standalone-article") }}
        >
          <p>{copy.standalone}</p>
        </OfferRow>
      </div>
    </Section>
  );
}
