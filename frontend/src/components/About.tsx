"use client";

import { useState, useEffect, useRef } from "react";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

interface SummaryItem {
  label: string;
  value: string;
}

interface AboutData {
  eyebrow: string;
  headline: string;
  paragraphs: string[];
  summaryTitle: string;
  summaryItems: SummaryItem[];
}

export const DEFAULT_ABOUT: AboutData = {
  eyebrow: "About Me",
  headline: "More Than Just A Coder",
  paragraphs: [
    "I am a Computer Science undergraduate and software developer focused on building applications that combine sound architectural engineering with intuitive user experiences.",
    "My background spans full-stack web development, client projects, independent software tools, and data analytics pipelines.",
    "I enjoy understanding how complex systems function end-to-end, solving real-world development challenges, and delivering reliable, user-friendly software.",
    "My core engineering focus centers on backend systems, scalable web architectures, and practical AI application integration.",
  ],
  summaryTitle: "About Me Summary",
  summaryItems: [
    { label: "Primary Focus", value: "Scalable AI Powered Web Applications" },
    { label: "Recent Experience", value: "SDE Intern & Freelancer" },
    { label: "Core Stack", value: "JavaScript, TypeScript, Python & PostgreSQL" },
    { label: "Academic Background", value: "Bachelor's in Computer Science (2024 to 2027)" },
    { label: "Projects Deployed", value: "10+ Production & Side Projects" },
    { label: "Work Availability", value: "Immediate Start (Remote & Relocation)" },
    { label: "Location", value: "Mumbai, India" },
    { label: "Target Opportunities", value: "Full-Time Software Engineering Roles" },
  ],
};

function TypewriterText({
  text,
  typedGlobalCount,
  startOffset,
  totalGlobalChars,
}: {
  text: string;
  typedGlobalCount: number;
  startOffset: number;
  totalGlobalChars: number;
}) {
  const localCount = Math.max(0, Math.min(text.length, typedGlobalCount - startOffset));
  const isActivelyTyping =
    typedGlobalCount >= startOffset &&
    typedGlobalCount < startOffset + text.length &&
    typedGlobalCount < totalGlobalChars;

  return (
    <span className="relative inline-block w-full">
      <span className="invisible select-none" aria-hidden="true">
        {text}
      </span>
      <span className="absolute inset-0">
        {text.slice(0, localCount)}
        {isActivelyTyping && (
          <span
            className="inline-block w-[2px] h-[1em] bg-[#356df3] align-middle ml-0.5 animate-pulse"
            aria-hidden="true"
          />
        )}
      </span>
    </span>
  );
}

export default function About() {
  const [about, setAbout] = useState<AboutData>(DEFAULT_ABOUT);
  const [loading, setLoading] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const [paraTypedCount, setParaTypedCount] = useState(0);
  const [tableTypedCount, setTableTypedCount] = useState(0);
  const contentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = contentRef.current;
    if (!el || loading) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [loading]);

  useEffect(() => {
    fetch(`${API_BASE}/about`)
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error("Offline");
      })
      .then((data) => {
        if (data) {
          setAbout({
            eyebrow: data.eyebrow || DEFAULT_ABOUT.eyebrow,
            headline: data.headline || DEFAULT_ABOUT.headline,
            paragraphs:
              Array.isArray(data.paragraphs) && data.paragraphs.length > 0
                ? data.paragraphs
                : DEFAULT_ABOUT.paragraphs,
            summaryTitle: data.summaryTitle || DEFAULT_ABOUT.summaryTitle,
            summaryItems:
              Array.isArray(data.summaryItems) && data.summaryItems.length > 0
                ? data.summaryItems
                : DEFAULT_ABOUT.summaryItems,
          });
        }
      })
      .catch(() => {})
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // Group summaryItems into pairs for 2-column rows and compute cumulative character offsets
  const rows: { pair: SummaryItem[]; offsets: { labelStart: number; valueStart: number }[] }[] = [];
  let tableCharCursor = 0;
  for (let i = 0; i < about.summaryItems.length; i += 2) {
    const pair = about.summaryItems.slice(i, i + 2);
    const offsets = pair.map((item) => {
      const labelStart = tableCharCursor;
      tableCharCursor += item.label.length;
      const valueStart = tableCharCursor;
      tableCharCursor += item.value.length;
      return { labelStart, valueStart };
    });
    rows.push({ pair, offsets });
  }

  const paraOffsets = about.paragraphs.reduce<number[]>((acc, _, idx) => {
    if (idx === 0) return [0];
    return [...acc, acc[idx - 1] + about.paragraphs[idx - 1].length];
  }, []);

  const totalParaChars = about.paragraphs.reduce((sum, p) => sum + p.length, 0);
  const totalTableChars = tableCharCursor;

  useEffect(() => {
    if (!isVisible) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      const t = window.setTimeout(() => {
        setParaTypedCount(totalParaChars);
        setTableTypedCount(totalTableChars);
      }, 0);
      return () => window.clearTimeout(t);
    }

    const paraTimer = window.setInterval(() => {
      setParaTypedCount((prev) => {
        if (prev >= totalParaChars) {
          window.clearInterval(paraTimer);
          return prev;
        }
        return prev + 1;
      });
    }, 14);

    const tableTimer = window.setInterval(() => {
      setTableTypedCount((prev) => {
        if (prev >= totalTableChars) {
          window.clearInterval(tableTimer);
          return prev;
        }
        return prev + 1;
      });
    }, 18);

    return () => {
      window.clearInterval(paraTimer);
      window.clearInterval(tableTimer);
    };
  }, [isVisible, totalParaChars, totalTableChars]);

  return (
    <section id="about" className="relative py-20 lg:py-28 bg-transparent transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Two-Column Grid with Top-Aligned Right Summary */}
        <div ref={contentRef} className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Eyebrow + Headline + Personal Narrative */}
          <div className="lg:col-span-7 flex flex-col justify-start">
            <div className="mb-6">
              <span className="text-base sm:text-lg font-bold text-[#356df3] tracking-normal mb-2 inline-block">
                About Me
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#101828] dark:text-[#f9fafb] tracking-tight">
                More Than Just A Coder
              </h2>
            </div>

            {loading ? (
              <div className="space-y-5 animate-pulse" aria-busy="true" aria-label="Loading about details">
                {[0, 1, 2, 3].map((pIdx) => (
                  <div key={pIdx} className="space-y-2.5">
                    <div className="h-4 w-full rounded bg-white/10" />
                    <div className="h-4 w-11/12 rounded bg-white/8" />
                    <div className="h-4 w-4/5 rounded bg-white/6" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-5 text-base sm:text-lg text-[#344054] dark:text-[#F4F6F8] leading-relaxed">
                {about.paragraphs.map((para, idx) => (
                  <p key={idx} className="leading-relaxed">
                    <TypewriterText
                      text={para}
                      typedGlobalCount={paraTypedCount}
                      startOffset={paraOffsets[idx]}
                      totalGlobalChars={totalParaChars}
                    />
                  </p>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Fast Facts Engineering Specification Grid */}
          <div className="lg:col-span-5">
            <div className="editorial-card bg-white dark:bg-[#111827] border border-[#e4e7ec] dark:border-[#1f2937] shadow-xs rounded-2xl overflow-hidden">
              {/* Header: Datasheet / Snapshot Title */}
              <div className="px-5 sm:px-6 py-4 bg-[#f8f9fb] dark:bg-[#161e2e] border-b border-[#e4e7ec] dark:border-[#1f2937] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-[#101828] dark:text-[#f9fafb] uppercase tracking-wider">
                    About Me Summary
                  </span>
                </div>
              </div>

              {/* 2x4 Specification Key-Value Grid */}
              {loading ? (
                <div className="divide-y divide-white/8 animate-pulse">
                  {[0, 1, 2, 3].map((rIdx) => (
                    <div
                      key={rIdx}
                      className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-white/8"
                    >
                      {[0, 1].map((cIdx) => (
                        <div key={cIdx} className="p-4 sm:p-5 space-y-2">
                          <div className="h-3.5 w-24 rounded bg-white/10" />
                          <div className="h-4 w-32 rounded bg-white/6" />
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              ) : (
              <div className="divide-y divide-[#f2f4f7] dark:divide-[#1f2937]">
                {rows.map((row, rIdx) => (
                  <div
                    key={rIdx}
                    className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#f2f4f7] dark:divide-[#1f2937]"
                  >
                    {row.pair.map((item, cIdx) => (
                      <div key={cIdx} className="p-4 sm:p-5">
                        <span className="text-xs sm:text-[13px] font-mono font-bold text-black dark:text-[#f9fafb] block">
                          <TypewriterText
                            text={item.label}
                            typedGlobalCount={tableTypedCount}
                            startOffset={row.offsets[cIdx].labelStart}
                            totalGlobalChars={totalTableChars}
                          />
                        </span>
                        <span className="text-sm sm:text-[15px] font-medium text-[#344054] dark:text-[#F4F6F8] mt-1.5 leading-snug block">
                          <TypewriterText
                            text={item.value}
                            typedGlobalCount={tableTypedCount}
                            startOffset={row.offsets[cIdx].valueStart}
                            totalGlobalChars={totalTableChars}
                          />
                        </span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
