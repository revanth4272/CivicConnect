const express = require("express");

const router = express.Router();

const authMiddleware =
require("../middleware/authMiddleware");

const {

  getIssueUpdates,
  addIssueUpdate

} = require("../controllers/issueUpdateController");

// Citizen

router.get(

  "/:id/updates",

  authMiddleware,

  getIssueUpdates

);

// Admin

router.post(

  "/:id/updates",

  authMiddleware,

  addIssueUpdate

);

module.exports = router;