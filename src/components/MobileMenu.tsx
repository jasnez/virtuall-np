"use client";

import Link from "next/link";
import React from "react";
import { X } from "lucide-react";

import chrome from "@/content/site-chrome.json";
import { Button } from "@/components/primitives/Button";
import { cx } from "@/components/primitives/cx";
import { isCurrent } from "./nav";

export function MobileMenu({
  dialogRef,
  pathname,
}: {
  dialogRef: React.RefObject<HTMLDialogElement | null>;
  pathname: string;
}): React.JSX.Element {
  const close = () => dialogRef.current?.close();

  // A route change (e.g. browser back) closes the menu.
  React.useEffect(() => {
    if (dialogRef.current?.open) dialogRef.current.close();
  }, [pathname, dialogRef]);

  const items = [{ label: chrome.homeLabel, href: "/" }, ...chrome.nav];

  return (
    <dialog
      id="mobile-menu"
      ref={dialogRef}
      aria-label={chrome.menu.title}
      className="m-0 h-full max-h-none w-full max-w-none bg-paper p-0 text-ink"
    >
      <div className="flex min-h-full flex-col gap-6 px-4 py-4 sm:px-5 md:px-6">
        <div className="flex justify-end">
          <button
            type="button"
            aria-label={chrome.menu.close}
            onClick={close}
            className="inline-flex size-12 items-center justify-center rounded-ui text-ink hover:bg-paper-alt"
          >
            <X aria-hidden="true" className="size-6" />
          </button>
        </div>
        <nav aria-label="Mobile">
          <ul className="flex flex-col">
            {items.map((item) => {
              const current = isCurrent(pathname, item.href);
              return (
                <li key={item.href} className="border-b border-rule">
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={current ? "page" : undefined}
                    className={cx(
                      "flex min-h-12 items-center py-2 font-serif text-h3 font-semibold",
                      current ? "text-ink underline decoration-2 underline-offset-8" : "text-ink hover:text-teal",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <Button href={chrome.headerCta.href} onClick={close} className="w-full">
          {chrome.headerCta.label}
        </Button>
      </div>
    </dialog>
  );
}
