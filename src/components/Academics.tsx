"use client";

import { GraduationCap, Calendar, BookOpen } from "lucide-react";

export default function Academics() {
  return (
    <section id="academics" className="relative py-20 lg:py-28 bg-white border-t border-[#e4e7ec]">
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
          {/* Card 1: B.Sc. Computer Science */}
          <div className="editorial-card editorial-card-hover p-6 sm:p-8 flex flex-col justify-between bg-[#f8f9fb] border border-[#e4e7ec]">
            <div>

              {/* Qualification Title */}
              <h3 className="text-xl sm:text-2xl font-bold text-[#101828] tracking-tight">
                Bachelor's Computer Science
              </h3>
              <div className="flex items-center gap-2 mt-1 text-sm font-medium text-[#475467]">
                <span>Mumbai University</span>
              </div>

              {/* Header Badge & Date */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="flex items-center gap-1.5 text-xs font-mono text-[#667085]">
                  2024 – 2027
                </span>
              </div>

              {/* Relevant Coursework */}
              <div className="mt-6 pt-5 border-t border-[#e4e7ec]">
                <h4 className="text-xs font-bold text-[#667085] mb-3 flex items-center gap-1.5">
                  Relevant Coursework &amp; Competencies
                </h4>
                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-white text-[#344054] border border-[#e4e7ec]">
                    Data Structures &amp; Algorithms
                  </span>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-white text-[#344054] border border-[#e4e7ec]">
                    Database Management Systems (SQL)
                  </span>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-white text-[#344054] border border-[#e4e7ec]">
                    Object-Oriented Programming (Java/C++)
                  </span>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-white text-[#344054] border border-[#e4e7ec]">
                    Operating Systems &amp; Architecture
                  </span>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-white text-[#344054] border border-[#e4e7ec]">
                    Software Engineering &amp; Web Technologies
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Data Science & Machine Learning */}
          <div className="editorial-card editorial-card-hover p-6 sm:p-8 flex flex-col justify-between bg-[#f8f9fb] border border-[#e4e7ec]">
            <div>
              {/* Header Badge & Date */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="flex items-center gap-1.5 text-xs font-mono text-[#667085]">
                  <Calendar className="h-3.5 w-3.5 text-[#356df3]" />
                  6-Month Program
                </span>
              </div>

              {/* Qualification Title */}
              <h3 className="text-xl sm:text-2xl font-bold text-[#101828] tracking-tight">
                Data Science &amp; Machine Learning
              </h3>
              <div className="flex items-center gap-2 mt-1 text-sm font-medium text-[#475467]">
                <GraduationCap className="h-4 w-4 text-[#667085]" />
                <span>Heuristic Academy</span>
              </div>

              {/* Relevant Coursework */}
              <div className="mt-6 pt-5 border-t border-[#e4e7ec]">
                <h4 className="text-xs font-bold text-[#667085] mb-3 flex items-center gap-1.5">
                  Relevant Coursework &amp; Competencies
                </h4>
                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-white text-[#344054] border border-[#e4e7ec]">
                    Python for Data Science
                  </span>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-white text-[#344054] border border-[#e4e7ec]">
                    Data Analysis &amp; Manipulation with Pandas
                  </span>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-white text-[#344054] border border-[#e4e7ec]">
                    Statistical Exploration &amp; Visualization
                  </span>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-white text-[#344054] border border-[#e4e7ec]">
                    Machine Learning Fundamentals &amp; Algorithms
                  </span>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-white text-[#344054] border border-[#e4e7ec]">
                    SQL Querying &amp; Data Modeling
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
