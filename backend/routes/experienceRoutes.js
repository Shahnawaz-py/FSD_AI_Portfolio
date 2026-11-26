const express = require("express");
const router = express.Router();
const Experience = require("../models/Experience");
const { protect } = require("../middleware/auth");

// @route   GET /api/experience
// @desc    Get all experience entries (public)
router.get("/", async (req, res) => {
  try {
    const experiences = await Experience.find().sort({ orderIndex: 1, createdAt: -1 });
    res.json(experiences);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/experience
// @desc    Create an experience entry (protected)
router.post("/", protect, async (req, res) => {
  try {
    const experience = new Experience(req.body);
    const created = await experience.save();
    res.status(201).json(created);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   PUT /api/experience/:id
// @desc    Update an experience entry (protected)
router.put("/:id", protect, async (req, res) => {
  try {
    const exp = await Experience.findById(req.params.id);
    if (!exp) {
      return res.status(404).json({ message: "Experience entry not found" });
    }

    Object.assign(exp, req.body);
    const updated = await exp.save();
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   DELETE /api/experience/:id
// @desc    Delete an experience entry (protected)
router.delete("/:id", protect, async (req, res) => {
  try {
    const exp = await Experience.findById(req.params.id);
    if (!exp) {
      return res.status(404).json({ message: "Experience entry not found" });
    }

    await exp.deleteOne();
    res.json({ message: "Experience entry removed successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

