const express = require("express");
const router = express.Router();
const Academic = require("../models/Academic");
const { protect } = require("../middleware/auth");

// @route   GET /api/academics
// @desc    Get all academic entries (public)
router.get("/", async (req, res) => {
  try {
    const academics = await Academic.find().sort({ orderIndex: 1, createdAt: -1 });
    res.json(academics);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/academics
// @desc    Create an academic entry (protected)
router.post("/", protect, async (req, res) => {
  try {
    const academic = new Academic(req.body);
    const created = await academic.save();
    res.status(201).json(created);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   PUT /api/academics/:id
// @desc    Update an academic entry (protected)
router.put("/:id", protect, async (req, res) => {
  try {
    const academic = await Academic.findById(req.params.id);
    if (!academic) {
      return res.status(404).json({ message: "Academic record not found" });
    }

    Object.assign(academic, req.body);
    const updated = await academic.save();
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @route   DELETE /api/academics/:id
// @desc    Delete an academic entry (protected)
router.delete("/:id", protect, async (req, res) => {
  try {
    const academic = await Academic.findById(req.params.id);
    if (!academic) {
      return res.status(404).json({ message: "Academic record not found" });
    }

    await academic.deleteOne();
    res.json({ message: "Academic record removed successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

