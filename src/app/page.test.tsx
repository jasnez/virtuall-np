import { render, screen, within } from "@testing-library/react";

import metadataJson from "@/content/metadata.json";
import Page, { metadata } from "./page";

describe("Home page", () => {
  it("exports the full title and description", () => {
    expect(metadata.title).toBe(`${metadataJson.home.title} | VirtuALL NP`);
    expect(metadata.description).toBe(metadataJson.home.description);
  });

  it("has one h1 with the heading from the brief", () => {
    render(<Page />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(
      screen.getByRole("heading", { level: 1, name: "Human-written blog content for agencies" }),
    ).toBeInTheDocument();
  });

  it("sends every call to action to the route the brief names", () => {
    render(<Page />);
    const hrefs = (name: string) =>
      screen.getAllByRole("link", { name }).map((link) => link.getAttribute("href"));

    expect(hrefs("View monthly plans")).toEqual(["/packages#agency-retainers", "/packages#agency-retainers"]);
    expect(hrefs("Request a paid trial")).toEqual([
      "/contact?service=agency-trial",
      "/contact?service=agency-trial",
      "/contact?service=agency-trial",
    ]);
    expect(hrefs("Request an article quote")).toEqual(["/contact?service=standalone-article"]);
    expect(hrefs("How We Work")).toEqual(["/how-we-work"]);
  });

  it("shows the rate card with the scope of the per-word rate", () => {
    render(<Page />);
    const table = screen.getByRole("table", { name: /Rates/ });

    const row = (label: string) => within(table).getByRole("rowheader", { name: new RegExp(label) }).closest("tr")!;
    expect(within(row("Monthly plans, per word")).getByRole("cell")).toHaveTextContent("US$0.10");
    expect(row("15,000 words per month")).toHaveTextContent("Recommended for a recurring queue");
    expect(within(row("20,000 words per month")).getByRole("cell")).toHaveTextContent("US$2,000*");
    expect(within(row("Standalone Briefed Article")).getByRole("cell")).toHaveTextContent("From US$150");
    expect(screen.getByText("* Subject to availability.")).toBeInTheDocument();
    expect(table).toHaveTextContent("All prices are in US dollars.");
  });

  it("orders the sections and the process steps as designed", () => {
    render(<Page />);
    expect(screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent)).toEqual([
      "What We Do",
      "Why teams choose VirtuALL NP",
      "Why Work With Us",
      "Want to try us on one brief?",
    ]);
    expect(screen.getAllByRole("listitem").map((item) => item.textContent)).toEqual([
      "Brief and schedule", "Focused research", "Writing", "Editing", "Delivery & Revisions",
    ]);
  });

  it("does not publish the proof line before it is confirmed", () => {
    render(<Page />);
    expect(screen.queryByText(/seven million/)).toBeNull();
  });
});
