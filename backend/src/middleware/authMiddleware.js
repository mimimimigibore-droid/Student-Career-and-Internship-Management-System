import jwt from "jsonwebtoken";
import User from "../models/User.js";

export default async function authenticate(request, _response, next) {
  try {
    const token = request.headers.authorization?.match(/^Bearer (.+)$/i)?.[1];
    if (!token) {
      return next(Object.assign(new Error("Authentication required."), { status: 401 }));
    }
    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is not configured.");
    }
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(payload.sub);
    if (!user) {
      return next(Object.assign(new Error("Account no longer exists."), { status: 401 }));
    }
    request.user = user;
    next();
  } catch (error) {
    if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
      return next(Object.assign(new Error("Invalid or expired session. Please sign in again."), { status: 401 }));
    }
    next(error);
  }
}
