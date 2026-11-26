const mongoose = require("mongoose");

const skillSchema = new mongoose.Schema(
  {
    logo: { type: String, required: true, trim: true },
    name: { type: String, required: true, trim: true },
    level: {
      type: String,
      enum: ["Basic", "Intermediate", "Advanced"],
      default: "Intermediate",
    },
    orderIndex: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Skill", skillSchema);
