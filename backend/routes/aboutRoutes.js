const express = require("express");
const router = express.Router();
const About = require("../models/About");
const { protect } = require("../middleware/auth");

// @route   GET /api/about
// @desc    Get About Me section data (public)
router.get("/", async (req, res) => {
  try {
    let about = await About.findOne();
    if (!about) {
      about = await About.create({});
    }
    res.json(about);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PUT /api/about
// @desc    Update About Me section data (protected)
router.put("/", protect, async (req, res) => {
  try {
    let about = await About.findOne();
    if (!about) {
      about = new About(req.body);
    } else {
      Object.assign(about, req.body);
    }
    const updated = await about.save();
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
