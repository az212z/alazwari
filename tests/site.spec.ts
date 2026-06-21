import { test, expect } from "@playwright/test";

test.describe("مكتب الأزوري للعقار — static site", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/index.html");
  });

  test("RTL document with Arabic title", async ({ page }) => {
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(page.locator("html")).toHaveAttribute("lang", "ar");
    await expect(page).toHaveTitle(/الأزوري/);
  });

  test("preloader hides", async ({ page }) => {
    const pl = page.locator("#preloader");
    await expect(pl).toBeHidden({ timeout: 3000 });
  });

  test("hero headline and primary CTA visible", async ({ page }) => {
    await expect(page.locator("h1.hero-title")).toBeVisible();
    await expect(page.locator(".hero-cta a.btn-primary")).toBeVisible();
  });

  test("real Google rating 4.8 present", async ({ page }) => {
    await expect(page.locator(".trust-rating")).toContainText("4.8");
    await expect(page.locator(".trust-rating")).toContainText("15");
  });

  test("six service cards render", async ({ page }) => {
    await expect(page.locator(".svc-card")).toHaveCount(6);
  });

  test("four property-type cards render", async ({ page }) => {
    await expect(page.locator(".type-card")).toHaveCount(4);
  });

  test("all images have alt + dimensions", async ({ page }) => {
    const imgs = page.locator("main img");
    const count = await imgs.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      const img = imgs.nth(i);
      await expect(img).toHaveAttribute("alt", /.+/);
      await expect(img).toHaveAttribute("width", /\d+/);
      await expect(img).toHaveAttribute("height", /\d+/);
    }
  });

  test("JSON-LD RealEstateAgent with aggregateRating", async ({ page }) => {
    const ld = await page.locator('script[type="application/ld+json"]').innerText();
    const data = JSON.parse(ld);
    expect(data["@type"]).toBe("RealEstateAgent");
    expect(data.aggregateRating.ratingValue).toBe("4.8");
    expect(data.aggregateRating.reviewCount).toBe("15");
  });

  test("WhatsApp FAB points to correct number", async ({ page }) => {
    await expect(page.locator(".fab-wa")).toHaveAttribute("href", /wa\.me\/966555905886/);
  });

  test("form validation blocks empty submit", async ({ page }) => {
    await page.locator("#leadForm .form-submit").click();
    await expect(page.locator('.err[data-for="f-name"]')).toContainText(/.+/);
  });

  test("form stores lead in localStorage on valid submit", async ({ page, context }) => {
    await context.grantPermissions([]);
    await page.fill("#f-name", "محمد العتيبي");
    await page.fill("#f-phone", "0551234567");
    // prevent the new tab from interfering
    await page.evaluate(() => { window.open = () => null; });
    await page.locator("#leadForm .form-submit").click();
    await expect(page.locator("#toast")).toHaveClass(/show/);
    const leads = await page.evaluate(() => localStorage.getItem("alazwari_leads"));
    expect(leads).toContain("محمد العتيبي");
  });
});

test.describe("mobile menu", () => {
  test("full-screen overlay opens and closes", async ({ page, isMobile }) => {
    test.skip(!isMobile, "mobile-only");
    await page.goto("/index.html");
    await page.locator("#burger").click();
    const menu = page.locator("#mobileMenu");
    await expect(menu).toHaveClass(/open/);
    const box = await menu.boundingBox();
    const vp = page.viewportSize();
    expect(box!.width).toBeGreaterThanOrEqual(vp!.width - 2);
    await page.locator("#mmClose").click();
    await expect(menu).not.toHaveClass(/open/);
  });
});
