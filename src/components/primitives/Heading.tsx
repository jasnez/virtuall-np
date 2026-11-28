import { cx } from "./cx";

export type HeadingLevel = 1 | 2 | 3;
export type HeadingSize = "display" | "h1" | "h2" | "h3";

const defaultSize: Record<HeadingLevel, HeadingSize> = { 1: "h1", 2: "h2", 3: "h3" };

const sizeClass: Record<HeadingSize, string> = {
  display: "text-display",
  h1: "text-h1",
  h2: "text-h2",
  h3: "text-h3",
};

export function Heading({
  level,
  size,
  id,
  className,
  children,
}: {
  level: HeadingLevel;
  size?: HeadingSize;
  id?: string;
  className?: string;
  children: React.ReactNode;
}): React.JSX.Element {
  const Tag = `h${level}` as const;
  return (
    <Tag
      id={id}
      className={cx(
        "font-serif font-semibold text-balance text-ink",
        sizeClass[size ?? defaultSize[level]],
        className,
      )}
    >
      {children}
    </Tag>
  );
}
