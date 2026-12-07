"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { ProjectItem, ProjectCategory } from "@/data/portfolioData";
import {
  ArrowUpRight,
  X,
} from "lucide-react";
import { GithubIcon } from "@/components/SocialIcons";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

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
    const progress = scrolled / scrollableDistance;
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
      const nextHeight = maxX > 0 ? vh + maxX : null;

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

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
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
    if (project.image) {
      return (
        <div className="h-32 w-full bg-[#f8f9fb] dark:bg-[#161e2e] border-b border-[#e4e7ec] dark:border-[#1f2937] overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </div>
      );
    }

    return (
      <div className="h-32 w-full bg-[#f8f9fb] dark:bg-[#161e2e] border-b border-[#e4e7ec] dark:border-[#1f2937] flex items-center justify-center text-xs font-mono text-[#98a2b3] dark:text-[#6b7280]">
        No image uploaded
      </div>
    );
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      style={{ height: scrollMetrics.sectionHeight ? `${scrollMetrics.sectionHeight}px` : undefined }}
      className="relative bg-[#e4e7ec] dark:bg-[#0b0f17] transition-colors duration-300"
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

          {/* 5 Functional Filter Buttons */}
          <div className="flex flex-wrap items-center gap-1 bg-white dark:bg-[#111827] p-1 rounded-xl border border-[#e4e7ec] dark:border-[#1f2937] self-start md:self-auto">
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
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${isSelected
                    ? "bg-[#356df3] text-white shadow-xs"
                    : "text-[#667085] dark:text-[#9ca3af] hover:text-[#101828] dark:hover:text-white hover:bg-[#f8f9fb] dark:hover:bg-white/5"
                    }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${isSelected ? "bg-white/20 text-white" : "bg-[#f8f9fb] dark:bg-[#161e2e] text-[#667085] dark:text-[#9ca3af] border border-[#e4e7ec] dark:border-[#27303f]"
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
          <div className="py-12 text-center text-sm text-[#667085] dark:text-[#9ca3af] bg-white dark:bg-[#111827] border border-[#e4e7ec] dark:border-[#1f2937] rounded-2xl">
            Loading projects...
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="py-12 text-center text-sm text-[#667085] dark:text-[#9ca3af] bg-white dark:bg-[#111827] border border-[#e4e7ec] dark:border-[#1f2937] rounded-2xl">
            No projects yet
          </div>
        ) : (
        <>
          <div ref={viewportRef} className="overflow-hidden -mx-1 px-1 py-2">
            <div
              ref={trackRef}
              className="flex gap-6 items-start will-change-transform"
            >
          {filteredProjects.map((project, index) => {
            const projKey = (project as ProjectItem & { _id?: string })._id || project.id || String(index);

            return (
              <div
                key={projKey}
                className="shrink-0 w-full md:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
              >
                <div
                  className="editorial-card editorial-card-hover overflow-hidden flex flex-col justify-between group transition-all duration-300 h-full"
                >
                {/* 1. Image / Visual Mockup */}
                <div>
                  {renderProjectVisual(project)}

                  {/* Card Content Body */}
                  <div className="p-4 sm:p-5">
                    {/* Title & Action Links (No Eyebrow Tag) */}
                    <div className="flex items-start justify-between gap-3 mb-1">
                      <h3 className="text-base sm:text-lg font-bold text-[#101828] dark:text-[#f9fafb] tracking-tight group-hover:text-[#356df3] dark:group-hover:text-[#60a5fa] transition-colors leading-snug">
                        {project.title}
                      </h3>

                      <div className="flex items-center gap-1.5 shrink-0 mt-0.5">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1 rounded-md text-[#667085] dark:text-[#9ca3af] hover:text-[#101828] dark:hover:text-white hover:bg-[#f8f9fb] dark:hover:bg-white/5 transition-colors"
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
                            className="inline-flex items-center gap-0.5 text-[11px] font-medium text-[#356df3] dark:text-[#60a5fa] hover:underline"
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
                    <p className="text-xs text-[#667085] dark:text-[#9ca3af] font-medium leading-normal">
                      {project.description || project.subtitle}
                    </p>

                    {/* Interactive View Details Modal Trigger */}
                    <div className="mt-3.5 pt-2.5 border-t border-[#f2f4f7] dark:border-[#1f2937]">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="w-full py-1.5 px-2.5 rounded-lg bg-[#f8f9fb] dark:bg-[#161e2e] hover:bg-[#f2f4f7] dark:hover:bg-[#1f2937] border border-[#e4e7ec] dark:border-[#27303f] flex items-center justify-between text-xs text-[#475467] dark:text-[#d1d5db] hover:text-[#101828] dark:hover:text-white transition-all group/btn cursor-pointer"
                        aria-label={`View ${project.title} details`}
                      >
                        <span className="text-[11px] font-mono font-medium text-[#667085] dark:text-[#9ca3af] group-hover/btn:text-[#101828] dark:group-hover/btn:text-white">
                          View Details &amp; Stack
                        </span>
                        <div className="p-1 rounded-md border bg-white dark:bg-[#111827] text-[#667085] dark:text-[#9ca3af] border-[#e4e7ec] dark:border-[#374151] group-hover/btn:bg-[#356df3] group-hover/btn:text-white group-hover/btn:border-[#356df3] transition-all duration-200 shadow-2xs">
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
                </div>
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
              <span className="text-[11px] font-mono text-[#667085] dark:text-[#9ca3af] whitespace-nowrap">
                Scroll to explore &rarr;
              </span>
            </div>
          )}
        </>
        )}
        </div>
      </div>

      {/* Project Details Modal (Scroll-locked so wheel never moves the horizontal train) */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
        >
          <div
            className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl bg-white dark:bg-[#111827] border border-[#e4e7ec] dark:border-[#1f2937] shadow-2xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 p-2 rounded-full border border-[#e4e7ec] dark:border-[#374151] bg-[#f8f9fb] dark:bg-[#161e2e] text-[#667085] dark:text-[#9ca3af] hover:text-[#101828] dark:hover:text-white hover:border-[#356df3] transition-colors cursor-pointer"
              aria-label="Close project details"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="pr-10">
              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border mb-3 ${getCategoryBadgeClass(
                  selectedProject.category
                )}`}
              >
                {selectedProject.category}
              </span>

              <h3 className="text-2xl font-bold text-[#101828] dark:text-[#f9fafb] tracking-tight">
                {selectedProject.title}
              </h3>

              {selectedProject.subtitle && (
                <p className="text-xs font-mono text-[#356df3] mt-1">
                  {selectedProject.subtitle}
                </p>
              )}

              <p className="mt-3 text-sm text-[#475467] dark:text-[#d1d5db] leading-relaxed">
                {selectedProject.description}
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-[#e4e7ec] dark:border-[#1f2937] space-y-5">
              <div>
                <h4 className="text-xs font-mono font-bold text-[#356df3] mb-2">
                  Problem Solved:
                </h4>
                <ul className="space-y-2 text-sm text-[#475467] dark:text-[#d1d5db]">
                  {getProblemSolvedPoints(selectedProject).map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                      <span className="text-[#356df3] font-bold mt-0.5">&bull;</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {selectedProject.features && selectedProject.features.length > 0 && (
                <div>
                  <h4 className="text-xs font-mono font-bold text-[#356df3] mb-2">
                    Key Features:
                  </h4>
                  <ul className="space-y-1.5 text-sm text-[#475467] dark:text-[#d1d5db]">
                    {selectedProject.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                        <span className="text-[#356df3] font-bold mt-0.5">&bull;</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <h4 className="text-xs font-mono font-bold text-[#356df3] mb-2">
                  Applied Technologies:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-[#f8f9fb] dark:bg-[#161e2e] border border-[#e4e7ec] dark:border-[#27303f] text-xs font-mono font-medium text-[#344054] dark:text-[#d1d5db]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {(selectedProject.githubUrl || selectedProject.liveUrl) && (
                <div className="pt-4 border-t border-[#e4e7ec] dark:border-[#1f2937] flex flex-wrap items-center gap-3">
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#e4e7ec] dark:border-[#374151] bg-[#f8f9fb] dark:bg-[#161e2e] text-xs font-medium text-[#344054] dark:text-[#f9fafb] hover:border-[#356df3] transition-colors"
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
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#356df3] text-white text-xs font-medium hover:bg-[#2858d6] transition-colors"
                    >
                      <span>Live Project</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
