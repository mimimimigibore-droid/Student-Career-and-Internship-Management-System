import { Router } from "express";
import authenticate from "../middleware/authMiddleware.js";
import requireRole from "../middleware/roleMiddleware.js";
import { changeStatus, create, get, list, mine } from "../controllers/jobController.js";

const router = Router();
router.get("/", list);
router.get("/mine", authenticate, requireRole("employer", "admin"), mine);
router.get("/:id", get);
router.post("/", authenticate, requireRole("employer", "admin"), create);
router.patch("/:id/status", authenticate, requireRole("employer", "admin"), changeStatus);
export default router;
