import { shouldUseMock } from "../../config/appConfig";
import { mockAdmin, mockCredentials } from "../../mocks/auth.mock";
import { authApi } from "../../api/authApi";

const wait = (ms = 650) => new Promise((resolve) => window.setTimeout(resolve, ms));

export async function login(payload) {
  if (!shouldUseMock("auth")) return authApi.login(payload);
  await wait();
  if (payload.email !== mockCredentials.email || payload.password !== mockCredentials.password) {
    throw new Error("Email hoặc mật khẩu không đúng.");
  }
  return {
    access_token: "mock-jwt-amd-intern-b",
    user: mockAdmin,
  };
}
