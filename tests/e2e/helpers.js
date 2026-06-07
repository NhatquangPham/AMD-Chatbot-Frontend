import { expect } from "@playwright/test";

export const adminUser = {
  id: 1,
  name: "Nhật Quang",
  email: "admin@amd.vn",
};

export async function seedAdminSession(page) {
  await page.addInitScript((user) => {
    window.localStorage.setItem("amd_admin_token", "e2e-mock-token");
    window.localStorage.setItem("amd_admin_user", JSON.stringify(user));
  }, adminUser);
}

export async function expectNoConsoleErrors(page) {
  const errors = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));
  return async () => expect(errors).toEqual([]);
}
