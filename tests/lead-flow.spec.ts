import { expect, test } from "@playwright/test";

test("visitor submits a quote and admin sees it", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: /Website Development/ }).click();
  await page.getByLabel("Full name").fill("Test Client");
  await page.getByLabel("Email").fill("client@example.com");
  await page.getByLabel("Phone", { exact: true }).fill("9000000000");
  await page.getByRole("button", { name: "Next" }).click();
  for (const [label, value] of [["Business name", "=Test Traders"], ["Industry", "Retail"], ["City", "Noida"], ["State", "UP"]]) {
    await page.getByLabel(label).fill(value);
  }
  await page.getByRole("button", { name: "Next" }).click();
  await expect(page.getByRole("checkbox", { name: "Website" })).toBeChecked();
  await page.getByLabel(/What kind of website/).fill("5 page business site");
  await page.getByRole("button", { name: "Next" }).click();
  await page.getByLabel("Describe your project").fill("A website for our shop with an enquiry form.");
  await page.getByRole("button", { name: "Next" }).click();
  await page.getByLabel("Expected budget").selectOption("₹25,000 – ₹50,000");
  await page.getByLabel("When do you need it?").selectOption("Within 1 month");
  await page.getByRole("button", { name: "Next" }).click();

  // Consent ke bina submit nahi hona chahiye
  await page.getByRole("button", { name: "Submit request" }).click();
  await expect(page.getByText("Please accept so we can contact you")).toBeVisible();
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Submit request" }).click();
  await expect(page.getByText(/Your reference is/)).toBeVisible();

  await page.goto("/admin");
  await page.getByLabel("Password").fill("test-password-123");
  await page.getByRole("button", { name: "Log in" }).click();
  await page.getByRole("button", { name: "Test Client" }).first().click();
  await expect(page.getByText("5 page business site")).toBeVisible();
  await page.getByLabel("Lead status").selectOption("Contacted");
  await page.getByRole("button", { name: "Save" }).click();
  await expect(page.getByRole("status")).toHaveText("Saved");
  await page.reload();
  await expect(page.getByRole("cell", { name: "Contacted" }).first()).toBeVisible();

  const csv = await (await page.request.get("/api/admin/export")).text();
  expect(csv).toContain("\"'=Test Traders\""); // Excel formula se bachav
});

test("lead data is private without login", async ({ request }) => {
  expect((await request.get("/api/admin/export")).status()).toBe(401);
  expect((await request.patch("/api/admin/leads/DB-2026-001", { data: { status: "Won" } })).status()).toBe(401);
  expect((await request.post("/api/admin/login", { data: { password: "wrong" } })).status()).toBe(401);
});

test("server rejects incomplete data", async ({ request }) => {
  expect((await request.post("/api/inquiries", { data: { name: "x" } })).status()).toBe(400);
});

test("mobile layout has no sideways scroll", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const url of ["/", "/quote"]) {
    await page.goto(url);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  }
});

test("spam trap never reports success", async ({ request }) => {
  const res = await request.post("/api/inquiries", { data: { hp_confirm: true } });
  expect(res.status()).toBe(400);
});

test("WhatsApp button, mobile menu and number toggle work", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.getByRole("link", { name: "Chat on WhatsApp" })).toHaveAttribute("href", /wa\.me\/919517269424/);
  expect((await page.getByRole("link", { name: "Chat on WhatsApp" }).boundingBox())!.x).toBeLessThan(60);
  await page.getByRole("button", { name: "Menu" }).click();
  await page.locator("#mobile-menu").getByRole("link", { name: "Services" }).click();
  await expect(page).toHaveURL(/#services$/);
  await page.goto("/quote");
  await expect(page.getByLabel("WhatsApp number", { exact: true })).toBeHidden();
  await page.getByRole("switch").uncheck();
  await expect(page.getByLabel("WhatsApp number", { exact: true })).toBeVisible();
});

test("footer shows founder, office and LinkedIn", async ({ page }) => {
  await page.goto("/");
  const footer = page.getByRole("contentinfo");
  await expect(footer).toContainText("Muhammad Imran");
  await expect(footer).toContainText("Gurugram");
  await expect(footer.getByRole("link", { name: "LinkedIn profile" })).toHaveAttribute("href", /muhammad-imran-681b06321/);
});

test("every link on the public pages works", async ({ page, request }) => {
  const hrefs = new Set<string>();
  for (const path of ["/", "/quote", "/privacy"]) {
    await page.goto(path);
    for (const href of await page.locator("a[href]").evaluateAll((as) => as.map((a) => a.getAttribute("href")!))) hrefs.add(href);
  }
  for (const href of hrefs) {
    if (href.startsWith("https://wa.me/")) expect(href).toContain("https://wa.me/919517269424");
    if (!href.startsWith("/")) continue;
    const [path, hash] = href.split("#");
    expect((await request.get(path)).status(), href).toBe(200);
    if (hash) {
      await page.goto(href);
      await expect(page.locator(`#${hash}`), href).toHaveCount(1);
    }
  }
});

test("project details open and close", async ({ page }) => {
  await page.goto("/");
  for (const name of ["Groveno Fresh", "BOCTAT", "Roma Builders"]) {
    await page.getByRole("button", { name: new RegExp(`View Project.*${name}`) }).click();
    await expect(page.getByRole("dialog", { name })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
  }
});
