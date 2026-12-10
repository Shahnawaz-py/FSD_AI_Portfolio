"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import { ProjectItem, ProjectCategory } from "@/data/portfolioData";
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  X,
} from "lucide-react";
import { GithubIcon } from "@/components/SocialIcons";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
const HORIZONTAL_SCROLL_DELAY_PX = 220;

export default function Projects() {
  const [projectsList, setProjectsList] = useState<ProjectItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [scrollMetrics, setScrollMetrics] = useState<{ maxScrollX: number; sectionHeight: number | null }>({
    maxScrollX: 0,
    sectionHeight: null,
  });

  const sectionRef = useRef<HTMLElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  const syncTrackTransform = useCallback((maxX: number) => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const vh = window.innerHeight || 800;
    const scrollableDistance = Math.max(0, section.offsetHeight - vh);

    if (maxX <= 0 || scrollableDistance <= 0) {
      track.style.transform = "translate3d(0px, 0, 0)";
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = "scaleX(0)";
      }
      return;
    }

    const rect = section.getBoundingClientRect();
    const scrolled = Math.max(0, Math.min(scrollableDistance, -rect.top));
    const effectiveDistance = Math.max(1, scrollableDistance - HORIZONTAL_SCROLL_DELAY_PX);
    const delayedScroll = Math.max(0, scrolled - HORIZONTAL_SCROLL_DELAY_PX);
    const progress = Math.min(1, delayedScroll / effectiveDistance);
    const translateX = -progress * maxX;

    track.style.transform = `translate3d(${translateX.toFixed(2)}px, 0, 0)`;
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
    }
  }, []);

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

  const categories: ProjectCategory[] = [
    "All",
    "Internship",
    "College",
    "Freelance",
    "Self Made",
  ];

  const filteredProjects = projectsList.filter((project) => {
    if (activeFilter === "All") return true;
    return project.category === activeFilter;
  });

  useEffect(() => {
    const measure = () => {
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!viewport || !track) {
        setScrollMetrics({ maxScrollX: 0, sectionHeight: null });
        return;
      }

      const maxX = Math.max(0, Math.ceil(track.scrollWidth - viewport.clientWidth));
      const vh = window.innerHeight || 800;
      const nextHeight = maxX > 0 ? vh + maxX + HORIZONTAL_SCROLL_DELAY_PX : null;

      setScrollMetrics((prev) =>
        prev.maxScrollX === maxX && prev.sectionHeight === nextHeight
          ? prev
          : { maxScrollX: maxX, sectionHeight: nextHeight }
      );
      syncTrackTransform(maxX);
    };

    const rafMeasure = window.requestAnimationFrame(measure);
    const resizeObserver = new ResizeObserver(measure);
    if (viewportRef.current) resizeObserver.observe(viewportRef.current);
    if (trackRef.current) resizeObserver.observe(trackRef.current);
    window.addEventListener("resize", measure, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafMeasure);
      resizeObserver.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [filteredProjects.length, activeFilter, loading, syncTrackTransform]);

  useEffect(() => {
    let rafId: number | null = null;

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        syncTrackTransform(scrollMetrics.maxScrollX);
      });
    };

    syncTrackTransform(scrollMetrics.maxScrollX);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [scrollMetrics.maxScrollX, scrollMetrics.sectionHeight, syncTrackTransform]);

  useEffect(() => {
    if (!selectedProject) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.dataset.modalOpen = "true";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      delete document.documentElement.dataset.modalOpen;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  const handleFilterChange = (cat: string) => {
    const section = sectionRef.current;
    if (section) {
      const rect = section.getBoundingClientRect();
      if (rect.top < 0) {
        const sectionTop = rect.top + window.scrollY;
        window.scrollTo({ top: sectionTop, behavior: "instant" });
      }
    }
    setActiveFilter(cat);
  };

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
    return (
      <div className="absolute inset-0 bg-[#161e2e] overflow-hidden">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center px-6 text-center pb-10">
            <span className="text-sm sm:text-base font-bold text-[#f9fafb]/85 tracking-tight">
              {project.title}
            </span>
            <span className="mt-1 text-[11px] font-mono text-[#F4F6F8]/45">
              No preview image
            </span>
          </div>
        )}

        {/* Base bottom gradient so bottom-right controls stay crisp over any image */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#070a10]/95 via-[#070a10]/55 to-transparent pointer-events-none" />

        {project.category && (
          <span className="absolute top-3 left-3 z-10 inline-flex items-center px-2 py-0.5 rounded-md bg-[#0b0f17]/80 backdrop-blur-md border border-white/10 text-[10px] font-mono font-medium text-[#F4F6F8]">
            {project.category}
          </span>
        )}
      </div>
    );
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      style={{ height: scrollMetrics.sectionHeight ? `${scrollMetrics.sectionHeight}px` : undefined }}
      className="relative bg-transparent transition-colors duration-300"
    >
      <div className="sticky top-0 min-h-screen flex flex-col justify-start pt-24 pb-8 lg:pt-28 lg:pb-10 overflow-x-clip">
        <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-6">
          <div className="max-w-2xl">
            <span className="text-base sm:text-lg font-bold text-[#356df3] tracking-normal mb-2 inline-block">
              My Projects
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#101828] dark:text-[#f9fafb] tracking-tight">
              Things I&apos;ve Built
            </h2>
          </div>

          {/* 5 Functional Filter Buttons (Single-line horizontal scroll on mobile) */}
          <div className="w-full md:w-auto max-w-full overflow-x-auto no-scrollbar self-start md:self-auto">
            <div className="inline-flex flex-nowrap items-center gap-1 bg-white dark:bg-[#111827] p-1 rounded-xl border border-[#e4e7ec] dark:border-[#1f2937] whitespace-nowrap">
              {categories.map((cat) => {
                const count =
                  cat === "All"
                    ? projectsList.length
                    : projectsList.filter((p) => p.category === cat).length;
                const isSelected = activeFilter === cat;

                return (
                  <button
                    key={cat}
                    onClick={() => handleFilterChange(cat)}
                    className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${isSelected
                      ? "bg-[#356df3] text-white shadow-xs"
                      : "text-[#667085] dark:text-[#F4F6F8] hover:text-[#101828] dark:hover:text-white hover:bg-[#f8f9fb] dark:hover:bg-white/5"
                      }`}
                  >
                    <span>{cat}</span>
                    <span
                      className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${isSelected ? "bg-white/20 text-white" : "bg-[#f8f9fb] dark:bg-[#161e2e] text-[#667085] dark:text-[#F4F6F8] border border-[#e4e7ec] dark:border-[#27303f]"
                        }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Compact Responsive Project Grid with Expandable Cards */}
        {loading ? (
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-2 animate-pulse"
            aria-busy="true"
            aria-label="Loading projects"
          >
            {[0, 1, 2].map((idx) => (
              <div
                key={idx}
                className="h-[310px] sm:h-[325px] rounded-xl bg-[#111827]/90 border border-white/10 overflow-hidden flex flex-col justify-between p-4"
              >
                <div className="h-5 w-24 rounded-md bg-white/8" />
                <div className="space-y-2.5 my-auto px-2">
                  <div className="h-5 w-3/4 mx-auto rounded bg-white/8" />
                  <div className="h-3 w-1/2 mx-auto rounded bg-white/6" />
                </div>
                <div className="flex justify-end">
                  <div className="h-9 w-48 rounded-xl bg-white/8 border border-white/10" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="py-12 text-center text-sm text-[#667085] dark:text-[#F4F6F8] bg-white dark:bg-[#111827] border border-[#e4e7ec] dark:border-[#1f2937] rounded-2xl">
            No projects yet
          </div>
        ) : (
        <>
          <div ref={viewportRef} className="overflow-hidden -mx-1 px-1 py-2">
            <div
              ref={trackRef}
              className="flex gap-6 items-stretch will-change-transform"
            >
          {filteredProjects.map((project, index) => {
            const projKey = (project as ProjectItem & { _id?: string })._id || project.id || String(index);

            return (
              <div
                key={projKey}
                className="shrink-0 w-full md:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)] h-[310px] sm:h-[325px]"
              >
                <article
                  tabIndex={0}
                  className="relative h-full rounded-xl bg-[#111827] border border-white/10 hover:border-[#356df3]/60 focus-visible:border-[#356df3] focus-visible:outline-none inset-shadow-xs inset-shadow-white/5 overflow-hidden flex flex-col justify-end group transition-[border-color] duration-150 ease-out"
                >
                  {/* 1. Full-Card Visual (Default resting view) */}
                  {renderProjectVisual(project)}

                  {/* 2a. Full-Card Blackout Backdrop on Hover */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 z-10 bg-[#05070c]/96 backdrop-blur-md opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-500 ease-out pointer-events-none"
                  />

                  {/* 2b. Slow Silky Bottom-to-Top Description Glide (Clipped above 60px bottom dock) */}
                  <div className="absolute inset-x-0 top-0 bottom-[60px] z-15 overflow-hidden pointer-events-none">
                    <div className="h-full w-full px-5 pt-11 pb-3 flex flex-col justify-start translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 transition-[transform,opacity] duration-[850ms] ease-[cubic-bezier(0.16,1,0.3,1)]">
                      <h3 className="text-base sm:text-lg font-bold text-[#f9fafb] tracking-tight leading-snug line-clamp-1">
                        {project.title}
                      </h3>

                      <p className="mt-2 text-xs sm:text-[13px] text-[#F4F6F8] leading-relaxed line-clamp-5 max-w-prose">
                        {project.description || project.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* 3. Unified Segmented Action Dock (Pinned bottom-right above blackout layer) */}
                  <div className="relative z-20 h-[60px] px-4 flex items-center justify-end shrink-0">
                    <div className="inline-flex items-center rounded-xl bg-[#0d1320]/95 backdrop-blur-md border border-white/12 p-1 shadow-lg inset-shadow-xs inset-shadow-white/5">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 h-7 px-2.5 rounded-lg text-xs font-medium text-[#93c5fd] hover:text-white hover:bg-[#356df3] transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.97] group/btn cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#356df3]"
                        aria-label={`View ${project.title} details and stack`}
                      >
                        <span>View Stack</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 ease-out group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                      </button>

                      {project.githubUrl && (
                        <>
                          <span aria-hidden="true" className="h-4 w-px bg-white/12 mx-0.5 shrink-0" />
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="h-7 w-7 rounded-lg text-[#F4F6F8] hover:text-white hover:bg-white/10 inline-flex items-center justify-center transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#356df3]"
                            aria-label={`View ${project.title} on GitHub`}
                            title="GitHub Repository"
                          >
                            <GithubIcon className="h-3.5 w-3.5" />
                          </a>
                        </>
                      )}

                      {project.liveUrl && (
                        <>
                          <span aria-hidden="true" className="h-4 w-px bg-white/12 mx-0.5 shrink-0" />
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="h-7 px-2.5 rounded-lg text-[11px] font-medium text-[#F4F6F8] hover:text-white hover:bg-[#356df3] inline-flex items-center gap-1 transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#356df3]"
                            aria-label={`Open ${project.title} live site`}
                            title="Live Deployment"
                          >
                            <ExternalLink className="h-3 w-3" />
                            <span>Live</span>
                          </a>
                        </>
                      )}
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
            </div>
          </div>

          {scrollMetrics.maxScrollX > 0 && (
            <div className="mt-6 flex items-center gap-3">
              <div className="h-1 flex-1 rounded-full bg-[#d0d5dd] dark:bg-[#1f2937] overflow-hidden">
                <div
                  ref={progressBarRef}
                  className="h-full bg-[#356df3] rounded-full origin-left"
                  style={{ transform: "scaleX(0)" }}
                />
              </div>
              <span className="text-[11px] font-mono text-[#667085] dark:text-[#F4F6F8] whitespace-nowrap">
                Scroll to explore &rarr;
              </span>
            </div>
          )}
        </>
        )}
        </div>
      </div>

      {/* Project Details Modal (Portal + Scroll-Isolated from Locomotive Scroll & Horizontal Train) */}
      {selectedProject &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            data-lenis-prevent
            onWheel={(e) => e.stopPropagation()}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#070a10]/75 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
          >
            <div
              data-lenis-prevent
              className="relative w-full max-w-2xl max-h-[86vh] flex flex-col rounded-2xl bg-[#111827] border border-white/10 shadow-2xl inset-shadow-xs inset-shadow-white/5 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Fixed Modal Header */}
              <div className="px-6 py-5 border-b border-white/8 bg-[#111827] flex items-start justify-between gap-4 shrink-0">
                <div className="min-w-0">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border mb-2 ${getCategoryBadgeClass(
                      selectedProject.category
                    )}`}
                  >
                    {selectedProject.category}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#f9fafb] tracking-tight leading-snug">
                    {selectedProject.title}
                  </h3>
                  {selectedProject.subtitle && (
                    <p className="text-xs font-mono text-[#60a5fa] mt-1">
                      {selectedProject.subtitle}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="p-2 rounded-lg border border-white/10 bg-[#161e2e] text-[#F4F6F8] hover:text-white hover:border-[#356df3] transition-colors duration-150 ease-out active:scale-[0.98] cursor-pointer shrink-0"
                  aria-label="Close project details"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Scrollable Modal Body */}
              <div
                data-lenis-prevent
                className="flex-1 overflow-y-auto overscroll-contain px-6 py-6 space-y-6"
              >
                {(selectedProject as ProjectItem & { image?: string }).image && (
                  <div className="h-44 sm:h-52 w-full rounded-xl overflow-hidden border border-white/8 bg-[#161e2e]">
                    <img
                      src={(selectedProject as ProjectItem & { image?: string }).image}
                      alt={selectedProject.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#60a5fa] mb-2">
                    Overview
                  </h4>
                  <p className="text-sm text-[#F4F6F8] leading-relaxed max-w-prose">
                    {selectedProject.description}
                  </p>
                </div>

                <div className="pt-5 border-t border-white/8">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#60a5fa] mb-3">
                    Problem Solved
                  </h4>
                  <ul className="space-y-2.5 text-sm text-[#F4F6F8]">
                    {getProblemSolvedPoints(selectedProject).map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#356df3] shrink-0 mt-2" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {selectedProject.features && selectedProject.features.length > 0 && (
                  <div className="pt-5 border-t border-white/8">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-[#60a5fa] mb-3">
                      Key Features
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#F4F6F8]">
                      {selectedProject.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2 leading-snug">
                          <CheckCircle2 className="h-4 w-4 text-[#356df3] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="pt-5 border-t border-white/8">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#60a5fa] mb-3">
                    Applied Technologies
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-[#161e2e] border border-white/8 text-xs font-mono font-medium text-[#F4F6F8]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Fixed Modal Footer */}
              <div className="px-6 py-4 border-t border-white/8 bg-[#0b0f17]/80 flex flex-wrap items-center justify-end gap-2.5 shrink-0">
                <div className="flex flex-wrap items-center gap-2.5">
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-white/10 bg-[#161e2e] hover:bg-[#1f2937] hover:border-[#356df3]/60 text-xs font-medium text-[#F4F6F8] hover:text-white transition-colors duration-150 ease-out active:scale-[0.98]"
                    >
                      <GithubIcon className="h-4 w-4" />
                      <span>GitHub Source</span>
                    </a>
                  )}
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#356df3] hover:bg-[#2655cc] text-white text-xs font-medium transition-colors duration-150 ease-out active:scale-[0.98]"
                    >
                      <span>Live Project</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
