// Checks the built HTML of every page (run after `npm run build`).
import fs from "node:fs";
import path from "node:path";

const APP_DIR = path.join(process.cwd(), ".next", "server", "app");

const ROUTES = [
  { route: "/", file: "index.html", metadataKey: "home" },
  { route: "/services", file: "services.html", metadataKey: "services" },
  { route: "/packages", file: "packages.html", metadataKey: "pricing" },
  { route: "/how-we-work", file: "how-we-work.html", metadataKey: "process" },
  { route: "/contact", file: "contact.html", metadataKey: "contact" },
  { route: "/privacy-policy", file: "privacy-policy.html", metadataKey: "privacy" },
];

const SITE_NAME = "VirtuALL NP";
const pageMetadata = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), "src", "content", "metadata.json"), "utf8"),
);

const decodeEntities = (value) =>
  value
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");

const metaContent = (html, attribute, name) => {
  const tag = html.match(new RegExp(`<meta[^>]*${attribute}="${name}"[^>]*>`, "i"))?.[0];
  const content = tag?.match(/content="([^"]*)"/i)?.[1];
  return content === undefined ? null : decodeEntities(content);
};

const FOOTER_LINKS = ["/services", "/packages", "/how-we-work", "/contact", "/privacy-policy"];

const problems = [];
const report = (route, message) => problems.push(`${route}: ${message}`);

const pages = ROUTES.map(({ route, file, metadataKey }) => {
  const fullPath = path.join(APP_DIR, file);
  return { route, metadataKey, html: fs.existsSync(fullPath) ? fs.readFileSync(fullPath, "utf8") : null };
});

if (pages.every((page) => page.html === null)) {
  console.error("No built pages found in .next/server/app. Run npm run build first.");
  process.exit(1);
}

for (const { route, metadataKey, html } of pages) {
  // 1. The page was built.
  if (html === null) {
    report(route, "built HTML file is missing");
    continue;
  }

  // 2. Every destination is reachable without JavaScript, through the footer.
  const footer = html.match(/<footer\b[\s\S]*?<\/footer>/i)?.[0];
  if (!footer) {
    report(route, "no <footer> element");
  } else {
    for (const href of FOOTER_LINKS) {
      if (!footer.includes(`href="${href}"`)) report(route, `footer has no link to ${href}`);
    }
  }

  // 3. No preconnect hints.
  if (/rel="preconnect"/i.test(html)) report(route, 'has a rel="preconnect" link');

  // 4. One title suffix, and the same title in the social tags.
  const entry = pageMetadata[metadataKey];
  if (!entry?.title) {
    report(route, `metadata.json has no title for "${metadataKey}"`);
  } else {
    const expected = `${entry.title} | ${SITE_NAME}`;
    const rawTitle = html.match(/<title>([^<]*)<\/title>/i)?.[1];
    const title = rawTitle === undefined ? null : decodeEntities(rawTitle);
    if (title !== expected) report(route, `<title> is "${title}", expected "${expected}"`);

    const ogTitle = metaContent(html, "property", "og:title");
    if (ogTitle !== expected) report(route, `og:title is "${ogTitle}", expected "${expected}"`);

    const twitterTitle = metaContent(html, "name", "twitter:title");
    if (twitterTitle !== expected) report(route, `twitter:title is "${twitterTitle}", expected "${expected}"`);
  }

  const siteName = metaContent(html, "property", "og:site_name");
  if (siteName !== SITE_NAME) report(route, `og:site_name is "${siteName}", expected "${SITE_NAME}"`);
}

if (problems.length > 0) {
  for (const problem of problems) console.error(problem);
  console.error(`check:html failed with ${problems.length} problem(s).`);
  process.exit(1);
}

console.log(`check:html passed for ${pages.length} routes.`);
