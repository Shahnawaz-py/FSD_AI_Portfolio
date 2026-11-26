"use client";

import { useState, useEffect } from "react";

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

const DEFAULT_ABOUT: AboutData = {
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
    { label: "Academic Background", value: "Bachelor's in Computer Science (2024 – 2027)" },
    { label: "Projects Deployed", value: "10+ Production & Side Projects" },
    { label: "Work Availability", value: "Immediate Start (Remote & Relocation)" },
    { label: "Location", value: "Mumbai, India" },
    { label: "Target Opportunities", value: "Full-Time Software Engineering Roles" },
  ],
};

export default function About() {
  const [about, setAbout] = useState<AboutData>(DEFAULT_ABOUT);

  useEffect(() => {
    fetch(`${API_BASE}/about`)
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error("Offline");
      })
      .then((data) => {
        if (data) {
          setAbout({
            ...DEFAULT_ABOUT,
            paragraphs:
              Array.isArray(data.paragraphs) && data.paragraphs.length > 0
                ? data.paragraphs
                : DEFAULT_ABOUT.paragraphs,
            summaryItems:
              Array.isArray(data.summaryItems) && data.summaryItems.length > 0
                ? data.summaryItems
                : DEFAULT_ABOUT.summaryItems,
          });
        }
      })
      .catch(() => {});
  }, []);

  // Group summaryItems into pairs for 2-column rows
  const rows: SummaryItem[][] = [];
  for (let i = 0; i < about.summaryItems.length; i += 2) {
    rows.push(about.summaryItems.slice(i, i + 2));
  }

  return (
    <section id="about" className="relative py-20 lg:py-28 bg-[#e4e7ec]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Two-Column Grid with Top-Aligned Right Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Eyebrow + Headline + Personal Narrative */}
          <div className="lg:col-span-7 flex flex-col justify-start">
            <div className="mb-6">
              <span className="text-base sm:text-lg font-bold text-[#356df3] tracking-normal mb-2 inline-block">
                About Me
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#101828] tracking-tight">
                More Than Just A Coder
              </h2>
            </div>

            <div className="space-y-5 text-base sm:text-lg text-[#344054] leading-relaxed">
              {about.paragraphs.map((para, idx) => (
                <p key={idx} className="leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
          </div>

          {/* Right Column: Fast Facts Engineering Specification Grid */}
          <div className="lg:col-span-5">
            <div className="editorial-card bg-white border border-[#e4e7ec] shadow-xs rounded-2xl overflow-hidden">
              {/* Header: Datasheet / Snapshot Title */}
              <div className="px-5 sm:px-6 py-4 bg-[#f8f9fb] border-b border-[#e4e7ec] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-[#101828] uppercase tracking-wider">
                    About Me Summary
                  </span>
                </div>
              </div>

              {/* 2x4 Specification Key-Value Grid */}
              <div className="divide-y divide-[#f2f4f7]">
                {rows.map((pair, rIdx) => (
                  <div
                    key={rIdx}
                    className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#f2f4f7]"
                  >
                    {pair.map((item, cIdx) => (
                      <div key={cIdx} className="p-4 sm:p-5">
                        <span className="text-xs sm:text-[13px] font-mono font-bold text-black block">
                          {item.label}
                        </span>
                        <span className="text-sm sm:text-[15px] font-medium text-[#344054] mt-1.5 leading-snug block">
                          {item.value}
                        </span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
