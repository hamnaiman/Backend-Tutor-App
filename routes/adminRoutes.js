import express from "express";
import { protect, authorize } from "../middleware/authMiddleware.js";

import {
  getPendingUsers,
  getAllUsers,      // ✅ Get all users
  getUserDetails,    // ✅ Get single user details
  approveUser,
  rejectUser,
  blockUser,
  unblockUser,
  deleteUser        // ✅ Delete user permanently
} from "../controllers/admin/userController.js";

import {
  getPendingPosts,
  approvePost,
  rejectPost,
} from "../controllers/admin/postController.js";

import {
  getPendingRequests,
  approveRequest,
  rejectRequest,
} from "../controllers/admin/requestController.js";

import { getAdminDashboard } from "../controllers/admin/dashboardController.js";

const router = express.Router();

/* ================= MIDDLEWARE ================= */
router.use(protect);
router.use(authorize("admin"));

/* ================= USERS ================= */
// Get all users
router.get("/users", getAllUsers);

// Pending users
router.get("/users/pending", getPendingUsers);

// ✅ Get single user details
router.get("/users/:id", getUserDetails);

// Approve / Reject / Block / Unblock users
router.put("/users/:id/approve", approveUser);
router.put("/users/:id/reject", rejectUser);
router.put("/users/:id/block", blockUser);
router.put("/users/:id/unblock", unblockUser);

// Delete user permanently
router.delete("/users/:id", deleteUser);

/* ================= POSTS ================= */
router.get("/posts/pending", getPendingPosts);
router.put("/posts/:id/approve", approvePost);
router.put("/posts/:id/reject", rejectPost);

/* ================= REQUESTS ================= */
router.get("/requests/pending", getPendingRequests);
router.put("/requests/:id/approve", approveRequest);
router.put("/requests/:id/reject", rejectRequest);

/* ================= DASHBOARD ================= */
router.get("/dashboard", getAdminDashboard);

export default router;