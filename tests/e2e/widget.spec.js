import { expect, test } from "@playwright/test";
import { expectNoConsoleErrors } from "./helpers";

const widgetUrl = "http://127.0.0.1:5174/demo.html";

test("widget demo opens, collects a lead in fallback mode and can reset", async ({ page }) => {
  await page.goto(widgetUrl);
  await expect(page.getByRole("heading", { name: "Useful AI, built around real work." })).toBeVisible();

  await page.getByRole("button", { name: "Mở chat" }).click();
  await expect(page.getByRole("region", { name: "AMD chatbot" })).toBeVisible();

  await page.getByRole("textbox", { name: "Tin nhắn" }).fill("Tôi muốn tư vấn chatbot CSKH");
  await page.getByRole("button", { name: "Gửi tin nhắn" }).click();
  await expect(page.getByText("Đang thu thập lead")).toBeVisible({ timeout: 8_000 });
  await expect(page.getByText("Em xin tên anh/chị")).toBeVisible();

  await page.getByRole("button", { name: "Reset" }).click();
  await expect(page.getByText("Đang thu thập lead")).toHaveCount(0);
  await expect(page.getByText("Xin chào, tôi là Ami.")).toBeVisible();
});

test("widget uses /chat/message when backend API is available and fallback is off", async ({ page }) => {
  const assertNoErrors = await expectNoConsoleErrors(page);
  let chatPayload;

  await page.route("http://localhost:8000/api/widget/config", async (route) => {
    await route.fulfill({
      contentType: "application/json",
      body: JSON.stringify({
        bot_name: "API Bot",
        welcome_message: "Welcome from backend settings.",
        fallback_mode: "off",
      }),
    });
  });

  await page.route("http://localhost:8000/api/chat/message", async (route) => {
    chatPayload = route.request().postDataJSON();
    await route.fulfill({
      contentType: "application/json",
      body: JSON.stringify({
        session_id: chatPayload.session_id,
        message: {
          role: "bot",
          content: "Backend RAG answer from /chat/message.",
          timestamp: "2026-06-06T02:30:00.000Z",
        },
        lead_state: "IDLE",
        handoff: false,
      }),
    });
  });

  await page.goto(widgetUrl);
  await page.getByRole("button", { name: "Mở chat" }).click();
  await expect(page.getByText("API Bot")).toBeVisible();
  await expect(page.getByText("Welcome from backend settings.")).toBeVisible();

  await page.getByRole("textbox", { name: "Tin nhắn" }).fill("Backend ping");
  await page.getByRole("button", { name: "Gửi tin nhắn" }).click();
  await expect(page.getByText("Backend RAG answer from /chat/message.")).toBeVisible();
  expect(chatPayload.message).toBe("Backend ping");
  expect(chatPayload.source).toBe("widget");

  await assertNoErrors();
});
