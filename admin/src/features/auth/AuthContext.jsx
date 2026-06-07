import { createContext, useEffect, useMemo, useState } from "react";
import { appConfig } from "../../config/appConfig";
import { login as loginRequest } from "./authService";

export const AuthContext = createContext(null);

function readStoredUser() {
  const stored = localStorage.getItem(appConfig.userKey);
  if (!stored) return null;
  const user = JSON.parse(stored);
  if (user?.name === "Minh Anh") {
    const migrated = { ...user, name: "Nhật Quang" };
    localStorage.setItem(appConfig.userKey, JSON.stringify(migrated));
    return migrated;
  }
  return user;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser);

  const login = async (credentials) => {
    const response = await loginRequest(credentials);
    localStorage.setItem(appConfig.tokenKey, response.access_token);
    localStorage.setItem(appConfig.userKey, JSON.stringify(response.user));
    setUser(response.user);
    return response.user;
  };

  const logout = () => {
    localStorage.removeItem(appConfig.tokenKey);
    localStorage.removeItem(appConfig.userKey);
    setUser(null);
  };

  useEffect(() => {
    window.addEventListener("amd-admin-auth-expired", logout);
    return () => window.removeEventListener("amd-admin-auth-expired", logout);
  }, []);

  const value = useMemo(() => ({ user, isAuthenticated: Boolean(user), login, logout }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
