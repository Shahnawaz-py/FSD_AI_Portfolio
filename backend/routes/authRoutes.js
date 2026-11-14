const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");
const { protect } = require("../middleware/auth");

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || "shahnawaz_portfolio_jwt_secret_key_2026", {
    expiresIn: "30d",
  });
};

// @route   POST /api/auth/login
// @desc    Admin login & get token
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const admin = await Admin.findOne({ email });

    if (admin && (await admin.matchPassword(password))) {
      return res.json({
        _id: admin._id,
        email: admin.email,
        token: generateToken(admin._id),
      });
    }

    // Fallback if DB doesn't have admin seeded yet but credentials match .env
    const envEmail = process.env.ADMIN_EMAIL || "admin@shahnawaz.dev";
    const envPass = process.env.ADMIN_PASSWORD || "admin123";
    if (email === envEmail && password === envPass) {
      let existing = await Admin.findOne({ email });
      if (!existing) {
        existing = await Admin.create({ email, password });
      }
      return res.json({
        _id: existing._id,
        email: existing.email,
        token: generateToken(existing._id),
      });
    }

    res.status(401).json({ message: "Invalid email or password" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/auth/verify
// @desc    Check token validity
router.get("/verify", protect, (req, res) => {
  res.json({ valid: true, admin: req.admin.email });
});

// @route   POST /api/auth/seed
// @desc    Seed database with all default portfolio data (protected)
router.post("/seed", protect, async (req, res) => {
  try {
    const { seedData } = require("../scripts/seed");
    const summary = await seedData();
    res.json({ message: "Database seeded successfully with all current portfolio data", summary });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
