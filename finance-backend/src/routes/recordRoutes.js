const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const authorizeRoles = require("../middleware/role"); // new role-based middleware
const recordController = require("../controllers/recordController");

// --- Dashboard summary (accessible to all roles)
router.get(
  "/summary",
  auth,
  authorizeRoles("admin", "analyst", "viewer"),
  recordController.getDashboardSummary
);

// --- CRUD routes with role-based access
router.post(
  "/", 
  auth,
  authorizeRoles("admin"), // Only admin can create records
  recordController.createRecord
);

router.get(
  "/", 
  auth,
  authorizeRoles("admin", "analyst", "viewer"), // All roles can view records
  recordController.getRecords
);

router.get(
  "/:id", 
  auth,
  authorizeRoles("admin", "analyst", "viewer"), // All roles can view single record
  recordController.getRecordById
);

router.put(
  "/:id", 
  auth,
  authorizeRoles("admin"), // Only admin can update
  recordController.updateRecord
);

router.delete(
  "/:id", 
  auth,
  authorizeRoles("admin"), // Only admin can delete
  recordController.deleteRecord
);

module.exports = router;