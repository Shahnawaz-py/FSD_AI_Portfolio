const mongoose = require("mongoose");

const academicSchema = new mongoose.Schema(
  {
    qualification: { type: String, required: true },
    institution: { type: String, required: true },
    duration: { type: String, required: true },
    description: { type: String, default: "" },
    status: { type: String, default: "" },
    relevantSubjects: [{ type: String }],
    orderIndex: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Academic", academicSchema);

