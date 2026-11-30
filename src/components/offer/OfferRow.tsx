import { Button } from "@/components/primitives/Button";
import { Heading } from "@/components/primitives/Heading";
import { Prose } from "@/components/primitives/Prose";

export function OfferRow({
  id,
  name,
  headingLevel,
  children,
  cta,
}: {
  id?: string;
  name: string;
  headingLevel: 2 | 3;
  children: React.ReactNode;
  cta: { label: string; href: string };
}): React.JSX.Element {
  return (
    <div id={id} className="grid gap-4 border-t border-rule py-8 md:grid-cols-12 md:gap-8">
      <Heading level={headingLevel} size="h3" className="md:col-span-4">
        {name}
      </Heading>
      <div className="flex flex-col items-start gap-4 md:col-span-8">
        <Prose>{children}</Prose>
        <Button variant="secondary" href={cta.href}>
          {cta.label}
        </Button>
      </div>
    </div>
  );
}
