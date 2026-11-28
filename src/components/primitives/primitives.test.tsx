import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { Button } from "./Button";
import { Heading } from "./Heading";
import { Section } from "./Section";

it("Button renders a link when href is given and a button otherwise", () => {
  render(<><Button href="/packages">Plans</Button><Button>Send</Button></>);
  expect(screen.getByRole("link", { name: "Plans" })).toHaveAttribute("href", "/packages");
  expect(screen.getByRole("button", { name: "Send" })).toHaveAttribute("type", "button");
});

it("a disabled link is not focusable and ignores clicks", async () => {
  const onClick = jest.fn();
  render(<Button href="/x" disabled onClick={onClick}>Off</Button>);
  const link = screen.getByRole("link", { name: "Off" });
  expect(link).toHaveAttribute("aria-disabled", "true");
  expect(link).toHaveAttribute("tabindex", "-1");
  await userEvent.click(link);
  expect(onClick).not.toHaveBeenCalled();
});

it("Heading level sets the element and size does not change it", () => {
  render(<Heading level={2} size="display">Title</Heading>);
  expect(screen.getByRole("heading", { level: 2, name: "Title" })).toBeInTheDocument();
});

it("Section is a region named by its heading", () => {
  render(<Section labelledBy="s1"><Heading level={2} id="s1">Rates</Heading></Section>);
  expect(screen.getByRole("region", { name: "Rates" })).toBeInTheDocument();
});
