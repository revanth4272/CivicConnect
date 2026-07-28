const express = require("express");

const router = express.Router();

const authMiddleware =
  require("../middleware/authMiddleware");

const adminMiddleware =
  require("../middleware/adminMiddleware");

const {
  createComplaint,
  getMyComplaints,
  getPendingComplaints,
  getApprovedComplaints,
  updateComplaintStatus,
  approveComplaint,
    rejectComplaint,
  getComplaintById,
  getAllComplaints
} =
require("../controllers/complaintController");


// Citizen Routes


router.get(
  "/my",
  authMiddleware,
  getMyComplaints
);
router.get(
  "/approved",
  authMiddleware,
  getApprovedComplaints
);

router.post(
  "/",
  authMiddleware,
  createComplaint
);
// Admin Routes

router.get(
  "/pending",
  authMiddleware,
  adminMiddleware,
  getPendingComplaints
);

router.put(
  "/:id/status",
  authMiddleware,
  adminMiddleware,
  updateComplaintStatus
);
router.put(
  "/:id/approve",
  authMiddleware,
  adminMiddleware,
  approveComplaint
);

router.put(
  "/:id/reject",
  authMiddleware,
  adminMiddleware,
  rejectComplaint
);
router.get(
  "/all",
  authMiddleware,
  adminMiddleware,
  getAllComplaints
);
router.get(
  "/:id",
  authMiddleware,
  getComplaintById
);

module.exports = router;