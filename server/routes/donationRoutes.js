const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

const {
  donate,
  getDonationHistory,
  getCampaignDonations,
  getDonationSummary
} = require("../controllers/donationController");

// Citizen
router.post("/", authMiddleware, donate);

router.get(
  "/history",
  authMiddleware,
  getDonationHistory
);

// Admin
router.get(
  "/campaign/:id",
  authMiddleware,
  adminMiddleware,
  getCampaignDonations
);

router.get(
  "/summary",
  authMiddleware,
  adminMiddleware,
  getDonationSummary
);

module.exports = router;