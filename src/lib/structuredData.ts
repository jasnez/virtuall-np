import siteConfig from "@/content/site-config.json";
import services from "@/content/services.json";

export type StructuredDataPage = "home" | "services";

const schemaOrgContext = "https://schema.org";
const orgId = `${siteConfig.url}#organization`;

function buildPostalAddress() {
  const addr = siteConfig.contact.address;
  return {
    "@type": "PostalAddress",
    streetAddress: addr.street,
    addressLocality: addr.city,
    postalCode: addr.zip,
    addressCountry: addr.countryCode,
  };
}

function buildProviderOrg() {
  return {
    "@id": orgId,
    "@type": "Organization",
    name: siteConfig.siteName,
    url: siteConfig.url,
  };
}

export function generateJsonLd(page: StructuredDataPage) {
  if (page === "home") {
    const organization = {
      "@id": orgId,
      "@type": "Organization",
      name: siteConfig.siteName,
      url: siteConfig.url,
      contactPoint: {
        "@type": "ContactPoint",
        telephone: siteConfig.contact.phone,
        email: siteConfig.contact.email,
        contactType: "customer support",
      },
      address: buildPostalAddress(),
    };

    const website = {
      "@id": `${siteConfig.url}#website`,
      "@type": "WebSite",
      name: siteConfig.siteName,
      url: siteConfig.url,
      publisher: { "@id": orgId },
    };

    return {
      "@context": schemaOrgContext,
      "@graph": [organization, website],
    };
  }

  const graph = services.map((svc) => {
    const serviceUrl = `${siteConfig.url}/services#${svc.slug}`;
    return {
      "@id": serviceUrl,
      "@type": "Service",
      name: svc.title,
      serviceType: svc.title,
      description: svc.fullDescription,
      url: serviceUrl,
      provider: buildProviderOrg(),
    };
  });

  return {
    "@context": schemaOrgContext,
    "@graph": graph,
  };
}
