import jwt from "jsonwebtoken";
import { randomBytes } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import User from "../models/User.js";

const backendDirectory = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../.."
);

function getJwtSecret() {
  if (process.env.JWT_SECRET) return process.env.JWT_SECRET;
  if (process.env.NODE_ENV === "production") {
    throw new Error("JWT_SECRET is not configured.");
  }

  const dataDirectory = path.join(backendDirectory, ".data");
  fs.mkdirSync(dataDirectory, { recursive: true });
  const secretPath = path.join(dataDirectory, "jwt-secret");
  if (!fs.existsSync(secretPath)) {
    fs.writeFileSync(secretPath, randomBytes(48).toString("base64url"), {
      flag: "wx",
      mode: 0o600,
    });
  }
  return fs.readFileSync(secretPath, "utf8");
}

function createToken(user) {
  return jwt.sign({ sub: user.id, role: user.role }, getJwtSecret(), {
    expiresIn: "7d",
  });
}

export async function registerUser(input) {
  const { name, email, password, role, company, university } = input;
  if (!name || !email || !password || !role) {
    throw Object.assign(new Error("Name, email, password, and account type are required."), { status: 400 });
  }
  if (!["student", "employer"].includes(role)) {
    throw Object.assign(new Error("Choose a valid account type."), { status: 400 });
  }
  if (password.length < 8) {
    throw Object.assign(new Error("Password must be at least 8 characters."), { status: 400 });
  }
  const user = await User.create({
    name: name.trim(),
    email: email.trim().toLowerCase(),
    password,
    role,
    company: role === "employer" ? company || "" : "",
    university: role === "student" ? university || "" : "",
  });
  return { token: createToken(user), user: user.toSafeObject() };
}

export async function loginUser({ email, password }) {
  if (!email || !password) {
    throw Object.assign(new Error("Email and password are required."), { status: 400 });
  }
  const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+password");
  if (!user || !(await user.comparePassword(password))) {
    throw Object.assign(new Error("Email or password is incorrect."), { status: 401 });
  }
  return { token: createToken(user), user: user.toSafeObject() };
}
