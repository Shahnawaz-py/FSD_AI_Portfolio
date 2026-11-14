const mongoose = require("mongoose");

const skillSchema = new mongoose.Schema(
  {
    category: { type: String, required: true },
    description: { type: String, default: "" },
    skills: [
      {
        name: { type: String, required: true },
        level: { type: String, default: "Intermediate" },
      },
    ],
    orderIndex: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Skill", skillSchema);
