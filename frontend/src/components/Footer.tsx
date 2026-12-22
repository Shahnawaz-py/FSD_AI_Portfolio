"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Academics", href: "#academics" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer className="relative bg-transparent transition-colors duration-300 overflow-hidden">
      {/* Full-Height Static Semi-Circular Wave Background (Footer sits inside the wave) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {/* Seamless solid base on mobile below the wave SVG (#070a10 matches wave bottom stop) */}
        <div className="absolute inset-x-0 bottom-0 top-[111px] sm:top-[159px] bg-[#070a10] md:hidden" />
        <svg
          className="absolute top-0 inset-x-0 w-full h-28 sm:h-40 md:h-full"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="footerWaveBack" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#356df3" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#356df3" stopOpacity="0.06" />
            </linearGradient>
            <linearGradient id="footerWaveMid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#356df3" stopOpacity="0.3" />
              <stop offset="60%" stopColor="#2563eb" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#1e3a8a" stopOpacity="0.1" />
            </linearGradient>
            <linearGradient id="footerWaveFrontDark" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0f1b33" stopOpacity="0.96" />
              <stop offset="100%" stopColor="#070a10" stopOpacity="1" />
            </linearGradient>
          </defs>

          {/* Back big semi-circle wave */}
          <path
            d="M 0,130 C 340,-10 580,-10 820,105 C 1060,210 1260,185 1440,70 L 1440,320 L 0,320 Z"
            fill="url(#footerWaveBack)"
          />

          {/* Middle big semi-circle wave */}
          <path
            d="M 0,75 C 280,195 520,205 840,95 C 1100,5 1280,25 1440,100 L 1440,320 L 0,320 Z"
            fill="url(#footerWaveMid)"
          />

          {/* Front big semi-circle wave body containing footer content */}
          <path
            d="M 0,125 C 320,15 580,15 800,105 C 1020,195 1240,175 1440,85 L 1440,320 L 0,320 Z"
            fill="url(#footerWaveFrontDark)"
          />

          {/* Subtle blue crest highlight */}
          <path
            d="M 0,125 C 320,15 580,15 800,105 C 1020,195 1240,175 1440,85"
            fill="none"
            stroke="#356df3"
            strokeOpacity="0.28"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      {/* Footer Content sitting inside the wave */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-10 sm:pt-32 lg:pt-44 lg:pb-14">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-7 md:gap-8">
          {/* Top row on mobile: Brand + Back to top */}
          <div className="flex items-center justify-between gap-4 w-full md:w-auto">
            <Link
              href="#hero"
              className="group flex flex-col items-start transition-opacity hover:opacity-90"
            >
              <span className="font-bold text-lg sm:text-xl lg:text-2xl text-white dark:text-[#f9fafb] tracking-tight leading-snug">
                Shahnawaz Shaikh
              </span>
              <span className="text-xs sm:text-sm font-medium text-[#F4F6F8] dark:text-[#F4F6F8] tracking-normal mt-0.5">
                Software Engineer | Full-Stack &amp; AI
              </span>
            </Link>

            {/* Back to top on mobile right */}
            <button
              onClick={scrollToTop}
              className="md:hidden group flex flex-col items-center gap-1 text-[#F4F6F8] hover:text-white transition-colors shrink-0 cursor-pointer"
              aria-label="Back to top"
            >
              <div className="p-2.5 rounded-full border border-white/15 bg-white/5 group-hover:bg-white/10 group-hover:border-[#356df3] transition-all shadow-2xs">
                <ArrowUp className="h-4 w-4" />
              </div>
              <span className="text-[11px] font-medium tracking-wide">
                Top
              </span>
            </button>
          </div>

          {/* Redirections: clean 3-column grid on mobile, inline flex on desktop */}
          <nav className="grid grid-cols-3 gap-x-4 gap-y-3 sm:flex sm:flex-wrap sm:items-center sm:gap-x-8 sm:gap-y-2 text-sm sm:text-base font-medium text-[#F4F6F8] w-full md:w-auto pt-4 border-t border-white/10 md:pt-0 md:border-t-0">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Back to top on desktop */}
          <button
            onClick={scrollToTop}
            className="hidden md:flex group flex-col items-center gap-1.5 text-[#F4F6F8] dark:text-[#F4F6F8] hover:text-white transition-colors cursor-pointer"
            aria-label="Back to top"
          >
            <div className="p-2.5 rounded-full border border-white/15 dark:border-[#1f2937] bg-white/5 dark:bg-[#111827] group-hover:bg-white/10 dark:group-hover:bg-[#161e2e] group-hover:border-[#356df3] group-hover:-translate-y-0.5 transition-all shadow-2xs">
              <ArrowUp className="h-4 w-4" />
            </div>
            <span className="text-xs sm:text-sm font-medium tracking-wide">
              Back to top
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
