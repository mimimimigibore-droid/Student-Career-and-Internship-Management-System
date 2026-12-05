import { Router } from "express";
import authenticate from "../middleware/authMiddleware.js";
import requireRole from "../middleware/roleMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";
import { applicants, apply, changeStatus, mine, resume } from "../controllers/applicationController.js";

const router = Router();
router.use(authenticate);
router.post("/", requireRole("student"), upload.single("resume"), apply);
router.get("/mine", requireRole("student"), mine);
router.get("/:id/resume", resume);
router.get("/job/:jobId", requireRole("employer", "admin"), applicants);
router.patch("/:id/status", requireRole("employer", "admin"), changeStatus);
export default router;
