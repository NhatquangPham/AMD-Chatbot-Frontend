import { expect, test } from "@playwright/test";
import { expectNoConsoleErrors, seedAdminSession } from "./helpers";

test("login flow, protected dashboard and core operations render", async ({ page }) => {
  const assertNoErrors = await expectNoConsoleErrors(page);

  await page.goto("/login");
  await expect(page.getByRole("heading", { name: "Chào mừng trở lại." })).toBeVisible();
  await page.getByRole("button", { name: "Vào Operations Center" }).click();
  await expect(page).toHaveURL("/");
  await expect(page.getByRole("heading", { name: "Mọi tín hiệu quan trọng, trong một nhịp nhìn." })).toBeVisible();
  await expect(page.getByText("Hybrid mock/API mode")).toBeVisible();

  await page.getByRole("button", { name: /Thông báo/ }).click();
  await expect(page.getByRole("dialog", { name: "Thông báo" })).toBeVisible();
  await expect(page.getByText("Lead mới từ widget")).toBeVisible();
  await expect(page.getByText("2 thông báo chưa đọc")).toBeVisible();
  await page.getByRole("button", { name: "Đọc hết" }).click();
  await expect(page.getByText("Không có thông báo mới")).toBeVisible();
  await page.getByRole("button", { name: /Lead mới từ widget/ }).click();
  await expect(page).toHaveURL(/\/leads\/LD-1048/);
  await expect(page.getByRole("heading", { name: "Nguyễn Hoàng Nam" })).toBeVisible();

  await page.goto("/knowledge-base");
  await expect(page.getByRole("heading", { name: "Knowledge Base" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Chọn tài liệu" })).toBeVisible();

  await page.goto("/leads");
  await expect(page.getByRole("heading", { name: "Leads", exact: true })).toBeVisible();
  await expect(page.getByPlaceholder("Tìm tên, email, số điện thoại, loại dự án...")).toBeVisible();

  await page.goto("/follow-ups");
  await expect(page.getByRole("heading", { name: "Follow-up Management" })).toBeVisible();

  await assertNoErrors();
});

test("knowledge base upload, preview and delete states work", async ({ page }) => {
  const assertNoErrors = await expectNoConsoleErrors(page);
  await seedAdminSession(page);

  await page.goto("/knowledge-base");
  await expect(page.getByRole("heading", { name: "Knowledge Base" })).toBeVisible();

  await page.locator('input[type="file"]').setInputFiles({
    name: "amd-e2e-faq.md",
    mimeType: "text/markdown",
    buffer: Buffer.from("# AMD FAQ\n\nAMD triển khai chatbot, AI agent và workflow automation."),
  });
  await expect(page.getByText("amd-e2e-faq.md")).toBeVisible();

  await page.getByRole("row", { name: /amd-ai-solutions-overview\.pdf/ }).getByRole("button", { name: "Preview chunks" }).click();
  await expect(page.getByRole("heading", { name: "Chunk preview" })).toBeVisible();
  await page.getByRole("button", { name: "Đóng", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Chunk preview" })).toHaveCount(0);

  await page.getByRole("row", { name: /amd-e2e-faq\.md/ }).getByRole("button", { name: "Xóa" }).click();
  await expect(page.getByRole("heading", { name: "Xóa tài liệu khỏi Knowledge Base?" })).toBeVisible();
  await page.getByRole("button", { name: "Xóa tài liệu" }).click();
  await expect(page.getByText("amd-e2e-faq.md")).toHaveCount(0);

  await assertNoErrors();
});
