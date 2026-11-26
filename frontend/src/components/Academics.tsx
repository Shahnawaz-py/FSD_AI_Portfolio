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

const DEFAULT_ACADEMICS: AcademicItem[] = [
  {
    qualification: "B.Sc. Computer Science",
    institution: "University Affiliated College",
    duration: "2024 – 2027",
    status: "Undergraduate Student",
    relevantSubjects: [
      "Data Structures & Algorithms",
      "Database Management Systems (SQL)",
      "Object-Oriented Programming (Java/C++)",
      "Operating Systems & Architecture",
      "Software Engineering & Web Technologies",
    ],
  },
  {
    qualification: "Data Science & Machine Learning",
    institution: "Heuristic Academy",
    duration: "6-Month Program",
    status: "Professional Program",
    relevantSubjects: [
      "Python for Data Science",
      "Data Analysis & Manipulation with Pandas",
      "Statistical Exploration & Visualization",
      "Machine Learning Fundamentals & Algorithms",
      "SQL Querying & Data Modeling",
    ],
  },
];

export default function Academics() {
  const [items, setItems] = useState<AcademicItem[]>(DEFAULT_ACADEMICS);

  useEffect(() => {
    fetch("http://localhost:5000/api/academics")
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error("Offline");
      })
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setItems(data);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <section id="academics" className="relative py-20 lg:py-28 bg-[#e4e7ec]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-12 sm:mb-16">
          <span className="text-base sm:text-lg font-bold text-[#356df3] tracking-normal mb-2 inline-block">
            My Education
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#101828] tracking-tight">
            Academic Foundation
          </h2>
        </div>

        {/* Academics Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {items.map((acad, idx) => (
            <div
              key={acad._id || idx}
              className="editorial-card editorial-card-hover p-6 sm:p-8 flex flex-col justify-between bg-[#f8f9fb] border border-[#e4e7ec]"
            >
              <div>
                {/* Qualification Title */}
                <h3 className="text-xl sm:text-2xl font-bold text-[#101828] tracking-tight">
                  {acad.qualification}
                </h3>

                {/* Institution */}
                <div className="flex items-center gap-2 mt-1.5 text-sm font-medium text-[#475467]">
                  <GraduationCap className="h-4 w-4 text-[#667085]" />
                  <span>{acad.institution}</span>
                </div>

                {/* Timeline */}
                <div className="flex items-center gap-1.5 mt-2 text-xs font-mono text-[#667085]">
                  <Calendar className="h-3.5 w-3.5 text-[#356df3]" />
                  <span>{acad.duration}</span>
                </div>

                {/* Description */}
                {acad.description && (
                  <p className="mt-3 text-sm text-[#475467] leading-relaxed">
                    {acad.description}
                  </p>
                )}

                {/* Relevant Coursework */}
                {acad.relevantSubjects && acad.relevantSubjects.length > 0 && (
                  <div className="mt-6 pt-5 border-t border-[#e4e7ec]">
                    <h4 className="text-xs font-bold text-[#667085] mb-3 flex items-center gap-1.5">
                      <BookOpen className="h-3.5 w-3.5 text-[#356df3]" />
                      Relevant Coursework &amp; Competencies
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {acad.relevantSubjects.map((subject) => (
                        <span
                          key={subject}
                          className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-white text-[#344054] border border-[#e4e7ec]"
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
      </div>
    </section>
  );
}
