import homepage from "@/content/homepage.json";
import { Heading } from "@/components/primitives/Heading";
import { Section } from "@/components/primitives/Section";

export function WhyTeamsChoose(): React.JSX.Element {
  const copy = homepage.whyTeamsChoose;
  return (
    <Section rule labelledBy="why-teams-heading">
      <Heading level={2} id="why-teams-heading">
        {copy.heading}
      </Heading>
      <div className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-2">
        {copy.items.map((item) => (
          <div key={item.title}>
            <Heading level={3}>{item.title}</Heading>
            <p className="mt-2 max-w-prose font-serif text-prose text-ink">{item.description}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
