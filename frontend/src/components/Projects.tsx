"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import { ProjectItem } from "@/data/portfolioData";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
  RotateCw,
  X,
} from "lucide-react";
import { GithubIcon } from "@/components/SocialIcons";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
const HORIZONTAL_SCROLL_DELAY_PX = 220;

export default function Projects() {
  const [projectsList, setProjectsList] = useState<ProjectItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryToken, setRetryToken] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [scrollMetrics, setScrollMetrics] = useState<{ maxScrollX: number; sectionHeight: number | null }>({
    maxScrollX: 0,
    sectionHeight: null,
  });

  const sectionRef = useRef<HTMLElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const syncTrackTransform = useCallback((maxX: number) => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const vh = window.innerHeight || 800;
    const scrollableDistance = Math.max(0, section.offsetHeight - vh);

    if (maxX <= 0 || scrollableDistance <= 0) {
      track.style.transform = "translate3d(0px, 0, 0)";
      setActiveIndex((prev) => (prev === 0 ? prev : 0));
      return;
    }

    const rect = section.getBoundingClientRect();
    const scrolled = Math.max(0, Math.min(scrollableDistance, -rect.top));
    const effectiveDistance = Math.max(1, scrollableDistance - HORIZONTAL_SCROLL_DELAY_PX);
    const delayedScroll = Math.max(0, scrolled - HORIZONTAL_SCROLL_DELAY_PX);
    const progress = Math.min(1, delayedScroll / effectiveDistance);
    const translateX = -progress * maxX;

    track.style.transform = `translate3d(${translateX.toFixed(2)}px, 0, 0)`;

    const totalItems = track.children.length;
    if (totalItems > 1) {
      const nextIdx = Math.max(0, Math.min(totalItems - 1, Math.round(progress * (totalItems - 1))));
      setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
    } else {
      setActiveIndex((prev) => (prev === 0 ? prev : 0));
    }
  }, []);

  const goToProject = useCallback(
    (targetIndex: number) => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track || scrollMetrics.maxScrollX <= 0) return;

      const totalItems = track.children.length;
      if (totalItems <= 1) return;

      const vh = window.innerHeight || 800;
      const scrollableDistance = Math.max(0, section.offsetHeight - vh);
      const effectiveDistance = Math.max(1, scrollableDistance - HORIZONTAL_SCROLL_DELAY_PX);
      if (effectiveDistance <= 0) return;

      const rect = section.getBoundingClientRect();
      const sectionTopDoc = window.scrollY + rect.top;
      const clampedIdx = Math.max(0, Math.min(totalItems - 1, targetIndex));
      const nextProgress = clampedIdx / (totalItems - 1);
      const targetScrollY =
        sectionTopDoc + HORIZONTAL_SCROLL_DELAY_PX + nextProgress * effectiveDistance;

      window.scrollTo({ top: targetScrollY, behavior: "smooth" });
    },
    [scrollMetrics.maxScrollX]
  );

  const stepProject = useCallback(
    (direction: -1 | 1) => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track || scrollMetrics.maxScrollX <= 0) return;

      const vh = window.innerHeight || 800;
      const scrollableDistance = Math.max(0, section.offsetHeight - vh);
      const effectiveDistance = Math.max(1, scrollableDistance - HORIZONTAL_SCROLL_DELAY_PX);
      if (effectiveDistance <= 0) return;

      const totalItems = track.children.length;
      if (totalItems <= 1) return;

      const rect = section.getBoundingClientRect();
      const sectionTopDoc = window.scrollY + rect.top;
      const scrolled = Math.max(0, Math.min(scrollableDistance, -rect.top));
      const delayedScroll = Math.max(0, scrolled - HORIZONTAL_SCROLL_DELAY_PX);
      const currentProgress = Math.min(1, delayedScroll / effectiveDistance);

      const currentIndex = Math.round(currentProgress * (totalItems - 1));
      const nextIndex = Math.max(0, Math.min(totalItems - 1, currentIndex + direction));
      const nextProgress = nextIndex / (totalItems - 1);
      const targetScrollY =
        sectionTopDoc + HORIZONTAL_SCROLL_DELAY_PX + nextProgress * effectiveDistance;

      window.scrollTo({ top: targetScrollY, behavior: "smooth" });
    },
    [scrollMetrics.maxScrollX]
  );

  useEffect(() => {
    let isCancelled = false;

    const loadProjects = async () => {
      for (let attempt = 0; attempt <= 1; attempt++) {
        try {
          const res = await fetch(`${API_BASE}/projects`);
          if (!res.ok) throw new Error("Failed to load projects");
          const data = await res.json();
          if (isCancelled) return;
          setProjectsList(Array.isArray(data) ? data : []);
          setError(null);
          setLoading(false);
          return;
        } catch (err: unknown) {
          if (attempt < 1 && !isCancelled) {
            await new Promise((r) => window.setTimeout(r, 1500));
            continue;
          }
          if (isCancelled) return;
          setProjectsList([]);
          setError(err instanceof Error ? err.message : "Could not load projects");
          setLoading(false);
        }
      }
    };

    loadProjects();
    return () => {
      isCancelled = true;
    };
  }, [retryToken]);

  const handleRetryProjects = useCallback(() => {
    setLoading(true);
    setError(null);
    setRetryToken((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const measure = () => {
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!viewport || !track) {
        setScrollMetrics({ maxScrollX: 0, sectionHeight: null });
        return;
      }

      const firstCard = track.firstElementChild as HTMLElement | null;
      const sidePad = firstCard
        ? Math.max(0, Math.floor((viewport.clientWidth - firstCard.offsetWidth) / 2))
        : 0;
      track.style.paddingLeft = `${sidePad}px`;
      track.style.paddingRight = `${sidePad}px`;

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
  }, [projectsList.length, loading, syncTrackTransform]);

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

  return (
    <section
      id="projects"
      ref={sectionRef}
      style={{ height: scrollMetrics.sectionHeight ? `${scrollMetrics.sectionHeight}px` : undefined }}
      className="relative bg-transparent transition-colors duration-300"
    >
      <div className="sticky top-0 min-h-screen flex flex-col justify-start pt-20 pb-6 sm:pt-24 sm:pb-8 lg:pt-28 lg:pb-10 overflow-x-clip">
        <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-6">
          <div className="max-w-2xl">
            <span className="text-base sm:text-lg font-bold text-[#356df3] tracking-normal mb-2 inline-block">
              My Projects
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#101828] dark:text-[#f9fafb] tracking-tight">
              Things I&apos;ve Built
            </h2>
          </div>
        </div>

        {/* Horizontal Scroll-Linked Split Showcase Cards */}
        {loading ? (
          <div
            className="flex gap-12 lg:gap-20 overflow-hidden py-2 animate-pulse"
            aria-busy="true"
            aria-label="Loading projects"
          >
            {[0, 1].map((idx) => (
              <div
                key={idx}
                className="shrink-0 w-[calc(100vw-2rem)] sm:w-[540px] md:w-[660px] lg:w-[940px] lg:h-[400px] mx-auto rounded-2xl bg-[#111827]/95 border border-white/10 overflow-hidden grid grid-cols-1 lg:grid-cols-12"
              >
                <div className="lg:col-span-6 p-6 sm:p-7 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="h-5 w-24 rounded-full bg-white/8" />
                    <div className="h-7 w-3/4 rounded bg-white/10" />
                    <div className="h-4 w-full rounded bg-white/6" />
                    <div className="h-4 w-5/6 rounded bg-white/6" />
                    <div className="flex gap-2 pt-2">
                      <div className="h-6 w-16 rounded-md bg-white/8" />
                      <div className="h-6 w-16 rounded-md bg-white/8" />
                      <div className="h-6 w-16 rounded-md bg-white/8" />
                    </div>
                  </div>
                  <div className="pt-4 border-t border-white/8 flex gap-2.5">
                    <div className="h-9 w-24 rounded-lg bg-white/8" />
                    <div className="h-9 w-24 rounded-lg bg-white/10" />
                    <div className="h-9 w-24 rounded-lg bg-white/8" />
                  </div>
                </div>
                <div className="lg:col-span-6 bg-[#090d16] p-4 border-t lg:border-t-0 lg:border-l border-white/10">
                  <div className="h-52 lg:h-full w-full rounded-xl bg-white/6" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div
            role="alert"
            className="rounded-xl bg-[#111827]/90 border border-rose-500/30 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 inset-shadow-xs inset-shadow-white/5"
          >
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-rose-400 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-semibold text-[#f9fafb]">
                  Could not load projects
                </h3>
                <p className="text-xs text-[#F4F6F8] mt-1">{error}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleRetryProjects}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#356df3] hover:bg-[#2655cc] text-white text-xs font-medium transition-colors duration-150 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#356df3] cursor-pointer self-start sm:self-auto"
            >
              <RotateCw className="h-3.5 w-3.5" />
              <span>Retry</span>
            </button>
          </div>
        ) : projectsList.length === 0 ? (
          <div className="py-12 text-center text-sm text-[#667085] dark:text-[#F4F6F8] bg-white dark:bg-[#111827] border border-[#e4e7ec] dark:border-[#1f2937] rounded-2xl">
            No projects yet
          </div>
        ) : (
        <>
          <div ref={viewportRef} className="relative overflow-hidden py-2">
            {/* Left & Right Navigation Arrows */}
            <button
              type="button"
              onClick={() => stepProject(-1)}
              aria-label="Previous project"
              className="hidden sm:inline-flex items-center justify-center absolute left-2 lg:left-3 top-1/2 -translate-y-1/2 z-30 h-10 w-10 rounded-full bg-[#0b0f17]/85 hover:bg-[#356df3] border border-white/15 hover:border-[#60a5fa] text-[#F4F6F8] hover:text-white shadow-lg backdrop-blur-md transition-colors duration-150 ease-out active:scale-[0.96] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#356df3]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => stepProject(1)}
              aria-label="Next project"
              className="hidden sm:inline-flex items-center justify-center absolute right-2 lg:right-3 top-1/2 -translate-y-1/2 z-30 h-10 w-10 rounded-full bg-[#0b0f17]/85 hover:bg-[#356df3] border border-white/15 hover:border-[#60a5fa] text-[#F4F6F8] hover:text-white shadow-lg backdrop-blur-md transition-colors duration-150 ease-out active:scale-[0.96] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#356df3]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            {/* Left & Right Edge Blur Overlays */}
            <div
              aria-hidden="true"
              className="hidden sm:block pointer-events-none absolute inset-y-0 left-0 z-20 w-12 lg:w-16 bg-[#090d16]/55 backdrop-blur-[8px]"
              style={{
                WebkitMaskImage: "linear-gradient(to right, black 45%, transparent 100%)",
                maskImage: "linear-gradient(to right, black 45%, transparent 100%)",
              }}
            />
            <div
              aria-hidden="true"
              className="hidden sm:block pointer-events-none absolute inset-y-0 right-0 z-20 w-12 lg:w-16 bg-[#090d16]/55 backdrop-blur-[8px]"
              style={{
                WebkitMaskImage: "linear-gradient(to left, black 45%, transparent 100%)",
                maskImage: "linear-gradient(to left, black 45%, transparent 100%)",
              }}
            />
            <div
              ref={trackRef}
              className="flex w-max gap-12 lg:gap-20 items-stretch will-change-transform"
            >
          {projectsList.map((project, index) => {
            const projKey = (project as ProjectItem & { _id?: string })._id || project.id || String(index);
            const projImage = (project as ProjectItem & { image?: string }).image;

            return (
              <div
                key={projKey}
                className="shrink-0 w-[calc(100vw-2rem)] sm:w-[540px] md:w-[660px] lg:w-[940px] lg:h-[400px]"
              >
                <article
                  className="relative h-full rounded-2xl bg-[#111827]/95 border border-white/10 hover:border-[#356df3]/55 inset-shadow-xs inset-shadow-white/5 overflow-hidden grid grid-cols-1 lg:grid-cols-12 group transition-[border-color] duration-200 ease-out"
                >
                  {/* LEFT: Project Details (Category, Title, Description, Tech Stack, 3 Action Buttons) */}
                  <div className="lg:col-span-6 p-4 sm:p-7 flex flex-col justify-between min-w-0">
                    <div>
                      {/* Top Metadata Row */}
                      {project.category && (
                        <div className="flex items-center gap-2 mb-3">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#356df3]/15 border border-[#356df3]/30 text-[11px] font-medium text-[#93c5fd]">
                            {project.category}
                          </span>
                        </div>
                      )}

                      {/* Title */}
                      <h3 className="text-xl sm:text-2xl font-bold text-[#f9fafb] tracking-tight leading-snug line-clamp-1">
                        {project.title}
                      </h3>

                      {/* Description */}
                      <p className="mt-2.5 text-sm text-[#F4F6F8]/85 leading-relaxed line-clamp-4">
                        {project.description || project.subtitle}
                      </p>

                      {/* Tech Stack Chips */}
                      {project.technologies && project.technologies.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {project.technologies.slice(0, 5).map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded-md bg-[#161e2e] border border-white/10 text-[11px] font-mono font-medium text-[#F4F6F8]"
                            >
                              {tech}
                            </span>
                          ))}
                          {project.technologies.length > 5 && (
                            <span className="px-2 py-1 rounded-md bg-[#161e2e]/60 border border-white/8 text-[11px] font-mono text-[#93c5fd]">
                              +{project.technologies.length - 5}
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Bottom Divider + 3 Action Buttons: GitHub, Live, Read More */}
                    <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center gap-2.5">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-white/12 bg-[#161e2e] hover:bg-[#1f2937] hover:border-[#356df3]/60 text-xs font-medium text-[#F4F6F8] hover:text-white transition-colors duration-150 ease-out active:scale-[0.98]"
                          aria-label={`View ${project.title} on GitHub`}
                        >
                          <span>GitHub</span>
                          <GithubIcon className="h-3.5 w-3.5" />
                        </a>
                      )}

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#356df3] hover:bg-[#2655cc] text-xs font-medium text-white transition-colors duration-150 ease-out active:scale-[0.98]"
                          aria-label={`Open ${project.title} live project`}
                        >
                          <span>Live</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-white/12 bg-white/[0.04] hover:bg-white/[0.09] hover:border-[#60a5fa]/50 text-xs font-medium text-[#93c5fd] hover:text-white transition-colors duration-150 ease-out active:scale-[0.98] cursor-pointer ml-auto"
                        aria-label={`Read more about ${project.title}`}
                      >
                        <span>Read More</span>
                        <MoreHorizontal className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* RIGHT: Project Image in Dark Browser/App Preview Frame */}
                  <div className="lg:col-span-6 order-first lg:order-last bg-[#090d16] p-3.5 sm:p-4 border-b lg:border-b-0 lg:border-l border-white/10 flex flex-col">
                    {/* Subtle Window Chrome Header */}
                    <div className="flex items-center justify-between gap-2 pb-2.5 px-1">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-white/15" />
                        <span className="h-2 w-2 rounded-full bg-white/15" />
                        <span className="h-2 w-2 rounded-full bg-white/15" />
                      </div>
                      <span className="text-[10px] font-mono text-[#60a5fa]/80">
                        Preview
                      </span>
                    </div>

                    {/* Preview Image */}
                    <div className="relative flex-1 h-[160px] sm:h-[210px] lg:h-auto lg:min-h-0 rounded-xl overflow-hidden border border-white/10 bg-[#111827]">
                      {projImage ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={projImage}
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center px-6 text-center">
                          <span className="text-sm sm:text-base font-bold text-[#f9fafb]/85 tracking-tight">
                            {project.title}
                          </span>
                          <span className="mt-1 text-[11px] font-mono text-[#F4F6F8]/45">
                            No preview image
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
            </div>
          </div>

          <div className="mt-4 sm:mt-6 w-full sm:w-[540px] md:w-[660px] lg:w-[940px] mx-auto flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => stepProject(-1)}
              aria-label="Previous project"
              className="sm:hidden inline-flex items-center justify-center h-8 w-8 rounded-full bg-[#0b0f17]/85 hover:bg-[#356df3] border border-white/15 text-[#F4F6F8] transition-colors duration-150 ease-out active:scale-[0.96] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2" role="tablist" aria-label="Project slides">
              {projectsList.map((project, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={(project as ProjectItem & { _id?: string })._id || project.id || idx}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Go to ${project.title}`}
                    onClick={() => goToProject(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ease-out cursor-pointer ${
                      isActive
                        ? "w-7 bg-[#356df3] shadow-[0_0_10px_rgba(53,109,243,0.6)]"
                        : "w-2 bg-white/25 hover:bg-white/50"
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => stepProject(1)}
              aria-label="Next project"
              className="sm:hidden inline-flex items-center justify-center h-8 w-8 rounded-full bg-[#0b0f17]/85 hover:bg-[#356df3] border border-white/15 text-[#F4F6F8] transition-colors duration-150 ease-out active:scale-[0.96] cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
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
                    {/* eslint-disable-next-line @next/next/no-img-element */}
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
