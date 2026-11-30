import homepage from "@/content/homepage.json";
import processSteps from "@/content/process-steps.json";
import { Button } from "@/components/primitives/Button";
import { Heading } from "@/components/primitives/Heading";
import { Prose } from "@/components/primitives/Prose";
import { Section } from "@/components/primitives/Section";
import { Steps } from "@/components/Steps";

export function WhyWorkWithUs(): React.JSX.Element {
  const copy = homepage.whyWorkWithUs;
  return (
    <Section tone="alt" labelledBy="why-work-heading">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <Heading level={2} id="why-work-heading">
            {copy.heading}
          </Heading>
          <Prose lead className="mt-4">
            <p>{copy.intro}</p>
          </Prose>
          <Button variant="link" href="/how-we-work" className="mt-4">
            {copy.processLinkLabel}
          </Button>
        </div>
        <div className="lg:col-span-5">
          <Steps steps={processSteps} variant="compact" />
        </div>
      </div>
    </Section>
  );
}
