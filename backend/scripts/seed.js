require("dotenv").config();
const mongoose = require("mongoose");
const Admin = require("../models/Admin");
const Project = require("../models/Project");
const Experience = require("../models/Experience");
const Academic = require("../models/Academic");
const Skill = require("../models/Skill");

const SEED_PROJECTS = [
  {
    title: "Clash of Chats",
    category: "Full-Stack Web Application",
    subtitle: "Real-Time interactive full-stack chat platform",
    description:
      "A full-stack collaborative messaging application built with Next.js and MERN technologies, featuring dynamic group management and real-time state synchronization.",
    problemSolved:
      "Eliminates latency in multi-user conversations through efficient real-time state synchronization, enabling users to schedule reminders and manage friend circles effortlessly.",
    features: [
      "Group chats with customizable administration",
      "Friend requests and presence status management",
      "Scheduled messages for automated communication",
      "Custom conversational wallpapers with dark mode aesthetic",
      "Interactive real-time chat experience",
    ],
    technologies: ["Next.js", "React.js", "Node.js", "Express.js", "MongoDB", "WebSockets"],
    githubUrl: "https://github.com",
    liveUrl: "https://github.com",
    previewType: "chat",
    orderIndex: 1,
  },
  {
    title: "DryVex",
    category: "Client E-Commerce",
    subtitle: "E-commerce platform for specialized food products",
    description:
      "A client-commissioned e-commerce web platform for specialty food products, featuring weight-based variant pricing and secure transaction processing.",
    problemSolved:
      "Solved dynamic pricing calculation for products sold across variable weight tiers (e.g., 250g, 500g, and 1kg) and established a streamlined checkout experience for non-technical buyers.",
    features: [
      "Product variations and dynamic pricing by weight",
      "Secure MongoDB user authentication and session management",
      "Intuitive shopping cart and order summary calculation",
      "Razorpay test-mode payment gateway integration",
      "Responsive customer storefront and order tracking",
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Razorpay API", "Tailwind CSS"],
    githubUrl: "https://github.com",
    liveUrl: "https://github.com",
    previewType: "ecommerce",
    orderIndex: 2,
  },
  {
    title: "LearnX",
    category: "Educational Platform",
    subtitle: "Structured EdTech and course management system",
    description:
      "An educational platform engineered for structured learning delivery, module progression tracking, and student resource management.",
    problemSolved:
      "Centralizes educational materials, lecture outlines, and interactive quiz submissions into a distraction-free web environment for students and faculty.",
    features: [
      "Curriculum module structuring and video lesson player",
      "Student progress persistence and chapter completion badges",
      "Downloadable lecture notes and resource attachment section",
      "Role-based view for course instructors and enrolled students",
    ],
    technologies: ["Next.js", "React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    githubUrl: "https://github.com",
    liveUrl: "https://github.com",
    previewType: "edtech",
    orderIndex: 3,
  },
  {
    title: "QuickNotes",
    category: "Productivity Tool",
    subtitle: "Lightweight hierarchical markdown note-taking utility",
    description:
      "A distraction-free web notebook built to help software engineers capture snippets, organize thoughts hierarchically, and search personal documentation rapidly.",
    problemSolved:
      "Replaced sluggish multi-feature note platforms with an instantaneous keyboard-first interface featuring instant offline caching and sub-100ms tag filtering.",
    features: [
      "Live split-screen markdown editor with code syntax highlighting",
      "Categorical folder organization and keyword tag search",
      "Local storage synchronization with backend backup export",
      "Minimalist distraction-free distraction design",
    ],
    technologies: ["React.js", "JavaScript", "Tailwind CSS", "Node.js", "Express.js"],
    githubUrl: "https://github.com",
    liveUrl: "https://github.com",
    previewType: "notes",
    orderIndex: 4,
  },
  {
    title: "E-Commerce Power BI Dashboard",
    category: "Business Intelligence",
    subtitle: "Business intelligence analytics and performance dashboard",
    description:
      "An interactive business intelligence dashboard designed in Power BI to monitor multi-channel sales metrics, return rates, and customer acquisition costs.",
    problemSolved:
      "Transformed disconnected transactional spreadsheets into an executive visual cockpit that enables decision-makers to filter sales metrics by time, region, and category instantly.",
    features: [
      "Interactive KPI cards for total revenue, profit margins, and return ratios",
      "Time-series trend analysis across monthly sales cycles",
      "Category and geographical slicing for granular performance inspection",
      "Data modeling with star-schema relational tables",
    ],
    technologies: ["Power BI", "Excel", "Data Modeling", "DAX", "Business Intelligence"],
    githubUrl: "https://github.com",
    liveUrl: "",
    previewType: "dashboard",
    orderIndex: 5,
  },
  {
    title: "Nexcore Workspace Telemetry",
    category: "Developer Tooling",
    subtitle: "Internal developer service health and API monitoring tool",
    description:
      "A service health monitoring tool developed during internship at Nexcore Alliance LLP to track internal API response times and database connectivity.",
    problemSolved:
      "Provided engineering teammates with immediate visibility into microservice downtime and slow database queries during sprint integration testing.",
    features: [
      "Automated periodic health-check polling across test endpoints",
      "Latency threshold breach indicators and error rate summaries",
      "Clean tabular interface for reviewing service request logs",
      "Lightweight Express middleware with minimal execution overhead",
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs"],
    githubUrl: "https://github.com",
    liveUrl: "",
    previewType: "telemetry",
    orderIndex: 6,
  },
];

const SEED_EXPERIENCE = [
  {
    role: "SDE Intern",
    organization: "Nexcore Alliance",
    period: "Sep 2026 – Present",
    location: "Remote / Hybrid",
    workMode: "Internship",
    responsibilities: [
      "Developing and maintaining full-stack application features using React.js, Node.js, Express.js, and MongoDB.",
      "Building and testing modular RESTful API endpoints with structured request validation and consistent error responses.",
      "Collaborating with senior engineers on database schema design, indexing strategies, and component reusability.",
      "Participating in agile sprint planning, daily developer syncs, and peer code reviews to maintain code quality.",
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "Git"],
    orderIndex: 1,
  },
  {
    role: "Technical Coordinator",
    organization: "College Technical Committee",
    period: "Feb 2027 – April 2027",
    location: "On-Campus",
    workMode: "College Initiative",
    responsibilities: [
      "Led the technical planning and execution for college tech symposiums, hackathons, and departmental workshops.",
      "Built and managed event registration portals, schedule tracking, and live announcements.",
      "Coordinated computer lab network infrastructure, judging platforms, and technical troubleshooting across coding events.",
      "Mentored junior students and collaborated with faculty advisors to ensure smooth technical event operations.",
    ],
    technologies: ["Technical Leadership", "Web Portals", "Event Infrastructure", "Team Coordination", "Problem-Solving"],
    orderIndex: 2,
  },
  {
    role: "Freelance Software Developer",
    organization: "Self Employed",
    period: "Feb 2027 – Present",
    location: "Remote",
    workMode: "Client Projects",
    responsibilities: [
      "Architected and delivered custom full-stack web applications for small businesses and independent clients.",
      "Built dynamic product catalogs with variant pricing, shopping carts, and test-mode payment gateway integration (Razorpay).",
      "Implemented secure authentication and session management using MongoDB and JWT tokens.",
      "Handled project communication, requirements gathering, responsive UI development, and deployment handoff.",
    ],
    technologies: ["Next.js", "React.js", "JavaScript", "Node.js", "MongoDB", "Tailwind CSS"],
    orderIndex: 3,
  },
];

const SEED_ACADEMICS = [
  {
    qualification: "B.Sc. Computer Science",
    institution: "University Affiliated College",
    duration: "2024 – 2027",
    status: "Undergraduate Student",
    relevantSubjects: [
      "Data Structures & Algorithms",
      "Database Management Systems (SQL)",
      "Object-Oriented Programming (Java/C++)",
      "Operating Systems & Architecture",
      "Software Engineering & Web Technologies",
    ],
    orderIndex: 1,
  },
  {
    qualification: "Data Science & Machine Learning",
    institution: "Heuristic Academy",
    duration: "6-Month Program",
    status: "Professional Program",
    relevantSubjects: [
      "Python for Data Science",
      "Data Analysis & Manipulation with Pandas",
      "Statistical Exploration & Visualization",
      "Machine Learning Fundamentals & Algorithms",
      "SQL Querying & Data Modeling",
    ],
    orderIndex: 2,
  },
];

const SEED_SKILLS = [
  {
    category: "Frontend Development",
    description: "Building responsive, accessible, and high-performance client interfaces.",
    skills: [
      { name: "HTML5", level: "Advanced" },
      { name: "CSS3", level: "Advanced" },
      { name: "JavaScript (ES6+)", level: "Advanced" },
      { name: "React.js", level: "Advanced" },
      { name: "Next.js", level: "Advanced" },
    ],
    orderIndex: 1,
  },
  {
    category: "Backend Development",
    description: "Designing structured APIs, middleware, and server architectures.",
    skills: [
      { name: "Node.js", level: "Advanced" },
      { name: "Express.js", level: "Advanced" },
      { name: "REST APIs", level: "Advanced" },
    ],
    orderIndex: 2,
  },
  {
    category: "Databases",
    description: "Modeling schemas, indexing data, and optimizing database queries.",
    skills: [
      { name: "MongoDB", level: "Advanced" },
      { name: "SQL", level: "Intermediate" },
    ],
    orderIndex: 3,
  },
  {
    category: "Programming & Data",
    description: "Algorithmic thinking, data manipulation, and analytical exploration.",
    skills: [
      { name: "Python", level: "Intermediate" },
      { name: "Java", level: "Basic" },
      { name: "Pandas", level: "Intermediate" },
      { name: "Excel", level: "Intermediate" },
      { name: "Power BI", level: "Intermediate" },
    ],
    orderIndex: 4,
  },
  {
    category: "Tools & Workflow",
    description: "Version control, design collaboration, and daily developer tooling.",
    skills: [
      { name: "Git", level: "Advanced" },
      { name: "GitHub", level: "Advanced" },
      { name: "Figma", level: "Intermediate" },
      { name: "VS Code", level: "Advanced" },
    ],
    orderIndex: 5,
  },
  {
    category: "AI & Emerging Technologies",
    description: "Integrating intelligent models and modern machine learning APIs.",
    skills: [
      { name: "AI API Integration", level: "Intermediate" },
      { name: "Machine Learning Fundamentals", level: "Intermediate" },
      { name: "AI-Powered App Development", level: "Intermediate" },
    ],
    orderIndex: 6,
  },
];

const seedData = async () => {
  console.log("[Seed] Clearing old collections...");
  await Project.deleteMany({});
  await Experience.deleteMany({});
  await Academic.deleteMany({});
  await Skill.deleteMany({});

  console.log("[Seed] Seeding projects...");
  await Project.insertMany(SEED_PROJECTS);

  console.log("[Seed] Seeding experiences...");
  await Experience.insertMany(SEED_EXPERIENCE);

  console.log("[Seed] Seeding academics...");
  await Academic.insertMany(SEED_ACADEMICS);

  console.log("[Seed] Seeding skills...");
  await Skill.insertMany(SEED_SKILLS);

  // Seed default admin
  const adminEmail = process.env.ADMIN_EMAIL || "admin@shahnawaz.dev";
  const adminPassword = process.env.ADMIN_PASSWORD || "admin123";
  let admin = await Admin.findOne({ email: adminEmail });
  if (!admin) {
    admin = await Admin.create({ email: adminEmail, password: adminPassword });
    console.log(`[Seed] Created default admin account: ${adminEmail}`);
  }

  return {
    projects: SEED_PROJECTS.length,
    experiences: SEED_EXPERIENCE.length,
    academics: SEED_ACADEMICS.length,
    skills: SEED_SKILLS.length,
  };
};

// If run directly from terminal: node scripts/seed.js
if (require.main === module) {
  const connectDB = async () => {
    try {
      await mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/portfolio");
      console.log("[Seed] Connected to MongoDB");
      const summary = await seedData();
      console.log("[Seed] SUCCESS! Seeded:", summary);
      process.exit(0);
    } catch (err) {
      console.error("[Seed] Error:", err.message);
      process.exit(1);
    }
  };
  connectDB();
}

module.exports = { seedData };
