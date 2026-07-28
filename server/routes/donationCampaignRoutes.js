const express = require("express");

const router = express.Router();

const authMiddleware =
require("../middleware/authMiddleware");

const adminMiddleware =
require("../middleware/adminMiddleware");

const {

createCampaign,

getCampaigns,

getCampaign,

updateCampaign,

deleteCampaign

} = require("../controllers/donationCampaignController");

// Citizen

router.get("/", authMiddleware, getCampaigns);

router.get("/:id", authMiddleware, getCampaign);

// Admin

router.post(
"/",
authMiddleware,
adminMiddleware,
createCampaign
);

router.put(
"/:id",
authMiddleware,
adminMiddleware,
updateCampaign
);

router.delete(
"/:id",
authMiddleware,
adminMiddleware,
deleteCampaign
);

module.exports = router;