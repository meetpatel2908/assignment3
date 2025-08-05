const express = require("express");
const router = express.Router();
const { getMyProfile } = require("../controllers/userController");
const authenticate = require("../middleware/authMiddleware");

router.get("/me", authenticate, getMyProfile);

module.exports = router;
