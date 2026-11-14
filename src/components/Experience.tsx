"use client";

import { CheckCircle2 } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="relative py-20 lg:py-28 bg-[#f8f9fb] border-t border-[#e4e7ec]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-12 sm:mb-16">
          <span className="text-base sm:text-lg font-bold text-[#356df3] tracking-normal mb-2 inline-block">
            My Experience
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#101828] tracking-tight">
            Where I&apos;ve Applied My Skills
          </h2>
        </div>

        {/* Experience Timeline */}
        <div className="relative border-l border-[#d0d5dd] ml-3 sm:ml-6 pl-6 sm:pl-10 space-y-10 sm:space-y-12">
          {/* Experience Item 1: Nexcore Alliance LLP */}
          <div className="relative group">
            {/* Timeline Indicator Dot */}
            <div className="absolute -left-6 sm:-left-10 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center h-5 w-5 rounded-full bg-white border-2 border-[#356df3] shadow-xs group-hover:scale-110 transition-transform">
              <div className="h-2 w-2 rounded-full bg-[#356df3]" />
            </div>

            {/* Experience Card */}
            <div className="editorial-card p-6 sm:p-8 bg-white border border-[#e4e7ec] shadow-xs hover:border-[#cbd5e1] hover:shadow-md transition-all">
              {/* Header Information */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 pb-5 border-b border-[#f2f4f7]">
                <div>

                  <h3 className="text-xl sm:text-2xl font-bold text-[#101828] tracking-tight mt-1.5">
                    SDE Intern
                  </h3>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 text-sm text-[#475467]">
                    <span className="font-semibold text-[#101828] flex items-center gap-1.5">
                      Nexcore Alliance
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-mono font-medium text-[#475467] bg-[#f8f9fb] px-3 py-1.5 rounded-md border border-[#e4e7ec] self-start">
                  <span>Sep 2026 – Xyz 1234</span>
                </div>
              </div>

              {/* Key Deliverables & Responsibilities */}
              <div className="mt-5">
                <h4 className="text-xs font-bold text-black mb-3">
                  Key Responsibilities &amp; Deliverables
                </h4>
                <ul className="space-y-2.5">
                  <li className="flex items-start gap-2.5 text-sm text-[#344054] leading-relaxed">
                    <CheckCircle2 className="h-4 w-4 text-[#356df3] shrink-0 mt-0.5" />
                    <span>Developing and maintaining full-stack application features using React.js, Node.js, Express.js, and MongoDB.</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-sm text-[#344054] leading-relaxed">
                    <CheckCircle2 className="h-4 w-4 text-[#356df3] shrink-0 mt-0.5" />
                    <span>Building and testing modular RESTful API endpoints with structured request validation and consistent error responses.</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-sm text-[#344054] leading-relaxed">
                    <CheckCircle2 className="h-4 w-4 text-[#356df3] shrink-0 mt-0.5" />
                    <span>Collaborating with senior engineers on database schema design, indexing strategies, and component reusability.</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-sm text-[#344054] leading-relaxed">
                    <CheckCircle2 className="h-4 w-4 text-[#356df3] shrink-0 mt-0.5" />
                    <span>Participating in agile sprint planning, daily developer syncs, and peer code reviews to maintain code quality.</span>
                  </li>
                </ul>
              </div>

              {/* Technologies Used */}
              <div className="mt-6 pt-5 border-t border-[#f2f4f7] flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono text-black mr-1">Technologies:</span>
                <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-[#f8f9fb] text-[#344054] border border-[#e4e7ec]">
                  React.js
                </span>
                <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-[#f8f9fb] text-[#344054] border border-[#e4e7ec]">
                  Node.js
                </span>
                <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-[#f8f9fb] text-[#344054] border border-[#e4e7ec]">
                  Express.js
                </span>
                <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-[#f8f9fb] text-[#344054] border border-[#e4e7ec]">
                  MongoDB
                </span>
                <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-[#f8f9fb] text-[#344054] border border-[#e4e7ec]">
                  REST APIs
                </span>
                <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-[#f8f9fb] text-[#344054] border border-[#e4e7ec]">
                  Git
                </span>
              </div>
            </div>
          </div>

          {/* Experience Item 2: College Technical Coordinator */}
          <div className="relative group">
            {/* Timeline Indicator Dot */}
            <div className="absolute -left-6 sm:-left-10 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center h-5 w-5 rounded-full bg-white border-2 border-[#356df3] shadow-xs group-hover:scale-110 transition-transform">
              <div className="h-2 w-2 rounded-full bg-[#356df3]" />
            </div>

            {/* Experience Card */}
            <div className="editorial-card p-6 sm:p-8 bg-white border border-[#e4e7ec] shadow-xs hover:border-[#cbd5e1] hover:shadow-md transition-all">
              {/* Header Information */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 pb-5 border-b border-[#f2f4f7]">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#101828] tracking-tight mt-1.5">
                    Technical Coordinator
                  </h3>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 text-sm text-[#475467]">
                    <span className="font-semibold text-[#101828] flex items-center gap-1.5">
                      Burhani College Committee
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-mono font-medium text-[#475467] bg-[#f8f9fb] px-3 py-1.5 rounded-md border border-[#e4e7ec] self-start">
                  <span>Feb 2027 – April 2027</span>
                </div>
              </div>

              {/* Key Deliverables & Responsibilities */}
              <div className="mt-5">
                <h4 className="text-xs font-bold text-black mb-3">
                  Key Responsibilities &amp; Deliverables
                </h4>
                <ul className="space-y-2.5">
                  <li className="flex items-start gap-2.5 text-sm text-[#344054] leading-relaxed">
                    <CheckCircle2 className="h-4 w-4 text-[#356df3] shrink-0 mt-0.5" />
                    <span>Led the technical planning and execution for college tech symposiums, hackathons, and departmental workshops.</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-sm text-[#344054] leading-relaxed">
                    <CheckCircle2 className="h-4 w-4 text-[#356df3] shrink-0 mt-0.5" />
                    <span>Built and managed event registration portals, schedule tracking, and live announcements.</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-sm text-[#344054] leading-relaxed">
                    <CheckCircle2 className="h-4 w-4 text-[#356df3] shrink-0 mt-0.5" />
                    <span>Coordinated computer lab network infrastructure, judging platforms, and technical troubleshooting across coding events.</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-sm text-[#344054] leading-relaxed">
                    <CheckCircle2 className="h-4 w-4 text-[#356df3] shrink-0 mt-0.5" />
                    <span>Mentored junior students and collaborated with faculty advisors to ensure smooth technical event operations.</span>
                  </li>
                </ul>
              </div>

              {/* Technologies Used */}
              <div className="mt-6 pt-5 border-t border-[#f2f4f7] flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono text-black mr-1">Technologies:</span>
                <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-[#f8f9fb] text-[#344054] border border-[#e4e7ec]">
                  Technical Leadership
                </span>
                <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-[#f8f9fb] text-[#344054] border border-[#e4e7ec]">
                  Web Portals
                </span>
                <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-[#f8f9fb] text-[#344054] border border-[#e4e7ec]">
                  Event Infrastructure
                </span>
                <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-[#f8f9fb] text-[#344054] border border-[#e4e7ec]">
                  Team Coordination
                </span>
                <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-[#f8f9fb] text-[#344054] border border-[#e4e7ec]">
                  Problem-Solving
                </span>
              </div>
            </div>
          </div>

          {/* Experience Item 3: Freelance Software Developer */}
          <div className="relative group">
            {/* Timeline Indicator Dot */}
            <div className="absolute -left-6 sm:-left-10 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center h-5 w-5 rounded-full bg-white border-2 border-[#356df3] shadow-xs group-hover:scale-110 transition-transform">
              <div className="h-2 w-2 rounded-full bg-[#356df3]" />
            </div>

            {/* Experience Card */}
            <div className="editorial-card p-6 sm:p-8 bg-white border border-[#e4e7ec] shadow-xs hover:border-[#cbd5e1] hover:shadow-md transition-all">
              {/* Header Information */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 pb-5 border-b border-[#f2f4f7]">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#101828] tracking-tight mt-1.5">
                    Freelance Software Developer
                  </h3>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 text-sm text-[#475467]">
                    <span className="font-semibold text-[#101828] flex items-center gap-1.5">
                      Self Employed
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-mono font-medium text-[#475467] bg-[#f8f9fb] px-3 py-1.5 rounded-md border border-[#e4e7ec] self-start">
                  <span>Feb 2027 – Present</span>
                </div>
              </div>

              {/* Key Deliverables & Responsibilities */}
              <div className="mt-5">
                <h4 className="text-xs font-bold text-black mb-3">
                  Key Responsibilities &amp; Deliverables
                </h4>
                <ul className="space-y-2.5">
                  <li className="flex items-start gap-2.5 text-sm text-[#344054] leading-relaxed">
                    <CheckCircle2 className="h-4 w-4 text-[#356df3] shrink-0 mt-0.5" />
                    <span>Architected and delivered custom full-stack web applications for small businesses and independent clients.</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-sm text-[#344054] leading-relaxed">
                    <CheckCircle2 className="h-4 w-4 text-[#356df3] shrink-0 mt-0.5" />
                    <span>Built dynamic product catalogs with variant pricing, shopping carts, and test-mode payment gateway integration (Razorpay).</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-sm text-[#344054] leading-relaxed">
                    <CheckCircle2 className="h-4 w-4 text-[#356df3] shrink-0 mt-0.5" />
                    <span>Implemented secure authentication and session management using MongoDB and JWT tokens.</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-sm text-[#344054] leading-relaxed">
                    <CheckCircle2 className="h-4 w-4 text-[#356df3] shrink-0 mt-0.5" />
                    <span>Handled project communication, requirements gathering, responsive UI development, and deployment handoff.</span>
                  </li>
                </ul>
              </div>

              {/* Technologies Used */}
              <div className="mt-6 pt-5 border-t border-[#f2f4f7] flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono text-black mr-1">Technologies:</span>
                <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-[#f8f9fb] text-[#344054] border border-[#e4e7ec]">
                  Next.js
                </span>
                <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-[#f8f9fb] text-[#344054] border border-[#e4e7ec]">
                  React.js
                </span>
                <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-[#f8f9fb] text-[#344054] border border-[#e4e7ec]">
                  JavaScript
                </span>
                <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-[#f8f9fb] text-[#344054] border border-[#e4e7ec]">
                  Node.js
                </span>
                <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-[#f8f9fb] text-[#344054] border border-[#e4e7ec]">
                  MongoDB
                </span>
                <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-[#f8f9fb] text-[#344054] border border-[#e4e7ec]">
                  Tailwind CSS
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
