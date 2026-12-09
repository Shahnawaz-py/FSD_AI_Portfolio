export type ProjectCategory = "All" | "Internship" | "College" | "Freelance" | "Self Made";

export interface ProjectItem {
  id: string;
  title: string;
  category: "Internship" | "College" | "Freelance" | "Self Made";
  subtitle: string;
  description: string;
  problemSolved: string;
  features: string[];
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  previewType: "chat" | "ecommerce" | "edtech" | "analytics" | "dashboard" | "telemetry";
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  workMode: string;
  responsibilities: string[];
  technologies: string[];
}

export interface AcademicItem {
  id: string;
  qualification: string;
  institution: string;
  duration: string;
  status?: string;
  relevantSubjects: string[];
  certificateUrl?: string;
}

export interface SkillGroup {
  category: string;
  description: string;
  skills: { name: string; tag?: string }[];
}

export interface IndividualSkill {
  id: string;
  name: string;
  category: "All" | "Frontend" | "Backend" | "Languages" | "Databases" | "Data & AI" | "Tools";
  tag: string;
  color: string;
  level: "Basic" | "Intermediate" | "Advanced";
}

export const PERSONAL_INFO = {
  name: "Shahnawaz",
  initials: "SS",
  title: "Software Engineer · Full-Stack Developer",
  eyebrow: "Software Engineer · Full-Stack Developer",
  headline: "Building Digital Products · Solving Real Problems",
  summary:
    "I am a software engineer focused on building robust web applications, scalable backend systems, and responsive digital products. I specialize in turning complex product requirements into clean, reliable, and maintainable software.",
  technicalIdentity: "Full-Stack Development · Backend Engineering · AI Applications",
  availability: "Available for Full-Time Roles & Internships",
  email: "shahnawaz.swe@gmail.com",
  linkedin: "https://www.linkedin.com/in/shahnawaz-shaikh3",
  github: "https://github.com/Shahnawaz-py",
  whatsapp:
    "https://wa.me/918268361381?text=Hi%20Shahnawaz,%20I%20saw%20your%20software%20engineering%20portfolio!",
  resumeUrl: "#contact",
  location: "India (Open to Remote & Relocation)",
};

export const ABOUT_DATA = {
  sectionLabel: "About Me",
  heading: "More Than Just Writing Code",
  story: [
    "I am a Computer Science undergraduate and software developer focused on building products that combine robust engineering with meaningful user experiences.",
    "My background spans full-stack development, freelance applications, independent software projects, and data-focused analysis.",
    "I enjoy dissecting how systems work under the hood, solving complex architectural challenges, and creating software that delivers immediate practical utility.",
    "My primary technical interests center on backend engineering, scalable architectures, and practical AI application integration.",
  ],
  infoPanel: [
    { label: "Current Role", value: "MERN Stack Development Intern" },
    { label: "Organization", value: "Nexcore Alliance LLP" },
    { label: "Education", value: "B.Sc. Computer Science (In progress)" },
    { label: "Technical Focus", value: "Full-Stack Development" },
    { label: "Additional Interest", value: "AI Application Development" },
    { label: "Experience", value: "Internship & Freelance Development" },
  ],
  approach: [
    {
      step: "01",
      title: "Understand the problem first",
      description: "Analyze the real user and business constraints before writing code.",
    },
    {
      step: "02",
      title: "Design before implementation",
      description: "Map data models, APIs, and component boundaries cleanly upfront.",
    },
    {
      step: "03",
      title: "Build maintainable solutions",
      description: "Write clean, type-safe, and self-documenting code built to evolve.",
    },
    {
      step: "04",
      title: "Test and improve continuously",
      description: "Validate edge cases, optimize performance, and iterate based on real usage.",
    },
  ],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Frontend Development",
    description: "Building responsive, accessible, and high-performance client interfaces.",
    skills: [
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "JavaScript (ES6+)" },
      { name: "React.js" },
      { name: "Next.js" },
    ],
  },
  {
    category: "Backend Development",
    description: "Designing structured APIs, middleware, and server architectures.",
    skills: [
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "REST APIs" },
    ],
  },
  {
    category: "Databases",
    description: "Modeling schemas, indexing data, and optimizing database queries.",
    skills: [
      { name: "MongoDB" },
      { name: "SQL" },
    ],
  },
  {
    category: "Programming & Data",
    description: "Algorithmic thinking, data manipulation, and analytical exploration.",
    skills: [
      { name: "Python" },
      { name: "Java" },
      { name: "Pandas" },
      { name: "Excel" },
      { name: "Power BI" },
    ],
  },
  {
    category: "Tools & Workflow",
    description: "Version control, design collaboration, and daily developer tooling.",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "Figma" },
      { name: "VS Code" },
    ],
  },
  {
    category: "AI & Emerging Technologies",
    description: "Integrating intelligent models and modern machine learning APIs.",
    skills: [
      { name: "AI API Integration" },
      { name: "Machine Learning Fundamentals" },
      { name: "AI-Powered App Development" },
    ],
  },
];

export const INDIVIDUAL_SKILLS: IndividualSkill[] = [
  { id: "html", name: "HTML5", category: "Frontend", tag: "Markup", color: "#E34F26", level: "Advanced" },
  { id: "css", name: "CSS3", category: "Frontend", tag: "Styling", color: "#1572B6", level: "Advanced" },
  { id: "js", name: "JavaScript", category: "Languages", tag: "ES6+ / Web", color: "#F7DF1E", level: "Advanced" },
  { id: "ts", name: "TypeScript", category: "Languages", tag: "Type System", color: "#3178C6", level: "Intermediate" },
  { id: "react", name: "React.js", category: "Frontend", tag: "UI Library", color: "#61DAFB", level: "Advanced" },
  { id: "next", name: "Next.js", category: "Frontend", tag: "Full-Stack / SSR", color: "#000000", level: "Advanced" },
  { id: "three", name: "Three.js", category: "Frontend", tag: "3D / WebGL", color: "#000000", level: "Basic" },
  { id: "tailwind", name: "Tailwind CSS", category: "Frontend", tag: "Utility CSS", color: "#06B6D4", level: "Advanced" },
  { id: "node", name: "Node.js", category: "Backend", tag: "Runtime", color: "#339933", level: "Advanced" },
  { id: "express", name: "Express.js", category: "Backend", tag: "REST API", color: "#344054", level: "Advanced" },
  { id: "python", name: "Python", category: "Languages", tag: "Core / Data / AI", color: "#3776AB", level: "Intermediate" },
  { id: "java", name: "Java", category: "Languages", tag: "OOP / Systems", color: "#EA2D2E", level: "Basic" },
  { id: "mongo", name: "MongoDB", category: "Databases", tag: "NoSQL DB", color: "#47A248", level: "Advanced" },
  { id: "sql", name: "SQL", category: "Databases", tag: "Relational DB", color: "#336791", level: "Intermediate" },
  { id: "ws", name: "WebSockets", category: "Backend", tag: "Real-Time", color: "#356DF3", level: "Intermediate" },
  { id: "rest", name: "REST APIs", category: "Backend", tag: "Architecture", color: "#12B76A", level: "Advanced" },
  { id: "pandas", name: "Pandas", category: "Data & AI", tag: "Data Analysis", color: "#150458", level: "Intermediate" },
  { id: "powerbi", name: "Power BI", category: "Data & AI", tag: "BI Dashboard", color: "#F2C811", level: "Intermediate" },
  { id: "ai", name: "AI & LLM APIs", category: "Data & AI", tag: "Integration", color: "#7A5AF8", level: "Intermediate" },
  { id: "git", name: "Git & GitHub", category: "Tools", tag: "Version Control", color: "#F05032", level: "Advanced" },
  { id: "figma", name: "Figma", category: "Tools", tag: "UI/UX Design", color: "#F24E1E", level: "Intermediate" },
  { id: "docker", name: "Docker", category: "Tools", tag: "Containers", color: "#2496ED", level: "Basic" },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "proj-1",
    title: "Clash of Chats",
    category: "Self Made",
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
  },
  {
    id: "proj-2",
    title: "DryVex",
    category: "Freelance",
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
  },
  {
    id: "proj-3",
    title: "LearnX",
    category: "College",
    subtitle: "Structured EdTech and course management system",
    description:
      "An educational platform engineered for structured learning delivery, module progression tracking, and student resource management.",
    problemSolved:
      "Centralizes educational materials, lecture outlines, and interactive quiz submissions into a distraction-free web environment for students and faculty.",
    features: [
      "Curriculum module structuring and video lesson player",
      "Student learning progression tracking",
      "Integrated resource downloads and notes repository",
      "Responsive design optimized for laptop and mobile access",
    ],
    technologies: ["React.js", "JavaScript", "Node.js", "MongoDB", "CSS3"],
    githubUrl: "https://github.com",
    liveUrl: "https://github.com",
    previewType: "edtech",
  },
  {
    id: "proj-4",
    title: "Superstore Data Analysis",
    category: "Self Made",
    subtitle: "Exploratory business data analytics and insights pipeline",
    description:
      "A data science project focused on parsing retail business records, evaluating regional sales performance, and identifying operational profit opportunities.",
    problemSolved:
      "Identified hidden loss-making product categories and regional shipping delays by applying statistical analysis and visual trend extraction to 10,000+ sales records.",
    features: [
      "Data cleaning, missing value imputation, and type normalization",
      "Regional profitability and shipping mode correlation analysis",
      "Customer segment purchase frequency modeling",
      "Visual exploratory reports highlighting actionable retail insights",
    ],
    technologies: ["Python", "Pandas", "Matplotlib", "Seaborn", "Jupyter Notebook"],
    githubUrl: "https://github.com",
    previewType: "analytics",
  },
  {
    id: "proj-5",
    title: "E-Commerce Power BI Dashboard",
    category: "College",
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
    previewType: "dashboard",
  },
  {
    id: "proj-6",
    title: "Nexcore Workspace Telemetry",
    category: "Internship",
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
    previewType: "telemetry",
  },
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: "exp-1",
    role: "MERN Stack Developer Intern",
    organization: "Nexcore Alliance LLP",
    period: "2024 to Present",
    location: "Remote / Hybrid",
    workMode: "Internship",
    responsibilities: [
      "Developing and maintaining full-stack application features using React.js, Node.js, Express.js, and MongoDB.",
      "Building and testing modular RESTful API endpoints with structured request validation and consistent error responses.",
      "Collaborating with senior engineers on database schema design, indexing strategies, and component reusability.",
      "Participating in agile sprint planning, daily developer syncs, and peer code reviews to maintain code quality.",
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "Git"],
  },
  {
    id: "exp-2",
    role: "Freelance Software Developer",
    organization: "Independent Client Work",
    period: "2023 to 2024",
    location: "Remote",
    workMode: "Client Projects",
    responsibilities: [
      "Architected and delivered custom full-stack web applications for small businesses and independent clients.",
      "Built dynamic product catalogs with variant pricing, shopping carts, and test-mode payment gateway integration (Razorpay).",
      "Implemented secure authentication and session management using MongoDB and JWT tokens.",
      "Handled project communication, requirements gathering, responsive UI development, and deployment handoff.",
    ],
    technologies: ["Next.js", "React.js", "JavaScript", "Node.js", "MongoDB", "Tailwind CSS"],
  },
];

export const ACADEMICS_DATA: AcademicItem[] = [
  {
    id: "acad-1",
    qualification: "B.Sc. Computer Science",
    institution: "University Affiliated College",
    duration: "2024 to 2027",
    status: "Undergraduate / Final-Year Student",
    relevantSubjects: [
      "Data Structures & Algorithms",
      "Database Management Systems (SQL)",
      "Object-Oriented Programming (Java/C++)",
      "Operating Systems & Architecture",
      "Software Engineering & Web Technologies",
    ],
  },
  {
    id: "acad-2",
    qualification: "Data Science & Machine Learning",
    institution: "Heuristic Academy",
    duration: "6-Month Program",
    status: "Professional Certification",
    relevantSubjects: [
      "Python for Data Science",
      "Data Analysis & Manipulation with Pandas",
      "Statistical Exploration & Visualization",
      "Machine Learning Fundamentals & Algorithms",
      "SQL Querying & Data Modeling",
    ],
  },
];

