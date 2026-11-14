"use client";

import { useState, useEffect } from "react";
import { CheckCircle2 } from "lucide-react";

interface ExperienceItem {
  _id?: string;
  id?: string;
  role: string;
  organization: string;
  period: string;
  location?: string;
  workMode?: string;
  responsibilities: string[];
  technologies: string[];
}

const DEFAULT_EXPERIENCE: ExperienceItem[] = [
  {
    id: "exp-1",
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
  },
  {
    id: "exp-2",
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
  },
  {
    id: "exp-3",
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
  },
];

export default function Experience() {
  const [items, setItems] = useState<ExperienceItem[]>(DEFAULT_EXPERIENCE);

  useEffect(() => {
    fetch("http://localhost:5000/api/experience")
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error("Offline");
      })
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setItems(data);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <section id="experience" className="relative py-20 lg:py-28 bg-[#f8f9fb] border-t border-[#e4e7ec]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-12 sm:mb-16">
          <span className="text-base sm:text-lg font-bold text-[#356df3] tracking-normal mb-2 inline-block">
            My Experience
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#101828] tracking-tight">
            Where I&apos;ve Applied My Skills
          </h2>
        </div>

        {/* Experience Timeline */}
        <div className="relative border-l border-[#d0d5dd] ml-3 sm:ml-6 pl-6 sm:pl-10 space-y-10 sm:space-y-12">
          {items.map((exp, idx) => (
            <div key={exp._id || exp.id || idx} className="relative group">
              {/* Timeline Indicator Dot */}
              <div className="absolute -left-6 sm:-left-10 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center h-5 w-5 rounded-full bg-white border-2 border-[#356df3] shadow-xs group-hover:scale-110 transition-transform">
                <div className="h-2 w-2 rounded-full bg-[#356df3]" />
              </div>

              {/* Experience Card */}
              <div className="editorial-card p-6 sm:p-8 bg-white border border-[#e4e7ec] shadow-xs hover:border-[#cbd5e1] hover:shadow-md transition-all">
                {/* Header Information */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 pb-5 border-b border-[#f2f4f7]">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#101828] tracking-tight mt-1.5">
                      {exp.role}
                    </h3>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 text-sm text-[#475467]">
                      <span className="font-semibold text-[#101828] flex items-center gap-1.5">
                        {exp.organization}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs font-mono font-medium text-[#475467] bg-[#f8f9fb] px-3 py-1.5 rounded-md border border-[#e4e7ec] self-start">
                    <span>{exp.period}</span>
                  </div>
                </div>

                {/* Key Deliverables & Responsibilities */}
                <div className="mt-5">
                  <h4 className="text-xs font-bold text-black mb-3">
                    Key Responsibilities &amp; Deliverables
                  </h4>
                  <ul className="space-y-2.5">
                    {exp.responsibilities.map((resp, rIdx) => (
                      <li key={rIdx} className="flex items-start gap-2.5 text-sm text-[#344054] leading-relaxed">
                        <CheckCircle2 className="h-4 w-4 text-[#356df3] shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies Used */}
                {exp.technologies && exp.technologies.length > 0 && (
                  <div className="mt-6 pt-5 border-t border-[#f2f4f7] flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono text-black mr-1">Technologies:</span>
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-[#f8f9fb] text-[#344054] border border-[#e4e7ec]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
