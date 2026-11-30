import { Container } from "./Container";
import { cx } from "./cx";

export function Section({
  children,
  tone = "paper",
  rule = false,
  labelledBy,
  id,
  className,
  "data-testid": testId,
}: {
  children: React.ReactNode;
  tone?: "paper" | "alt";
  rule?: boolean;
  labelledBy?: string;
  id?: string;
  className?: string;
  "data-testid"?: string;
}): React.JSX.Element {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      data-testid={testId}
      className={cx(
        "py-section",
        tone === "alt" ? "bg-paper-alt" : "bg-paper",
        rule && "border-t border-rule",
        className,
      )}
    >
      <Container>{children}</Container>
    </section>
  );
}
