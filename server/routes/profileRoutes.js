const express = require("express");
const router = express.Router();
const multer = require("multer");

const authMiddleware =
  require("../middleware/authMiddleware");

const upload =
  multer({
    storage: multer.memoryStorage()
  });

const {
  getProfile,
  updateProfile,
  changePassword,
  uploadAvatar
} = require("../controllers/profileController");


/* ================================
   GET PROFILE
================================ */

router.get(
  "/profile",
  authMiddleware,
  getProfile
);


/* ================================
   UPDATE PROFILE
================================ */

router.put(
  "/profile",
  authMiddleware,
  updateProfile
);


/* ================================
   CHANGE PASSWORD
================================ */

router.put(
  "/change-password",
  authMiddleware,
  changePassword
);


/* ================================
   UPLOAD AVATAR
================================ */

router.post(
  "/profile/avatar",
  authMiddleware,
  upload.single("avatar"),
  uploadAvatar
);


module.exports = router;