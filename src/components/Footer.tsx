import Link from "next/link";

import chrome from "@/content/site-chrome.json";
import siteConfig from "@/content/site-config.json";
import { Container } from "@/components/primitives/Container";
import { CookieSettingsButton } from "./CookieSettingsButton";

const linkClass =
  "inline-flex min-h-12 items-center text-on-dark-muted underline-offset-4 hover:text-paper hover:underline";

export function Footer(): React.JSX.Element {
  const { email, phone, address } = siteConfig.contact;
  const addressLine = `${address.street}, ${address.zip} ${address.city}, ${address.country}`;
  const links = [
    { label: chrome.homeLabel, href: "/" },
    ...chrome.nav,
    { label: chrome.footer.privacyLabel, href: "/privacy-policy" },
  ];

  return (
    <footer data-testid="site-footer" className="bg-ink py-16 text-paper">
      <Container className="grid gap-10 md:grid-cols-3">
        <div>
          <p className="font-serif text-h3 font-semibold">{siteConfig.siteName}</p>
          <p className="mt-3 max-w-prose text-ui-sm text-on-dark-muted">{chrome.footer.description}</p>
        </div>

        <div>
          <h2 className="text-ui font-semibold">
            {chrome.footer.linksHeading}
          </h2>
          <nav aria-label="Footer" className="mt-2">
            <ul className="text-ui-sm">
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <CookieSettingsButton className={`${linkClass} cursor-pointer`} />
              </li>
            </ul>
          </nav>
        </div>

        <div>
          <h2 className="text-ui font-semibold">{chrome.footer.contactHeading}</h2>
          <ul className="mt-2 text-ui-sm">
            <li>
              <a className={linkClass} href={`mailto:${email}`}>
                {email}
              </a>
            </li>
            <li>
              <a className={linkClass} href={`tel:${phone.replace(/\s+/g, "")}`}>
                {phone}
              </a>
            </li>
            <li className="py-3 text-on-dark-muted">{addressLine}</li>
          </ul>
        </div>
      </Container>

      <Container className="mt-12 border-t border-on-dark-muted/30 pt-6">
        <p className="text-meta text-on-dark-muted">
          {"\u00A9"} {new Date().getFullYear()} {siteConfig.siteName}. {chrome.footer.rights}
        </p>
      </Container>
    </footer>
  );
}
