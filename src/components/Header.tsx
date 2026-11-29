"use client";

import Link from "next/link";
import React from "react";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";

import chrome from "@/content/site-chrome.json";
import siteConfig from "@/content/site-config.json";
import { Button } from "@/components/primitives/Button";
import { Container } from "@/components/primitives/Container";
import { cx } from "@/components/primitives/cx";
import { MobileMenu } from "./MobileMenu";
import { isCurrent } from "./nav";

export function Header(): React.JSX.Element {
  const pathname = usePathname() ?? "/";
  const dialogRef = React.useRef<HTMLDialogElement>(null);

  return (
    <header data-testid="site-header" className="sticky top-0 z-40 border-b border-rule bg-paper">
      {/* min height, not a fixed one: enlarged text may wrap onto a second row. */}
      <Container className="flex min-h-18 flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3">
        <Link href="/" className="font-serif text-h3 font-semibold text-ink">
          {siteConfig.siteName}
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-1">
            {chrome.nav.map((item) => {
              const current = isCurrent(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={current ? "page" : undefined}
                    className={cx(
                      "inline-flex min-h-12 items-center border-b-2 text-ui-sm font-medium transition-colors duration-150",
                      current ? "border-ink text-ink" : "border-transparent text-muted hover:text-ink",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden lg:block">
          <Button href={chrome.headerCta.href}>{chrome.headerCta.label}</Button>
        </div>

        <button
          type="button"
          aria-label={chrome.menu.open}
          aria-haspopup="dialog"
          aria-controls="mobile-menu"
          onClick={() => dialogRef.current?.showModal()}
          className="inline-flex size-12 items-center justify-center rounded-ui text-ink hover:bg-paper-alt lg:hidden"
        >
          <Menu aria-hidden="true" className="size-6" />
        </button>
      </Container>
      <MobileMenu dialogRef={dialogRef} pathname={pathname} />
    </header>
  );
}
