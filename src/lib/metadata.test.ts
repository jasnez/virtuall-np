import { TITLE_SUFFIX, buildPageMetadata, fullTitle } from "./metadata";

it("adds the brand suffix once and repeats the title in social tags", () => {
  const meta = buildPageMetadata({ title: "Blog Writing Services", description: "d", path: "/services" });

  expect(meta.title).toBe("Blog Writing Services | VirtuALL NP");
  expect(meta.alternates?.canonical).toBe("https://www.virtuall-np.com/services");
  expect(meta.openGraph).toMatchObject({
    title: "Blog Writing Services | VirtuALL NP",
    description: "d",
    url: "https://www.virtuall-np.com/services",
    siteName: "VirtuALL NP",
    type: "website",
  });
  expect(meta.twitter).toMatchObject({
    card: "summary_large_image",
    title: "Blog Writing Services | VirtuALL NP",
    images: ["/opengraph-image"],
  });
});

it("uses the bare site URL as the canonical of the home page", () => {
  expect(buildPageMetadata({ title: "t", description: "d", path: "/" }).alternates?.canonical).toBe(
    "https://www.virtuall-np.com",
  );
});

it("fullTitle appends the suffix", () => {
  expect(TITLE_SUFFIX).toBe(" | VirtuALL NP");
  expect(fullTitle("Pricing")).toBe("Pricing | VirtuALL NP");
});
