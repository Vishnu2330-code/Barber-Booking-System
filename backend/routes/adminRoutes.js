import express from "express";
import {
  getAdminStats,
  getAllUsers,
  sendEmailToCustomer,
  getEmailConfig,
} from "../controllers/adminController.js";
import { adminLogin } from "../controllers/authController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public admin authentication
router.post("/login", adminLogin);

// Protected admin management routes
router.get("/stats", protect, authorize("admin"), getAdminStats);
router.get("/users", protect, authorize("admin"), getAllUsers);
router.post("/send-email", protect, authorize("admin"), sendEmailToCustomer);
router.get("/email-config", protect, authorize("admin"), getEmailConfig);

export default router;
