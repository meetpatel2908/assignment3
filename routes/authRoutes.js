// routes/authRoutes.js
const express = require('express');
const router = express.Router();
const { signup , login , refreshAccessToken , logout , forgotPassword , resetPassword  } = require('../controllers/authController');
const authenticate = require("../middleware/authMiddleware");
const { sendEmail } = require('../utils/sendEmail');

router.post('/signup', signup);
router.post('/login', login);
router.post("/refresh-token", refreshAccessToken);
router.post('/logout',authenticate , logout);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password/:token', resetPassword);


module.exports = router;
