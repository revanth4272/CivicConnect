const express = require("express");

const router = express.Router();

const authMiddleware =
require("../middleware/authMiddleware");

const {

  getMyVotes

} = require("../controllers/userVoteController");

router.get(

  "/my-votes",

  authMiddleware,

  getMyVotes

);

module.exports = router;