import React from "react";
import { render, screen, within } from "@testing-library/react";

jest.mock("next/link", () => {
  const React = jest.requireActual<typeof import("react")>("react");
  return {
    __esModule: true,
    default: React.forwardRef(
      ({ href, children, ...props }: any, ref: any) => (
        <a ref={ref} href={href} {...props}>
          {children}
        </a>
      ),
    ),
  };
});

import siteConfig from "@/content/site-config.json";
import { Footer } from "./Footer";

describe("Footer", () => {
  it("links to every page from server-rendered markup", () => {
    render(<Footer />);
    expect(screen.getByTestId("site-footer")).toBeInTheDocument();
    const nav = screen.getByRole("navigation", { name: "Footer" });
    const hrefs = within(nav).getAllByRole("link").map((link) => link.getAttribute("href"));
    expect(hrefs).toEqual(["/", "/services", "/packages", "/how-we-work", "/contact", "/privacy-policy"]);
    expect(within(nav).getByRole("link", { name: "Pricing" })).toBeInTheDocument();
  });

  it("shows the footer copy from the brief and the contact details", () => {
    render(<Footer />);
    expect(screen.getByText(/Human-written blog articles for agencies and brands/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: siteConfig.contact.email })).toHaveAttribute(
      "href",
      `mailto:${siteConfig.contact.email}`,
    );
    expect(screen.getByRole("link", { name: siteConfig.contact.phone })).toHaveAttribute(
      "href",
      `tel:${siteConfig.contact.phone.replace(/\s/g, "")}`,
    );
    expect(screen.getByText(new RegExp(`${new Date().getFullYear()} VirtuALL NP`))).toBeInTheDocument();
  });

  it("offers cookie settings only when analytics is configured", () => {
    const { unmount } = render(<Footer />);
    expect(screen.queryByRole("button", { name: "Cookie settings" })).toBeNull();
    unmount();
    process.env.NEXT_PUBLIC_GA_ID = "G-TEST123";
    render(<Footer />);
    expect(screen.getByRole("button", { name: "Cookie settings" })).toBeInTheDocument();
    delete process.env.NEXT_PUBLIC_GA_ID;
  });
});
