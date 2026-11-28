import { cx } from "./cx";

const sheet = "rounded-ui border border-rule bg-paper";

/** A sheet of paper; `stacked` shows a second sheet 6px behind it. */
export function Sheet({
  children,
  stacked = false,
  className,
}: {
  children: React.ReactNode;
  stacked?: boolean;
  className?: string;
}): React.JSX.Element {
  return (
    <div className={cx("relative", stacked && "mr-1.5 mb-1.5", className)}>
      {stacked && (
        <div aria-hidden="true" className={cx(sheet, "absolute inset-0 translate-x-1.5 translate-y-1.5")} />
      )}
      <div className={cx(sheet, "relative")}>{children}</div>
    </div>
  );
}
