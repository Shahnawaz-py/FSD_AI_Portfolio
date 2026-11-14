const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    category: { type: String, required: true, default: "Full-Stack" },
    subtitle: { type: String, required: true },
    description: { type: String, required: true },
    problemSolved: { type: String, required: true },
    features: [{ type: String }],
    technologies: [{ type: String }],
    githubUrl: { type: String, default: "https://github.com" },
    liveUrl: { type: String, default: "" },
    previewType: { type: String, default: "chat" },
    orderIndex: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Project", projectSchema);
