// Checks the built HTML of every page (run after `npm run build`).
import fs from "node:fs";
import path from "node:path";

const APP_DIR = path.join(process.cwd(), ".next", "server", "app");

const ROUTES = [
  { route: "/", file: "index.html" },
  { route: "/services", file: "services.html" },
  { route: "/packages", file: "packages.html" },
  { route: "/how-we-work", file: "how-we-work.html" },
  { route: "/contact", file: "contact.html" },
  { route: "/privacy-policy", file: "privacy-policy.html" },
];

const FOOTER_LINKS = ["/services", "/packages", "/how-we-work", "/contact", "/privacy-policy"];

const problems = [];
const report = (route, message) => problems.push(`${route}: ${message}`);

const pages = ROUTES.map(({ route, file }) => {
  const fullPath = path.join(APP_DIR, file);
  return { route, html: fs.existsSync(fullPath) ? fs.readFileSync(fullPath, "utf8") : null };
});

if (pages.every((page) => page.html === null)) {
  console.error("No built pages found in .next/server/app. Run npm run build first.");
  process.exit(1);
}

for (const { route, html } of pages) {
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
}

if (problems.length > 0) {
  for (const problem of problems) console.error(problem);
  console.error(`check:html failed with ${problems.length} problem(s).`);
  process.exit(1);
}

console.log(`check:html passed for ${pages.length} routes.`);
