"use client";

import { useState, useEffect, useRef, useCallback } from "react";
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

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export default function Experience() {
  const [items, setItems] = useState<ExperienceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const updateStackDepth = useCallback(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      cardRefs.current.forEach((el) => {
        if (el) {
          el.style.transform = "scale(1)";
          el.style.opacity = "1";
        }
      });
      return;
    }

    cardRefs.current.forEach((el, idx) => {
      if (!el) return;
      const nextEl = cardRefs.current[idx + 1];
      if (!nextEl) {
        el.style.transform = "scale(1)";
        el.style.opacity = "1";
        return;
      }

      const currentRect = el.getBoundingClientRect();
      const nextRect = nextEl.getBoundingClientRect();
      const overlapStart = currentRect.bottom;
      const overlapEnd = currentRect.top + 24;
      const raw = (overlapStart - nextRect.top) / Math.max(1, overlapStart - overlapEnd);
      const progress = Math.max(0, Math.min(1, raw));

      // Gently scale down and slightly dim the card as the next card overlaps it
      const scale = 1 - progress * 0.05;
      const opacity = 1 - progress * 0.22;
      el.style.transform = `scale(${scale.toFixed(4)})`;
      el.style.opacity = opacity.toFixed(3);
    });
  }, []);

  useEffect(() => {
    fetch(`${API_BASE}/experience`)
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error("Failed to load experience");
      })
      .then((data) => {
        if (Array.isArray(data)) {
          setItems(data);
        } else {
          setItems([]);
        }
      })
      .catch(() => {
        setItems([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    cardRefs.current = cardRefs.current.slice(0, items.length);
    let rafId: number | null = null;

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        updateStackDepth();
      });
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [updateStackDepth, items.length, loading]);

  return (
    <section id="experience" className="relative py-20 lg:py-28 bg-[#e4e7ec] dark:bg-[#0b0f17] transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-12 sm:mb-16">
          <span className="text-base sm:text-lg font-bold text-[#356df3] tracking-normal mb-2 inline-block">
            My Experience
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#101828] dark:text-[#f9fafb] tracking-tight">
            Where I&apos;ve Applied My Skills
          </h2>
        </div>

        {/* Experience Timeline */}
        {loading ? (
          <div className="py-12 text-center text-sm text-[#667085] dark:text-[#9ca3af] bg-white dark:bg-[#111827] border border-[#e4e7ec] dark:border-[#1f2937] rounded-2xl">
            Loading experience...
          </div>
        ) : items.length === 0 ? (
          <div className="py-12 text-center text-sm text-[#667085] dark:text-[#9ca3af] bg-white dark:bg-[#111827] border border-[#e4e7ec] dark:border-[#1f2937] rounded-2xl">
            No Exp added yet
          </div>
        ) : (
        <div className="relative border-l border-[#d0d5dd] dark:border-[#374151] ml-3 sm:ml-6 pl-6 sm:pl-10 space-y-12 sm:space-y-20 pb-8">
          {items.map((exp, idx) => (
            <div
              key={exp._id || exp.id || idx}
              className="sticky group"
              style={{
                top: `${108 + idx * 18}px`,
                zIndex: idx + 1,
              }}
            >
              {/* Timeline Indicator Dot */}
              <div className="absolute -left-6 sm:-left-10 top-10 -translate-x-1/2 flex items-center justify-center h-5 w-5 rounded-full bg-white dark:bg-[#0b0f17] border-2 border-[#356df3] shadow-xs group-hover:scale-110 transition-transform z-10">
                <div className="h-2 w-2 rounded-full bg-[#356df3]" />
              </div>

              {/* Experience Card */}
              <div
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="editorial-card p-6 sm:p-8 bg-white dark:bg-[#111827] border border-[#e4e7ec] dark:border-[#1f2937] shadow-lg shadow-black/5 dark:shadow-black/40 hover:border-[#356df3]/50 transition-colors origin-top will-change-transform"
              >
                {/* Header Information */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 pb-5 border-b border-[#f2f4f7] dark:border-[#1f2937]">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#101828] dark:text-[#f9fafb] tracking-tight mt-1.5">
                      {exp.role}
                    </h3>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 text-sm text-[#475467] dark:text-[#9ca3af]">
                      <span className="font-semibold text-[#101828] dark:text-[#d1d5db] flex items-center gap-1.5">
                        {exp.organization}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs font-mono font-medium text-[#475467] dark:text-[#d1d5db] bg-[#f8f9fb] dark:bg-[#161e2e] px-3 py-1.5 rounded-md border border-[#e4e7ec] dark:border-[#27303f] self-start">
                    <span>{exp.period}</span>
                  </div>
                </div>

                {/* Key Deliverables & Responsibilities */}
                <div className="mt-5">
                  <h4 className="text-xs font-bold text-black dark:text-[#f9fafb] mb-3">
                    Key Responsibilities &amp; Deliverables
                  </h4>
                  <ul className="space-y-2.5">
                    {exp.responsibilities.map((resp, rIdx) => (
                      <li key={rIdx} className="flex items-start gap-2.5 text-sm text-[#344054] dark:text-[#d1d5db] leading-relaxed">
                        <CheckCircle2 className="h-4 w-4 text-[#356df3] shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies Used */}
                {exp.technologies && exp.technologies.length > 0 && (
                  <div className="mt-6 pt-5 border-t border-[#f2f4f7] dark:border-[#1f2937] flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono text-black dark:text-[#f9fafb] mr-1">Technologies:</span>
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-[#f8f9fb] dark:bg-[#161e2e] text-[#344054] dark:text-[#d1d5db] border border-[#e4e7ec] dark:border-[#27303f]"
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
        )}
      </div>
    </section>
  );
}
