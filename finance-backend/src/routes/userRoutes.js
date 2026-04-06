const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/auth");
const roleMiddleware = require("../middleware/role");
const {
  getAllUsers,
  updateUserRole,
  toggleUserStatus,
} = require("../controllers/userController");

// Admin-only endpoints
router.get("/users", authMiddleware, roleMiddleware(["admin"]), getAllUsers);
router.patch("/users/:id/role", authMiddleware, roleMiddleware(["admin"]), updateUserRole);
router.patch("/users/:id/status", authMiddleware, roleMiddleware(["admin"]), toggleUserStatus);

module.exports = router;