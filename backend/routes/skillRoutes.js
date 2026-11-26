const express = require("express");
const router = express.Router();
const Skill = require("../models/Skill");
const { protect } = require("../middleware/auth");

// @route   GET /api/skills
// @desc    Get all skill groups (public)
router.get("/", async (req, res) => {
  try {
    const skills = await Skill.find().sort({ orderIndex: 1, createdAt: 1 });
    res.json(skills);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/skills
// @desc    Create a skill group (protected)
router.post("/", protect, async (req, res) => {
  try {
    const skill = new Skill(req.body);
    const created = await skill.save();
    res.status(201).json(created);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   PUT /api/skills/:id
// @desc    Update a skill group (protected)
router.put("/:id", protect, async (req, res) => {
  try {
    const skill = await Skill.findById(req.params.id);
    if (!skill) {
      return res.status(404).json({ message: "Skill group not found" });
    }

    Object.assign(skill, req.body);
    const updated = await skill.save();
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   DELETE /api/skills/:id
// @desc    Delete a skill group (protected)
router.delete("/:id", protect, async (req, res) => {
  try {
    const skill = await Skill.findById(req.params.id);
    if (!skill) {
      return res.status(404).json({ message: "Skill group not found" });
    }

    await skill.deleteOne();
    res.json({ message: "Skill group removed successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

