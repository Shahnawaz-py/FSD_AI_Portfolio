"use client";

import { useState } from "react";
import { INDIVIDUAL_SKILLS } from "@/data/portfolioData";
import { Code2 } from "lucide-react";

export default function Skills() {
  const [selectedLevel, setSelectedLevel] = useState<"All" | "Basic" | "Intermediate" | "Advanced">("All");

  const filteredSkills = selectedLevel === "All"
    ? INDIVIDUAL_SKILLS
    : INDIVIDUAL_SKILLS.filter((skill) => skill.level === selectedLevel);

  const getSkillDevicon = (id: string) => {
    switch (id) {
      case "html":
        return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg";
      case "css":
        return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg";
      case "js":
        return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg";
      case "ts":
        return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg";
      case "react":
        return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg";
      case "next":
        return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg";
      case "three":
        return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/threejs/threejs-original.svg";
      case "tailwind":
        return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg";
      case "node":
        return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg";
      case "express":
        return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg";
      case "python":
        return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg";
      case "java":
        // Exact official Java steaming coffee cup logo
        return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg";
      case "mongo":
        return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg";
      case "sql":
        return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg";
      case "ws":
        return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/socketio/socketio-original.svg";
      case "rest":
        return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg";
      case "pandas":
        return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pandas/pandas-original.svg";
      case "git":
        return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg";
      case "figma":
        return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg";
      case "docker":
        return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg";
      default:
        return null;
    }
  };

  const renderSkillIcon = (id: string, name: string) => {
    // Official SVG for Power BI
    if (id === "powerbi") {
      return (
        <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none">
          <rect x="3" y="11" width="4" height="10" rx="1" fill="#F2C811" />
          <rect x="10" y="7" width="4" height="14" rx="1" fill="#E8B308" />
          <rect x="17" y="3" width="4" height="18" rx="1" fill="#CA8A04" />
        </svg>
      );
    }

    // Official OpenAI / AI API vector mark
    if (id === "ai") {
      return (
        <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="#10A37F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" stroke="#10A37F" strokeWidth="1.5" />
          <path d="M12 7v10M7 12h10" stroke="#10A37F" strokeWidth="2" />
        </svg>
      );
    }

    const deviconUrl = getSkillDevicon(id);
    if (deviconUrl) {
      return (
        <img
          src={deviconUrl}
          alt={`${name} logo`}
          className="h-8 w-8 object-contain"
          loading="lazy"
        />
      );
    }

    return <Code2 className="h-8 w-8 text-[#356DF3]" />;
  };

  return (
    <section id="skills" className="relative py-20 lg:py-28 bg-[#f8f9fb] border-t border-[#e4e7ec]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="text-base sm:text-lg font-bold text-[#356df3] tracking-normal mb-2 inline-block">
              My Toolkit
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#101828] tracking-tight">
              Technologies I Work With
            </h2>
          </div>

          {/* Compact Filters: All, Basic, Intermediate, Advance */}
          <div className="inline-flex items-center p-1 rounded-xl bg-white border border-[#e4e7ec] shadow-2xs self-start md:self-auto gap-0.5">
            {(["All", "Basic", "Intermediate", "Advanced"] as const).map((lvl) => {
              const isSelected = selectedLevel === lvl;
              const label = lvl === "Advanced" ? "Advance" : lvl;
              const count = lvl === "All" ? INDIVIDUAL_SKILLS.length : INDIVIDUAL_SKILLS.filter((s) => s.level === lvl).length;

              return (
                <button
                  key={lvl}
                  onClick={() => setSelectedLevel(lvl)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${isSelected
                    ? "bg-[#101828] text-white shadow-xs font-semibold"
                    : "text-[#667085] hover:text-[#101828] hover:bg-[#f8f9fb]"
                    }`}
                >
                  <span>{label}</span>
                  <span className={`text-[10px] font-mono ${isSelected ? "text-slate-300" : "text-[#98a2b3]"}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Individual Skills Grid with Larger Icons, Names & Expertise Level */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-5">
          {filteredSkills.map((skill) => (
            <div
              key={skill.id}
              className="editorial-card p-4 sm:p-5 bg-white border border-[#e4e7ec] rounded-2xl hover:border-[#356df3]/40 hover:-translate-y-1.5 transition-all duration-200 shadow-2xs group flex flex-col items-center justify-center text-center gap-2"
            >
              {/* Devicon Logo Container */}
              <div className="h-14 w-14 rounded-2xl bg-[#f8f9fb] border border-[#e4e7ec] group-hover:bg-white group-hover:border-[#cbd5e1] group-hover:shadow-xs transition-all flex items-center justify-center shrink-0 mb-1">
                {renderSkillIcon(skill.id, skill.name)}
              </div>

              {/* Name of Skill */}
              <h3 className="text-sm sm:text-base font-bold text-[#101828] group-hover:text-[#356df3] transition-colors tracking-tight">
                {skill.name}
              </h3>

              {/* Expertise Level in Brackets */}
              <span className="text-[11px] sm:text-xs font-mono text-[#667085] group-hover:text-[#356df3] transition-colors">
                ({skill.level === "Advanced" ? "advance" : skill.level.toLowerCase()})
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
