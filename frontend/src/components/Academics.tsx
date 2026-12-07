"use client";

import { useState, useEffect } from "react";
import { GraduationCap, Calendar, BookOpen } from "lucide-react";

interface AcademicItem {
  _id?: string;
  qualification: string;
  institution: string;
  duration: string;
  description?: string;
  status?: string;
  relevantSubjects: string[];
}

export default function Academics() {
  const [items, setItems] = useState<AcademicItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/academics")
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error("Offline");
      })
      .then((data) => {
        if (Array.isArray(data)) {
          setItems(data);
        }
      })
      .catch(() => {
        setItems([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <section id="academics" className="relative py-20 lg:py-28 bg-[#e4e7ec] dark:bg-[#0b0f17] transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-12 sm:mb-16">
          <span className="text-base sm:text-lg font-bold text-[#356df3] tracking-normal mb-2 inline-block">
            My Education
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#101828] dark:text-[#f9fafb] tracking-tight">
            Academic Foundation
          </h2>
        </div>

        {/* Academics Grid */}
        {loading ? (
          <div className="py-12 text-center text-sm text-[#667085] dark:text-[#9ca3af] bg-white dark:bg-[#111827] border border-[#e4e7ec] dark:border-[#1f2937] rounded-2xl">
            Loading academics...
          </div>
        ) : items.length === 0 ? (
          <div className="py-12 text-center text-sm text-[#667085] dark:text-[#9ca3af] bg-white dark:bg-[#111827] border border-[#e4e7ec] dark:border-[#1f2937] rounded-2xl">
            No academic record added yet
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {items.map((acad, idx) => (
            <div
              key={acad._id || idx}
              className="editorial-card editorial-card-hover p-6 sm:p-8 flex flex-col justify-between bg-[#f8f9fb] dark:bg-[#111827] border border-[#e4e7ec] dark:border-[#1f2937]"
            >
              <div>
                {/* Qualification Title */}
                <h3 className="text-xl sm:text-2xl font-bold text-[#101828] dark:text-[#f9fafb] tracking-tight">
                  {acad.qualification}
                </h3>

                {/* Institution */}
                <div className="flex items-center gap-2 mt-1.5 text-sm font-medium text-[#475467] dark:text-[#d1d5db]">
                  <GraduationCap className="h-4 w-4 text-[#667085] dark:text-[#9ca3af]" />
                  <span>{acad.institution}</span>
                </div>

                {/* Timeline */}
                <div className="flex items-center gap-1.5 mt-2 text-xs font-mono text-[#667085] dark:text-[#9ca3af]">
                  <Calendar className="h-3.5 w-3.5 text-[#356df3]" />
                  <span>{acad.duration}</span>
                </div>

                {/* Description */}
                {acad.description && (
                  <p className="mt-3 text-sm text-[#475467] dark:text-[#9ca3af] leading-relaxed">
                    {acad.description}
                  </p>
                )}

                {/* Relevant Coursework */}
                {acad.relevantSubjects && acad.relevantSubjects.length > 0 && (
                  <div className="mt-6 pt-5 border-t border-[#e4e7ec] dark:border-[#1f2937]">
                    <h4 className="text-xs font-bold text-[#667085] dark:text-[#d1d5db] mb-3 flex items-center gap-1.5">
                      <BookOpen className="h-3.5 w-3.5 text-[#356df3]" />
                      Relevant Coursework &amp; Competencies
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {acad.relevantSubjects.map((subject) => (
                        <span
                          key={subject}
                          className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-white dark:bg-[#161e2e] text-[#344054] dark:text-[#d1d5db] border border-[#e4e7ec] dark:border-[#27303f]"
                        >
                          {subject}
                        </span>
                      ))}
                    </div>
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
