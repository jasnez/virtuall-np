import sitemap from "./sitemap";

describe("sitemap", () => {
  it("lists the six canonical URLs with their priorities", () => {
    const byUrl = new Map(sitemap().map((entry) => [entry.url, entry]));

    expect([...byUrl.keys()]).toEqual([
      "https://www.virtuall-np.com",
      "https://www.virtuall-np.com/services",
      "https://www.virtuall-np.com/packages",
      "https://www.virtuall-np.com/how-we-work",
      "https://www.virtuall-np.com/contact",
      "https://www.virtuall-np.com/privacy-policy",
    ]);
    expect([...byUrl.values()].map((entry) => entry.priority)).toEqual([1.0, 0.9, 0.8, 0.8, 0.7, 0.3]);
  });

  it("does not claim a modification date it does not track", () => {
    for (const entry of sitemap()) {
      expect(entry).not.toHaveProperty("lastModified");
      expect(entry.changeFrequency).toBe("monthly");
    }
  });
});
