import { expect, test, type Locator, type Page } from "@playwright/test";

type Box = { x: number; y: number; width: number; height: number };

const noHorizontalScroll = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);

/** Bounding boxes of the visible links and buttons inside the locator. */
async function visibleBoxes(container: Locator): Promise<Box[]> {
  const items = container.locator("a, button");
  const boxes: Box[] = [];
  for (const item of await items.all()) {
    if (!(await item.isVisible())) continue;
    const box = await item.boundingBox();
    if (box && box.width > 0 && box.height > 0) boxes.push(box);
  }
  expect(boxes.length, "expected at least one visible link or button").toBeGreaterThan(0);
  return boxes;
}

function expectNoOverlap(boxes: Box[]) {
  for (let i = 0; i < boxes.length; i += 1) {
    for (let j = i + 1; j < boxes.length; j += 1) {
      const a = boxes[i];
      const b = boxes[j];
      const overlaps =
        a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;
      expect(overlaps, `boxes ${i} and ${j} overlap: ${JSON.stringify(a)} ${JSON.stringify(b)}`).toBe(false);
    }
  }
}

for (const width of [320, 375, 768, 1024, 1440]) {
  test(`home has no horizontal scroll at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    expect(await noHorizontalScroll(page)).toBe(true);
  });
}

for (const width of [768, 820, 1024, 1280]) {
  test(`header items do not overlap at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const boxes = await visibleBoxes(page.getByTestId("site-header"));
    expectNoOverlap(boxes);
    for (const box of boxes) expect(box.x + box.width).toBeLessThanOrEqual(width);
  });
}

test("mobile menu works from the keyboard", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  // The menu button needs hydrated JavaScript; without it the footer carries every link.
  await page.goto("/", { waitUntil: "networkidle" });
  const trigger = page.getByRole("button", { name: "Open menu" });
  await trigger.focus();
  await page.keyboard.press("Enter");
  const menu = page.locator("dialog#mobile-menu");
  await expect(menu).toBeVisible();

  for (let i = 0; i < 12; i += 1) {
    await page.keyboard.press("Tab");
    const inside = await page.evaluate(() => {
      const active = document.activeElement;
      const dialog = document.querySelector("dialog[open]");
      return active === document.body || Boolean(dialog?.contains(active));
    });
    expect(inside).toBe(true);
  }

  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("hero buttons lead where the brief says", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const hero = page.getByTestId("hero");
  await expect(hero.getByRole("link", { name: "View monthly plans" })).toHaveAttribute(
    "href",
    "/packages#agency-retainers",
  );
  await hero.getByRole("link", { name: "Request a paid trial" }).click();
  await expect(page).toHaveURL(/\/contact\?service=agency-trial$/);
});

test("header survives text enlarged to 200%", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  await page.addStyleTag({ content: "html { font-size: 200%; }" });
  expectNoOverlap(await visibleBoxes(page.getByTestId("site-header")));
  expect(await noHorizontalScroll(page)).toBe(true);
});

test("buttons keep a boundary in forced colors", async ({ page }) => {
  await page.emulateMedia({ forcedColors: "active" });
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  for (const name of ["View monthly plans", "Request a paid trial"]) {
    const border = await page.getByTestId("hero").getByRole("link", { name }).evaluate((el) => {
      const style = window.getComputedStyle(el);
      return { style: style.borderTopStyle, width: parseFloat(style.borderTopWidth) };
    });
    expect(border.style).toBe("solid");
    expect(border.width).toBeGreaterThanOrEqual(1);
  }
});

test("focus moving up the page is not hidden under the sticky header", async ({ page }) => {
  // WCAG 2.2 SC 2.4.11 Focus Not Obscured
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/", { waitUntil: "networkidle" });
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.locator("main a, main button").last().focus();

  for (let i = 0; i < 12; i += 1) {
    await page.keyboard.press("Shift+Tab");
    const position = await page.evaluate(() => {
      const active = document.activeElement;
      const main = document.querySelector("main");
      const header = document.querySelector('[data-testid="site-header"]');
      if (!active || !main?.contains(active) || !header) return null;
      return {
        label: (active.textContent ?? "").trim().slice(0, 40),
        top: active.getBoundingClientRect().top,
        headerBottom: header.getBoundingClientRect().bottom,
      };
    });
    if (position) {
      expect(position.top, `"${position.label}" is under the header`).toBeGreaterThanOrEqual(position.headerBottom);
    }
  }
});

test("checkpoint screenshots", async ({ page }) => {
  for (const [width, height] of [[1440, 900], [375, 812]] as const) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.screenshot({ path: `test-results/checkpoint/home-${width}.png`, fullPage: true });
  }
});
