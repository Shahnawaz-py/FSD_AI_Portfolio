const mongoose = require("mongoose");

const experienceSchema = new mongoose.Schema(
  {
    role: { type: String, required: true },
    organization: { type: String, required: true },
    period: { type: String, required: true },
    location: { type: String, default: "Remote" },
    workMode: { type: String, default: "Internship" },
    responsibilities: [{ type: String }],
    technologies: [{ type: String }],
    orderIndex: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Experience", experienceSchema);

