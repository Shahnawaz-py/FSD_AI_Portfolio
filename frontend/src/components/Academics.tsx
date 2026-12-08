"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { GraduationCap, Calendar, BookOpen, AlertCircle, RotateCw } from "lucide-react";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

interface AcademicItem {
  _id?: string;
  qualification: string;
  institution: string;
  duration: string;
  description?: string;
  status?: string;
  relevantSubjects: string[];
}

function AcademicsSkeleton() {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Loading academic records">
      {[0, 1].map((idx) => (
        <div
          key={idx}
          className="rounded-xl bg-[#111827]/85 border border-white/8 p-6 sm:p-8 inset-shadow-xs inset-shadow-white/5 animate-pulse"
        >
          <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/6">
            <div className="flex items-center gap-3">
              <div className="h-5 w-7 rounded bg-white/6" />
              <div className="h-5 w-28 rounded-full bg-white/6" />
            </div>
            <div className="h-6 w-24 rounded-md bg-white/6" />
          </div>
          <div className="mt-5 space-y-3">
            <div className="h-6 w-2/3 rounded bg-white/8" />
            <div className="h-4 w-1/3 rounded bg-white/5" />
          </div>
          <div className="mt-6 pt-5 border-t border-white/6 flex flex-wrap gap-2">
            {[0, 1, 2, 3].map((tag) => (
              <div key={tag} className="h-7 w-32 rounded-md bg-white/5" />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Academics() {
  const [items, setItems] = useState<AcademicItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const listRef = useRef<HTMLDivElement | null>(null);

  const fetchAcademics = useCallback(() => {
    setLoading(true);
    setError(null);

    fetch(`${API_BASE}/academics`)
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error(`Request failed (${res.status})`);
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
        setError("Unable to load academic records from the server.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    const t = window.setTimeout(() => {
      fetchAcademics();
    }, 0);
    return () => window.clearTimeout(t);
  }, [fetchAcademics]);

  useEffect(() => {
    const el = listRef.current;
    if (!el || loading || items.length === 0) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      const t = window.setTimeout(() => setIsVisible(true), 0);
      return () => window.clearTimeout(t);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [loading, items.length]);

  return (
    <section id="academics" className="relative py-24 lg:py-32 bg-transparent">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <span className="text-sm sm:text-base font-bold text-[#356df3] tracking-tight mb-2 inline-block">
              My Education
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#f9fafb] tracking-tight leading-tight">
              Academic Foundation
            </h2>
          </div>

          {/* Right Stacked Academic Ledger */}
          <div ref={listRef} className="lg:col-span-8">
            {loading ? (
              <AcademicsSkeleton />
            ) : error ? (
              <div
                role="alert"
                className="rounded-xl bg-[#111827]/90 border border-rose-500/30 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 inset-shadow-xs inset-shadow-white/5"
              >
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-semibold text-[#f9fafb]">
                      Could not load academic records
                    </h3>
                    <p className="text-xs text-[#F4F6F8] mt-1">{error}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={fetchAcademics}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#356df3] hover:bg-[#2655cc] text-white text-xs font-medium transition-colors duration-150 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#356df3] cursor-pointer self-start sm:self-auto"
                >
                  <RotateCw className="h-3.5 w-3.5" />
                  <span>Retry</span>
                </button>
              </div>
            ) : items.length === 0 ? (
              <div className="rounded-xl bg-[#111827]/90 border border-white/8 p-10 text-center inset-shadow-xs inset-shadow-white/5">
                <div className="mx-auto mb-3 h-11 w-11 rounded-lg bg-[#161e2e] border border-white/8 flex items-center justify-center text-[#60a5fa]">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <p className="text-sm font-medium text-[#f9fafb]">
                  No academic record added yet
                </p>
                <p className="text-xs text-[#F4F6F8] mt-1 max-w-sm mx-auto">
                  Academic qualifications and coursework added from the admin console will appear here.
                </p>
                <button
                  type="button"
                  onClick={fetchAcademics}
                  className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#161e2e] hover:bg-[#1f2937] border border-white/8 text-xs font-medium text-[#f9fafb] transition-colors duration-150 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#356df3] cursor-pointer"
                >
                  <RotateCw className="h-3.5 w-3.5" />
                  <span>Refresh</span>
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {items.map((acad, idx) => (
                  <article
                    key={acad._id || idx}
                    style={{
                      transitionProperty: "transform, opacity",
                      transitionDuration: "700ms",
                      transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
                      transitionDelay: isVisible ? `${idx * 150}ms` : "0ms",
                      transform: isVisible ? "translate3d(0, 0, 0)" : "translate3d(0, 24px, 0)",
                      opacity: isVisible ? 1 : 0,
                    }}
                  >
                    <div className="group relative rounded-xl bg-[#111827]/90 backdrop-blur-sm border border-white/8 hover:border-[#356df3]/50 p-6 sm:p-8 inset-shadow-xs inset-shadow-white/5 transition-[border-color,background-color] duration-150 ease-out overflow-hidden">
                      {/* Left tactile accent rail on hover */}
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-6 bottom-6 w-0.5 bg-[#356df3] origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-200 ease-out"
                      />

                      {/* Header: Qualification, Institution & Duration */}
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div>
                          <h3 className="text-xl sm:text-2xl font-bold text-[#f9fafb] tracking-tight group-hover:text-white transition-colors duration-150 ease-out">
                            {acad.qualification}
                          </h3>

                          <div className="flex items-center gap-2 mt-2 text-sm font-medium text-[#F4F6F8]">
                            <GraduationCap className="h-4 w-4 text-[#356df3] shrink-0" />
                            <span>{acad.institution}</span>
                          </div>
                        </div>

                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono tabular-nums text-[#F4F6F8] bg-[#161e2e] border border-white/8 self-start shrink-0">
                          <Calendar className="h-3.5 w-3.5 text-[#356df3]" />
                          <span>{acad.duration}</span>
                        </div>
                      </div>

                      {acad.description && (
                        <p className="mt-3 text-sm text-[#F4F6F8] leading-relaxed max-w-prose">
                          {acad.description}
                        </p>
                      )}

                      {/* Coursework & Competencies */}
                      {acad.relevantSubjects && acad.relevantSubjects.length > 0 && (
                        <div className="mt-6 pt-5 border-t border-white/7">
                          <h4 className="text-xs font-mono uppercase tracking-wider text-[#F4F6F8] mb-3 flex items-center gap-2">
                            <BookOpen className="h-3.5 w-3.5 text-[#356df3]" />
                            <span>Coursework &amp; Competencies</span>
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {acad.relevantSubjects.map((subject) => (
                              <span
                                key={subject}
                                className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-[#161e2e]/90 text-[#F4F6F8] border border-white/8 hover:border-[#356df3]/50 hover:text-white transition-[border-color,color] duration-150 ease-out"
                              >
                                {subject}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
