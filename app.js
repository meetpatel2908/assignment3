const express = require('express');
const rateLimit = require('express-rate-limit');

const app = express();

// Middleware to parse JSON
app.use(express.json());

// Rate limiter – optional for global usage (can apply route-specific too)
const limiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.',
});
app.use(limiter);

// Routes
const authRoutes = require('./routes/authRoutes'); // we will create this later
app.use('/api/auth', authRoutes); // all auth-related routes go here

const userRoutes = require("./routes/userRoutes");
app.use("/api/user", userRoutes);


module.exports = app;

















