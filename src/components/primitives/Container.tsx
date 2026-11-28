import { PAGE_CONTAINER_X } from "@/lib/page-layout";

import { cx } from "./cx";

export function Container({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}): React.JSX.Element {
  return <div className={cx(PAGE_CONTAINER_X, className)}>{children}</div>;
}
