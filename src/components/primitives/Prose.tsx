import { cx } from "./cx";

export function Prose({
  children,
  lead = false,
  className,
}: {
  children: React.ReactNode;
  lead?: boolean;
  className?: string;
}): React.JSX.Element {
  return (
    <div
      className={cx(
        "font-serif font-normal",
        lead ? "max-w-lead text-lead md:text-lead-lg" : "max-w-prose text-prose",
        className,
      )}
    >
      {children}
    </div>
  );
}
