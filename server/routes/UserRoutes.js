const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const admin = require("../middleware/adminMiddleware");

const {

  getAllUsers,

  updateUserStatus,
  deactivateOwnAccount

} = require("../controllers/userController");

router.get(

  "/",

  auth,

  admin,

  getAllUsers

);

router.put(

  "/:id/status",

  auth,

  admin,

  updateUserStatus

);
router.put(
  "/deactivate",
  auth,
  deactivateOwnAccount
);

module.exports = router;