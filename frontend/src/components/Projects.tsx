"use client";

import { useState, useEffect } from "react";
import { ProjectItem, ProjectCategory } from "@/data/portfolioData";
import {
  ArrowUpRight,
  ChevronDown,
} from "lucide-react";
import { GithubIcon } from "@/components/SocialIcons";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export default function Projects() {
  const [projectsList, setProjectsList] = useState<ProjectItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [expandedCardIds, setExpandedCardIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    fetch(`${API_BASE}/projects`)
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error("Failed to load projects");
      })
      .then((data) => {
        if (Array.isArray(data)) {
          setProjectsList(data);
        } else {
          setProjectsList([]);
        }
      })
      .catch(() => {
        setProjectsList([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const toggleExpand = (id: string) => {
    setExpandedCardIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const categories = Array.from(
    new Set([
      "All",
      "Internship",
      "College",
      "Freelance",
      ...projectsList.map((p) => p.category).filter(Boolean),
    ])
  );

  const filteredProjects = projectsList.filter((project) => {
    if (activeFilter === "All") return true;
    return project.category === activeFilter;
  });

  const getCategoryBadgeClass = (category: string) => {
    switch (category) {
      case "Internship":
        return "bg-blue-50 text-[#356df3] border-blue-200";
      case "Freelance":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "College":
        return "bg-amber-50 text-amber-700 border-amber-200";
      case "Self Made":
        return "bg-purple-50 text-purple-700 border-purple-200";
      default:
        return "bg-slate-50 text-slate-700 border-slate-200";
    }
  };

  const getProblemSolvedPoints = (project: ProjectItem): string[] => {
    return project.problemSolved
      ? project.problemSolved.split("\n").map((s) => s.trim()).filter(Boolean)
      : [];
  };

  const renderProjectVisual = (project: ProjectItem & { image?: string }) => {
    if (project.image) {
      return (
        <div className="h-44 w-full bg-[#f8f9fb] border-b border-[#e4e7ec] overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </div>
      );
    }

    return (
      <div className="h-44 w-full bg-[#f8f9fb] border-b border-[#e4e7ec] flex items-center justify-center text-xs font-mono text-[#98a2b3]">
        No image uploaded
      </div>
    );
  };

  return (
    <section id="projects" className="relative py-20 lg:py-28 bg-[#e4e7ec]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="text-base sm:text-lg font-bold text-[#356df3] tracking-normal mb-2 inline-block">
              My Projects
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#101828] tracking-tight">
              Things I&apos;ve Built
            </h2>
          </div>

          {/* 5 Functional Filter Buttons */}
          <div className="flex items-center gap-1 bg-[#f8f9fb] p-1 rounded-xl border border-[#e4e7ec] self-start md:self-auto overflow-x-auto max-w-full">
            {categories.map((cat) => {
              const count =
                cat === "All"
                  ? projectsList.length
                  : projectsList.filter((p) => p.category === cat).length;
              const isSelected = activeFilter === cat;

              return (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${isSelected
                    ? "bg-[#101828] text-white shadow-xs"
                    : "text-[#667085] hover:text-[#101828] hover:bg-white"
                    }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${isSelected ? "bg-white/20 text-white" : "bg-white text-[#667085] border border-[#e4e7ec]"
                      }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Compact Responsive Project Grid with Expandable Cards */}
        {loading ? (
          <div className="py-12 text-center text-sm text-[#667085] bg-[#f8f9fb] border border-[#e4e7ec] rounded-2xl">
            Loading projects...
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="py-12 text-center text-sm text-[#667085] bg-[#f8f9fb] border border-[#e4e7ec] rounded-2xl">
            No projects yet
          </div>
        ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
          {filteredProjects.map((project, index) => {
            const projKey = (project as ProjectItem & { _id?: string })._id || project.id || String(index);
            const isExpanded = !!expandedCardIds[projKey];

            return (
              <div
                key={projKey}
                className="editorial-card editorial-card-hover overflow-hidden flex flex-col justify-between group transition-all duration-300"
              >
                {/* 1. Image / Visual Mockup */}
                <div>
                  {renderProjectVisual(project)}

                  {/* Card Content Body */}
                  <div className="p-4 sm:p-5">
                    {/* Title & Action Links (No Eyebrow Tag) */}
                    <div className="flex items-start justify-between gap-3 mb-1">
                      <h3 className="text-base sm:text-lg font-bold text-[#101828] tracking-tight group-hover:text-[#356df3] transition-colors leading-snug">
                        {project.title}
                      </h3>

                      <div className="flex items-center gap-1.5 shrink-0 mt-0.5">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1 rounded-md text-[#667085] hover:text-[#101828] hover:bg-[#f8f9fb] transition-colors"
                            aria-label={`View ${project.title} on GitHub`}
                            title="GitHub Source"
                          >
                            <GithubIcon className="h-3.5 w-3.5" />
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-0.5 text-[11px] font-medium text-[#356df3] hover:underline"
                            aria-label={`Open ${project.title} live demo`}
                            title="Live Project"
                          >
                            <span>Link</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Description below title */}
                    <p className="text-xs text-[#667085] font-medium leading-normal">
                      {project.description || project.subtitle}
                    </p>

                    {/* Interactive Downwards Arrow Toggle Button */}
                    <div className="mt-3.5 pt-2.5 border-t border-[#f2f4f7]">
                      <button
                        onClick={() => toggleExpand(projKey)}
                        className="w-full py-1.5 px-2.5 rounded-lg bg-[#f8f9fb] hover:bg-[#f2f4f7] border border-[#e4e7ec] flex items-center justify-between text-xs text-[#475467] hover:text-[#101828] transition-all group/btn"
                        aria-expanded={isExpanded}
                        aria-label={isExpanded ? "Hide project details" : "View project details"}
                      >
                        <span className="text-[11px] font-mono font-medium text-[#667085] group-hover/btn:text-[#101828]">
                          {isExpanded ? "Hide Details" : "View Details & Stack"}
                        </span>
                        <div
                          className={`p-1 rounded-md border transition-all duration-300 shadow-2xs ${isExpanded
                            ? "rotate-180 bg-[#356df3] text-white border-[#356df3]"
                            : "bg-white text-[#667085] border-[#e4e7ec] group-hover/btn:text-[#101828]"
                            }`}
                        >
                          <ChevronDown className="h-3.5 w-3.5" />
                        </div>
                      </button>
                    </div>

                    {/* Expandable Section: Problem Solved & Skills Used */}
                    <div
                      className={`grid transition-all duration-300 ease-in-out overflow-hidden ${isExpanded
                        ? "grid-rows-[1fr] opacity-100 mt-3 pt-3 border-t border-[#e4e7ec]"
                        : "grid-rows-[0fr] opacity-0"
                        }`}
                    >
                      <div className="overflow-hidden space-y-3.5">
                        {/* 4. Problem Solved in Bullet Points */}
                        <div>
                          <span className="text-xs font-mono font-bold text-[#356df3] block mb-1.5">
                            Problem Solved:
                          </span>
                          <ul className="space-y-1.5 text-xs text-[#475467]">
                            {getProblemSolvedPoints(project).map((point, idx) => (
                              <li key={idx} className="flex items-start gap-2 leading-relaxed">
                                <span className="text-[#356df3] font-bold text-xs mt-0.5">&bull;</span>
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* 5. Skills used in small square divs */}
                        <div>
                          <span className="text-xs font-mono font-bold text-[#356df3] block mb-1.5">
                            Applied Technologies:
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {project.technologies.map((tech) => (
                              <div
                                key={tech}
                                className="h-6 px-2 rounded-md bg-white border border-[#e4e7ec] text-[10px] font-mono font-medium text-[#344054] inline-flex items-center justify-center hover:border-[#356df3]/40 transition-colors shadow-2xs"
                              >
                                {tech}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        )}
      </div>
    </section>
  );
}
