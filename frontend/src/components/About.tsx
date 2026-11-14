"use client";

import { CheckCircle2 } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="relative py-20 lg:py-28 bg-white border-t border-[#e4e7ec]">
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
              <p className="leading-relaxed">
                I am a Computer Science undergraduate and software developer focused on building applications that combine sound architectural engineering with intuitive user experiences.
              </p>
              <p className="leading-relaxed">
                My background spans full-stack web development, client projects, independent software tools, and data analytics pipelines.
              </p>
              <p className="leading-relaxed">
                I enjoy understanding how complex systems function end-to-end, solving real-world development challenges, and delivering reliable, user-friendly software.
              </p>
              <p className="leading-relaxed">
                My core engineering focus centers on backend systems, scalable web architectures, and practical AI application integration.
              </p>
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
                {/* Row 1: Focus & Current Position */}
                <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#f2f4f7]">
                  <div className="p-4 sm:p-5">
                    <span className="text-xs sm:text-[13px] font-mono font-bold text-black block">
                      Primary Focus
                    </span>
                    <span className="text-sm sm:text-[15px] font-medium text-[#344054] mt-1.5 leading-snug block">
                      Scalable AI Powered Web Applications
                    </span>
                  </div>

                  <div className="p-4 sm:p-5">
                    <span className="text-xs sm:text-[13px] font-mono font-bold text-black block">
                      Recent Experience
                    </span>
                    <span className="text-sm sm:text-[15px] font-medium text-[#344054] mt-1.5 leading-snug block">
                      SDE Intern &amp; Freelancer
                    </span>
                  </div>
                </div>

                {/* Row 2: Core Stack & Education */}
                <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#f2f4f7]">
                  <div className="p-4 sm:p-5">
                    <span className="text-xs sm:text-[13px] font-mono font-bold text-black block">
                      Core Stack
                    </span>
                    <span className="text-sm sm:text-[15px] font-medium text-[#344054] mt-1.5 leading-snug block">
                      JavaScript, TypeScript, Python &amp; PostgreSQL
                    </span>
                  </div>

                  <div className="p-4 sm:p-5">
                    <span className="text-xs sm:text-[13px] font-mono font-bold text-black block">
                      Academic Background
                    </span>
                    <span className="text-sm sm:text-[15px] font-medium text-[#344054] mt-1.5 leading-snug block">
                      Bachelor&apos;s in Computer Science (2024 – 2027)
                    </span>
                  </div>
                </div>

                {/* Row 3: Current Exploration & Work Availability */}
                <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#f2f4f7]">
                  <div className="p-4 sm:p-5">
                    <span className="text-xs sm:text-[13px] font-mono font-bold text-black block">
                      Projects Deployed
                    </span>
                    <span className="text-sm sm:text-[15px] font-medium text-[#344054] mt-1.5 leading-snug block">
                      10+ Production &amp; Side Projects
                    </span>
                  </div>

                  <div className="p-4 sm:p-5">
                    <span className="text-xs sm:text-[13px] font-mono font-bold text-black block">
                      Work Availability
                    </span>
                    <span className="text-sm sm:text-[15px] font-medium text-[#344054] mt-1.5 leading-snug block">
                      Immediate Start (Remote &amp; Relocation)
                    </span>
                  </div>
                </div>

                {/* Row 4: Location & Target Opportunities */}
                <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#f2f4f7]">
                  <div className="p-4 sm:p-5">
                    <span className="text-xs sm:text-[13px] font-mono font-bold text-black block">
                      Location
                    </span>
                    <span className="text-sm sm:text-[15px] font-medium text-[#344054] mt-1.5 leading-snug block">
                      Mumbai, India
                    </span>
                  </div>

                  <div className="p-4 sm:p-5">
                    <span className="text-xs sm:text-[13px] font-mono font-bold text-black block">
                      Target Opportunities
                    </span>
                    <span className="text-sm sm:text-[15px] font-medium text-[#344054] mt-1.5 leading-snug block">
                      Full-Time Software Engineering Roles
                    </span>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
