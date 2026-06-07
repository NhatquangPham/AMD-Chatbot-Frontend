import { expect, test } from "@playwright/test";
import { expectNoConsoleErrors, seedAdminSession } from "./helpers";

test("core admin pages fit desktop and mobile viewports without horizontal document overflow", async ({ page }) => {
  const assertNoErrors = await expectNoConsoleErrors(page);
  await seedAdminSession(page);

  for (const path of ["/", "/knowledge-base", "/leads", "/follow-ups", "/settings", "/widget-preview"]) {
    await page.goto(path);
    await expect(page.locator("main")).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(4);
  }

  await assertNoErrors();
});
