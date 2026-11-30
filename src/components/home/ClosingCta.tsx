import homepage from "@/content/homepage.json";
import { Button } from "@/components/primitives/Button";
import { Heading } from "@/components/primitives/Heading";
import { Prose } from "@/components/primitives/Prose";
import { Section } from "@/components/primitives/Section";
import { contactHref, offer } from "@/lib/offer";

export function ClosingCta(): React.JSX.Element {
  const copy = homepage.closing;
  return (
    <Section labelledBy="closing-heading">
      <Heading level={2} id="closing-heading">
        {copy.heading}
      </Heading>
      <Prose lead className="mt-4">
        <p>{copy.body}</p>
      </Prose>
      <div className="mt-8">
        <Button href={contactHref("agency-trial")}>{offer.trial.cta}</Button>
      </div>
    </Section>
  );
}
