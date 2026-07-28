const express = require("express");

const router =
  express.Router();

const authMiddleware =
  require("../middleware/authMiddleware");

const {
  voteComplaint
} =
require(
  "../controllers/voteController"
);

router.post(
  "/",
  authMiddleware,
  voteComplaint
);

module.exports = router;