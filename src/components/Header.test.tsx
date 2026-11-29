import React from "react";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

const mockUsePathname = jest.fn<string, []>();

jest.mock("next/navigation", () => ({
  __esModule: true,
  usePathname: () => mockUsePathname(),
}));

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

jest.mock("lucide-react", () => ({
  __esModule: true,
  Menu: (props: any) => <svg data-testid="icon-menu" {...props} />,
  X: (props: any) => <svg data-testid="icon-x" {...props} />,
}));

import { Header } from "./Header";

const mockPathname = (pathname: string) => mockUsePathname.mockReturnValue(pathname);

// jsdom 26 has no showModal() or close().
beforeAll(() => {
  HTMLDialogElement.prototype.showModal = jest.fn(function (this: HTMLDialogElement) {
    this.open = true;
  });
  HTMLDialogElement.prototype.close = jest.fn(function (this: HTMLDialogElement) {
    this.open = false;
    this.dispatchEvent(new Event("close"));
  });
});

beforeEach(() => {
  jest.clearAllMocks();
});

it("desktop navigation has four links and no Home", () => {
  mockPathname("/");
  render(<Header />);
  const nav = screen.getByRole("navigation", { name: "Main" });
  const links = within(nav).getAllByRole("link");
  expect(links.map((link) => link.textContent)).toEqual(["Services", "Pricing", "How We Work", "Contact"]);
  expect(within(nav).getByRole("link", { name: "Pricing" })).toHaveAttribute("href", "/packages");
});

it("the logo is the site name and leads home", () => {
  mockPathname("/services");
  render(<Header />);
  expect(screen.getByTestId("site-header")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "VirtuALL NP" })).toHaveAttribute("href", "/");
});

it("header button opens the contact form with the trial selected", () => {
  mockPathname("/");
  render(<Header />);
  expect(screen.getAllByRole("link", { name: "Request a paid trial" })[0]).toHaveAttribute(
    "href",
    "/contact?service=agency-trial",
  );
});

it("marks the current page", () => {
  mockPathname("/packages");
  render(<Header />);
  const nav = screen.getByRole("navigation", { name: "Main" });
  expect(within(nav).getByRole("link", { name: "Pricing" })).toHaveAttribute("aria-current", "page");
  expect(within(nav).getByRole("link", { name: "Services" })).not.toHaveAttribute("aria-current");
});

it("the menu button opens a dialog that lists every destination", async () => {
  mockPathname("/");
  render(<Header />);
  const trigger = screen.getByRole("button", { name: "Open menu" });
  expect(trigger).toHaveAttribute("aria-haspopup", "dialog");
  expect(trigger).toHaveAttribute("aria-controls", "mobile-menu");
  await userEvent.click(trigger);
  expect(HTMLDialogElement.prototype.showModal).toHaveBeenCalledTimes(1);
  const menu = screen.getByRole("navigation", { name: "Mobile" });
  expect(within(menu).getAllByRole("link").map((link) => link.textContent)).toEqual([
    "Home", "Services", "Pricing", "How We Work", "Contact",
  ]);
});

it("choosing a destination closes the dialog", async () => {
  mockPathname("/");
  render(<Header />);
  await userEvent.click(screen.getByRole("button", { name: "Open menu" }));
  await userEvent.click(within(screen.getByRole("navigation", { name: "Mobile" })).getByRole("link", { name: "Services" }));
  expect(HTMLDialogElement.prototype.close).toHaveBeenCalled();
});
