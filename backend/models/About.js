const mongoose = require("mongoose");

const aboutSchema = new mongoose.Schema(
  {
    eyebrow: { type: String, default: "About Me" },
    headline: { type: String, default: "More Than Just A Coder" },
    paragraphs: {
      type: [String],
      default: [
        "I am a Computer Science undergraduate and software developer focused on building applications that combine sound architectural engineering with intuitive user experiences.",
        "My background spans full-stack web development, client projects, independent software tools, and data analytics pipelines.",
        "I enjoy understanding how complex systems function end-to-end, solving real-world development challenges, and delivering reliable, user-friendly software.",
        "My core engineering focus centers on backend systems, scalable web architectures, and practical AI application integration.",
      ],
    },
    summaryTitle: { type: String, default: "About Me Summary" },
    summaryItems: {
      type: [
        {
          label: { type: String, required: true },
          value: { type: String, required: true },
        },
      ],
      default: [
        { label: "Primary Focus", value: "Scalable AI Powered Web Applications" },
        { label: "Recent Experience", value: "SDE Intern & Freelancer" },
        { label: "Core Stack", value: "JavaScript, TypeScript, Python & PostgreSQL" },
        { label: "Academic Background", value: "Bachelor's in Computer Science (2024 – 2027)" },
        { label: "Projects Deployed", value: "10+ Production & Side Projects" },
        { label: "Work Availability", value: "Immediate Start (Remote & Relocation)" },
        { label: "Location", value: "Mumbai, India" },
        { label: "Target Opportunities", value: "Full-Time Software Engineering Roles" },
      ],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("About", aboutSchema);
