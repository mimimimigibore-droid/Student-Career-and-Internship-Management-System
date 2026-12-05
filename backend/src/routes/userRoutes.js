import { Router } from "express";
import authenticate from "../middleware/authMiddleware.js";
import requireRole from "../middleware/roleMiddleware.js";
import { adminUsers, dashboard, updateProfile } from "../controllers/userController.js";

const router = Router();
router.use(authenticate);
router.get("/dashboard", dashboard);
router.patch("/profile", updateProfile);
router.get("/", requireRole("admin"), adminUsers);
export default router;
