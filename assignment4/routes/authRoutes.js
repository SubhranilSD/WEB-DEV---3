const express = require("express");
const {
  signup,
  login,
  getProfile,
  getAllUsers,
} = require("../controllers/authController");
const {
  verifyToken,
  authorizeRoles,
} = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.get("/me", verifyToken, getProfile);
router.get("/admin/users", verifyToken, authorizeRoles("admin"), getAllUsers);

module.exports = router;
