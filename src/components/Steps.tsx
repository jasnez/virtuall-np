import { cx } from "@/components/primitives/cx";

export function Steps({
  steps,
  variant,
}: {
  steps: Array<{ step: number; title: string; description: string }>;
  variant: "full" | "compact";
}): React.JSX.Element {
  return (
    <ol
      className={cx(
        "list-decimal pl-6 marker:font-sans marker:text-muted",
        variant === "full" ? "space-y-6" : "space-y-3",
      )}
    >
      {steps.map((step) => (
        <li key={step.step} className="pl-2">
          {variant === "full" ? (
            <>
              <p className="font-sans text-ui font-semibold text-ink">{step.title}</p>
              <p className="mt-1 font-serif text-prose text-ink">{step.description}</p>
            </>
          ) : (
            <span className="font-sans text-ui font-semibold text-ink">{step.title}</span>
          )}
        </li>
      ))}
    </ol>
  );
}
