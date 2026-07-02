const express = require("express");
const {
  updateProfile,
  deleteResume,
  getPublicProfile,
} = require("../controllers/userController");
const { protect } = require("../middleware/authMiddleware");


const router = express.Router();

// Protected Route
router.put("/profile", protect, updateProfile);
router.put("/resume", protect, deleteResume);

// public route
router.get("/:id", getPublicProfile);

module.exports = router;