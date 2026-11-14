"use client";

import { useState, useEffect } from "react";
import { PROJECTS_DATA, ProjectItem, ProjectCategory } from "@/data/portfolioData";
import {
  ExternalLink,
  ArrowUpRight,
  MessageSquare,
  ShoppingBag,
  GraduationCap,
  BarChart3,
  PieChart,
  Activity,
  Calendar,
  ChevronDown,
} from "lucide-react";
import { GithubIcon } from "@/components/SocialIcons";

export default function Projects() {
  const [projectsList, setProjectsList] = useState<ProjectItem[]>(PROJECTS_DATA);
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("All");
  const [expandedCardIds, setExpandedCardIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    fetch("http://localhost:5000/api/projects")
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error("Offline");
      })
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setProjectsList(data);
        }
      })
      .catch(() => {});
  }, []);

  const toggleExpand = (id: string) => {
    setExpandedCardIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const categories: ProjectCategory[] = ["All", "Internship", "College", "Freelance", "Self Made"];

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
    switch (project.id) {
      case "proj-1":
        return [
          "Eliminates latency in multi-user conversations through real-time WebSocket state synchronization.",
          "Automates scheduled messaging and manages friend circles with instant presence indicators.",
        ];
      case "proj-2":
        return [
          "Solves dynamic pricing calculations for products sold across variable weight tiers (250g, 500g, and 1kg).",
          "Streamlines customer checkout with secure Razorpay payment processing and MongoDB session authentication.",
        ];
      case "proj-3":
        return [
          "Centralizes educational materials, lecture outlines, and interactive quiz assessments.",
          "Delivers structured module progression tracking within a clean, distraction-free environment.",
        ];
      case "proj-4":
        return [
          "Identifies hidden loss-making product categories and shipping delays across 10,000+ retail sales records.",
          "Provides statistical correlation insights to optimize regional operational margins.",
        ];
      case "proj-5":
        return [
          "Transforms disconnected transactional spreadsheets into an interactive executive analytics dashboard.",
          "Enables instant slicing of revenue, return rates, and profit margins using star-schema data modeling.",
        ];
      case "proj-6":
        return [
          "Provides engineering teams with instant visibility into microservice latency and database query bottlenecks.",
          "Monitors performance threshold breaches through automated periodic health-check polling.",
        ];
      default:
        return [project.problemSolved];
    }
  };

  const renderProjectVisual = (project: ProjectItem) => {
    switch (project.previewType) {
      case "chat":
        return (
          <div className="w-full h-44 bg-[#0f172a] rounded-t-xl p-3.5 sm:p-4 flex flex-col justify-between text-white font-sans border-b border-[#e4e7ec] overflow-hidden">
            <div className="flex items-center justify-between pb-2 border-b border-slate-700/60">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
                <span className="text-xs font-semibold">Engineering Guild #general</span>
              </div>
              <span className="text-[10px] font-mono text-slate-400">WebSocket Live</span>
            </div>
            <div className="space-y-2 text-xs">
              <div className="bg-slate-800/80 rounded-md p-2 max-w-[85%]">
                <span className="text-[10px] text-[#356df3] font-semibold block">Alex (Tech Lead)</span>
                Sprint release v2.4 passed all staging tests!
              </div>
              <div className="bg-[#356df3] rounded-md p-2 max-w-[80%] ml-auto text-white">
                <div className="flex items-center justify-between text-[10px] opacity-80 mb-0.5">
                  <span>Scheduled Message</span>
                  <Calendar className="h-3 w-3" />
                </div>
                Database migrations &amp; Redis caching deployed.
              </div>
            </div>
          </div>
        );

      case "ecommerce":
        return (
          <div className="w-full h-44 bg-gradient-to-br from-slate-900 to-slate-800 rounded-t-xl p-3.5 sm:p-4 flex flex-col justify-between text-white border-b border-[#e4e7ec] overflow-hidden">
            <div className="flex items-center justify-between text-xs pb-2 border-b border-slate-700">
              <span className="font-semibold text-emerald-400 flex items-center gap-1.5 text-xs">
                <ShoppingBag className="h-3.5 w-3.5" /> DryVex Food Store
              </span>
              <span className="text-[10px] font-mono text-slate-400">Razorpay Active</span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className="p-2 rounded bg-slate-800/90 border border-slate-700">
                <span className="text-[10px] text-slate-400 block">250g</span>
                <span className="font-bold text-white text-xs">₹199</span>
              </div>
              <div className="p-2 rounded bg-[#356df3]/20 border border-[#356df3] text-white">
                <span className="text-[10px] text-[#93c5fd] block">500g</span>
                <span className="font-bold text-xs">₹349</span>
              </div>
              <div className="p-2 rounded bg-slate-800/90 border border-slate-700">
                <span className="text-[10px] text-slate-400 block">1kg</span>
                <span className="font-bold text-white text-xs">₹649</span>
              </div>
            </div>
            <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-slate-800/60">
              <span>Dynamic Weight Pricing</span>
              <span className="text-emerald-400 font-mono">100% Reconciled</span>
            </div>
          </div>
        );

      case "edtech":
        return (
          <div className="w-full h-44 bg-[#1e293b] rounded-t-xl p-3.5 sm:p-4 flex flex-col justify-between text-white border-b border-[#e4e7ec] overflow-hidden">
            <div className="flex items-center justify-between text-xs pb-2 border-b border-slate-700">
              <span className="font-semibold flex items-center gap-1.5 text-amber-300 text-xs">
                <GraduationCap className="h-3.5 w-3.5" /> LearnX Course Engine
              </span>
              <span className="text-[10px] font-mono text-slate-400">Module 4 of 12</span>
            </div>
            <div className="space-y-2">
              <div className="p-2.5 rounded bg-slate-800/80 border border-slate-700">
                <div className="flex justify-between text-[11px] mb-1.5">
                  <span className="font-medium text-slate-200">Data Structures: Graph Traversals</span>
                  <span className="text-emerald-400 font-mono">82%</span>
                </div>
                <div className="w-full bg-slate-700 h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-400 h-full w-[82%]"></div>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 pt-1 border-t border-slate-800/60">
              <span>Interactive Notes &amp; Quizzes</span>
              <span className="text-amber-400">Progress Synced</span>
            </div>
          </div>
        );

      case "analytics":
        return (
          <div className="w-full h-44 bg-[#090d16] rounded-t-xl p-3.5 sm:p-4 flex flex-col justify-between text-white border-b border-[#e4e7ec] overflow-hidden">
            <div className="flex items-center justify-between text-xs pb-2 border-b border-slate-800">
              <span className="font-semibold flex items-center gap-1.5 text-cyan-400 text-xs">
                <BarChart3 className="h-3.5 w-3.5" /> Retail Sales Exploration
              </span>
              <span className="text-[10px] font-mono text-slate-400">Python · Pandas</span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className="p-2 rounded bg-slate-900 border border-slate-800">
                <span className="text-[10px] text-slate-400 block">Total Revenue</span>
                <span className="font-bold text-white font-mono text-xs">$2.29M</span>
              </div>
              <div className="p-2 rounded bg-slate-900 border border-slate-800">
                <span className="text-[10px] text-slate-400 block">Profit Margin</span>
                <span className="font-bold text-emerald-400 font-mono text-xs">+12.4%</span>
              </div>
              <div className="p-2 rounded bg-slate-900 border border-slate-800">
                <span className="text-[10px] text-slate-400 block">Risk Region</span>
                <span className="font-bold text-rose-400 font-mono text-xs">Central</span>
              </div>
            </div>
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 pt-1 border-t border-slate-800/60">
              <span>10,000+ Records Analyzed</span>
              <span className="text-cyan-300">Actionable Cost Insights</span>
            </div>
          </div>
        );

      case "dashboard":
        return (
          <div className="w-full h-44 bg-[#182230] rounded-t-xl p-3.5 sm:p-4 flex flex-col justify-between text-white border-b border-[#e4e7ec] overflow-hidden">
            <div className="flex items-center justify-between text-xs pb-2 border-b border-slate-700">
              <span className="font-semibold flex items-center gap-1.5 text-amber-300 text-xs">
                <PieChart className="h-3.5 w-3.5" /> Power BI Cockpit
              </span>
              <span className="text-[10px] font-mono text-slate-400">Star Schema</span>
            </div>
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between items-center p-1.5 rounded bg-slate-800/80 text-[11px]">
                <span className="text-slate-300">Technology Sales</span>
                <span className="font-mono text-emerald-400 font-semibold">$836k (41%)</span>
              </div>
              <div className="flex justify-between items-center p-1.5 rounded bg-slate-800/80 text-[11px]">
                <span className="text-slate-300">Furniture Sales</span>
                <span className="font-mono text-amber-300 font-semibold">$742k (36%)</span>
              </div>
            </div>
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 pt-1 border-t border-slate-800/60">
              <span>DAX Measures Modeled</span>
              <span className="text-emerald-400">Multi-Channel Slicers</span>
            </div>
          </div>
        );

      case "telemetry":
        return (
          <div className="w-full h-44 bg-[#0b0f19] rounded-t-xl p-3.5 sm:p-4 flex flex-col justify-between text-white border-b border-[#e4e7ec] overflow-hidden">
            <div className="flex items-center justify-between text-xs pb-2 border-b border-slate-800">
              <span className="font-semibold flex items-center gap-1.5 text-blue-400 text-xs">
                <Activity className="h-3.5 w-3.5" /> Nexcore Telemetry
              </span>
              <span className="text-[10px] font-mono text-emerald-400">● 100% Healthy</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2 rounded bg-slate-900 border border-slate-800">
                <span className="text-[10px] text-slate-400 block">Avg REST Latency</span>
                <span className="font-bold text-white font-mono text-xs">38ms</span>
              </div>
              <div className="p-2 rounded bg-slate-900 border border-slate-800">
                <span className="text-[10px] text-slate-400 block">MongoDB Status</span>
                <span className="font-bold text-emerald-400 font-mono text-xs">Connected</span>
              </div>
            </div>
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 pt-1 border-t border-slate-800/60">
              <span>Service Health Monitor</span>
              <span className="text-blue-300">P99 Alerts Active</span>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <section id="projects" className="relative py-20 lg:py-28 bg-white border-t border-[#e4e7ec]">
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
                  ? PROJECTS_DATA.length
                  : PROJECTS_DATA.filter((p) => p.category === cat).length;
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
          {filteredProjects.map((project) => {
            const isExpanded = !!expandedCardIds[project.id];

            return (
              <div
                key={project.id}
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
                            title="Live Demo"
                          >
                            <span>Demo</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Small subtitle line below name */}
                    <p className="text-xs text-[#667085] font-medium leading-normal">
                      {project.subtitle}
                    </p>

                    {/* Interactive Downwards Arrow Toggle Button */}
                    <div className="mt-3.5 pt-2.5 border-t border-[#f2f4f7]">
                      <button
                        onClick={() => toggleExpand(project.id)}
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
      </div>
    </section>
  );
}
