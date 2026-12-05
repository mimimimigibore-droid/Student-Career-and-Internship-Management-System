import cors from "cors";
import express from "express";
import applicationRoutes from "./routes/applicationRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import jobRoutes from "./routes/jobRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import { errorHandler, notFound } from "./middleware/errorMiddleware.js";

const app = express();
const localFrontendOrigin = /^https?:\/\/(localhost|127\.0\.0\.1):\d+$/;
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || localFrontendOrigin,
  })
);
app.use(express.json({ limit: "1mb" }));
app.get("/api/health", (_request, response) => response.json({ status: "ok" }));
app.use("/api/auth", authRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/users", userRoutes);
app.use(notFound);
app.use(errorHandler);

export default app;
