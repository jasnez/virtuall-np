import { render } from "@testing-library/react";

import siteConfig from "@/content/site-config.json";
import services from "@/content/services.json";

import StructuredData from "./StructuredData";
import { generateJsonLd } from "@/lib/structuredData";

describe("StructuredData (JSON-LD)", () => {
  it("home: one Organization node and one WebSite node", () => {
    const graph = generateJsonLd("home")["@graph"] as any[];

    expect(graph.map((node) => node["@type"])).toEqual(["Organization", "WebSite"]);

    const org = graph[0];
    expect(org["@id"]).toBe("https://www.virtuall-np.com#organization");
    expect(org.name).toBe("VirtuALL NP");
    expect(org.contactPoint.email).toBe(siteConfig.contact.email);
    expect(org.address.addressLocality).toBe("Novi Pazar");
    expect(org.address.addressCountry).toBe("RS");
    for (const key of ["logo", "sameAs", "openingHours"]) {
      expect(org).not.toHaveProperty(key);
    }
    expect(graph[1].publisher).toEqual({ "@id": "https://www.virtuall-np.com#organization" });
  });

  it("home: StructuredData injects script into document.head", () => {
    render(<StructuredData page="home" />);

    const script = document.querySelector(
      'script[type="application/ld+json"]',
    );
    expect(script).toBeTruthy();

    const parsed = JSON.parse(script?.textContent ?? "{}");
    expect(parsed["@context"]).toBe("https://schema.org");
    expect(parsed["@graph"].length).toBeGreaterThan(0);
  });

  it("services: one Service per entry, without areaServed", () => {
    const graph = generateJsonLd("services")["@graph"] as any[];

    expect(graph).toHaveLength(services.length);
    for (const node of graph) {
      expect(node["@type"]).toBe("Service");
      expect(node.url).toContain(`${siteConfig.url}/services#`);
      expect(node).not.toHaveProperty("areaServed");
      expect(node.provider["@id"]).toBe("https://www.virtuall-np.com#organization");
    }

    expect(graph[0].name).toBe(services[0].title);
    expect(graph[0].description).toBe(services[0].fullDescription);
  });
});
