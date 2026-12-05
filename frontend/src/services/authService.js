import { request } from "./api.js";

export const login = (values) =>
  request("/auth/login", { method: "POST", body: JSON.stringify(values) });
export const register = (values) =>
  request("/auth/register", { method: "POST", body: JSON.stringify(values) });
export const getCurrentUser = () => request("/auth/me");
