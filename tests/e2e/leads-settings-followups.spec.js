import { expect, test } from "@playwright/test";
import { expectNoConsoleErrors, seedAdminSession } from "./helpers";

test("lead detail supports status update, internal notes and manual follow-up job", async ({ page }) => {
  const assertNoErrors = await expectNoConsoleErrors(page);
  await seedAdminSession(page);

  await page.goto("/leads/LD-1048");
  await expect(page.getByRole("heading", { name: "Nguyễn Hoàng Nam" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Conversation context" })).toBeVisible();

  await page.getByRole("combobox").first().selectOption("CONTACTED");
  await expect(page.getByText("Đã cập nhật trạng thái lead. Follow-up queue đã được đồng bộ lại.")).toBeVisible();

  await page.getByPlaceholder("Ghi lại context để team xử lý tiếp...").fill("E2E note: đã gọi và cần follow-up.");
  await page.getByRole("button", { name: "Lưu ghi chú" }).click();
  await expect(page.getByText("Đã lưu ghi chú nội bộ.")).toBeVisible();

  await page.getByLabel("Thời gian follow-up").fill("2026-06-10T09:30");
  await page.getByRole("button", { name: "Tạo follow-up job" }).click();
  await expect(page.getByText("Đã tạo follow-up job. Khi backend scheduler sẵn sàng, job này sẽ được xử lý theo thời gian đã đặt.")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Follow-up history" })).toBeVisible();
  await expect(page.getByText("09:30 10 thg 6, 2026")).toBeVisible();

  await assertNoErrors();
});

test("settings validation, email test hook and follow-up rules work", async ({ page }) => {
  const assertNoErrors = await expectNoConsoleErrors(page);
  await seedAdminSession(page);

  await page.goto("/settings");
  await expect(page.getByRole("heading", { name: "Settings" })).toBeVisible();

  await page.getByRole("button", { name: "Email Notification" }).click();
  await page.getByLabel("Receiver email").fill("invalid-email");
  await expect(page.getByText("Email không hợp lệ.")).toBeVisible();
  await page.getByRole("button", { name: "Gửi test notification" }).click();
  await expect(page.getByText("Receiver email không hợp lệ.")).toBeVisible();
  await page.getByLabel("Receiver email").fill("sales@amd.vn");
  await page.getByRole("button", { name: "Gửi test notification" }).click();
  await expect(page.getByText("Mock test email queued for sales@amd.vn")).toBeVisible();

  await page.getByRole("button", { name: "Lead Fields" }).click();
  await page.getByRole("button", { name: "Thêm field" }).click();
  await page.getByLabel("Key").fill("company size");
  await page.getByLabel("Label").fill("Quy mô công ty");
  await expect(page.getByRole("button", { name: "Lưu field" })).toBeEnabled();
  await page.getByRole("button", { name: "Lưu field" }).click();
  await expect(page.getByText("company_size")).toBeVisible();

  await page.getByRole("button", { name: "Follow-up Rules" }).click();
  await page.getByRole("button", { name: "Thêm rule" }).click();
  await page.getByLabel("Sau số ngày").fill("2");
  await page.getByLabel("Template").fill("Nhắc follow-up {{name}} về {{project_type}}.");
  await page.getByRole("button", { name: "Lưu rule" }).click();
  await expect(page.getByText("Nhắc follow-up {{name}} về {{project_type}}.")).toBeVisible();
  await page.getByRole("button", { name: "Lưu Follow-up Rules" }).click();
  await expect(page.getByText("Đã lưu Follow-up Rules.")).toBeVisible();

  await assertNoErrors();
});
