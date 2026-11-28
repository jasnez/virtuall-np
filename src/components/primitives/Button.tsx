"use client";

import Link from "next/link";

import { cx } from "./cx";

export type ButtonVariant = "primary" | "secondary" | "inverse" | "link";

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-ui font-sans text-ui font-semibold transition-colors duration-150";

const variantClass: Record<ButtonVariant, string> = {
  // Transparent borders stay visible as a boundary in forced-colors mode.
  primary: "border border-transparent bg-teal px-6 text-paper hover:bg-teal-deep",
  secondary: "border border-ink bg-paper px-6 text-ink hover:bg-paper-alt",
  inverse: "border border-transparent bg-paper px-6 text-ink hover:bg-paper-alt",
  link: "text-teal underline underline-offset-4 hover:text-teal-deep",
};

const disabledClass = "cursor-not-allowed opacity-60";

export function Button({
  children,
  variant = "primary",
  href,
  type = "button",
  disabled = false,
  className,
  onClick,
  "aria-describedby": ariaDescribedBy,
}: {
  children: React.ReactNode;
  variant?: ButtonVariant;
  href?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLElement>;
  "aria-describedby"?: string;
}): React.JSX.Element {
  const classes = cx(base, variantClass[variant], disabled && disabledClass, className);

  if (href !== undefined) {
    return (
      <Link
        href={href}
        className={classes}
        aria-describedby={ariaDescribedBy}
        aria-disabled={disabled ? "true" : undefined}
        tabIndex={disabled ? -1 : undefined}
        onClick={(event) => {
          if (disabled) {
            event.preventDefault();
            return;
          }
          onClick?.(event);
        }}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled}
      aria-describedby={ariaDescribedBy}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
