const express = require("express");
const { getAllUsers } = require("../controllers/authController");
const { getAllNotesAdmin } = require("../controllers/noteController");
const { verifyToken, authorizeRoles } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(verifyToken, authorizeRoles("admin"));

router.get("/users", getAllUsers);
router.get("/notes", getAllNotesAdmin);

module.exports = router;
