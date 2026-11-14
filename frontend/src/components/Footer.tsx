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
    <footer className="bg-white border-t border-[#e4e7ec] py-12 lg:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Brand & Role - Exactly matching Navbar */}
          <Link
            href="#hero"
            className="group flex flex-col items-start transition-opacity hover:opacity-90"
          >
            <span className="font-bold text-lg sm:text-xl lg:text-2xl text-[#101828] tracking-tight leading-snug">
              Shahnawaz Shaikh
            </span>
            <span className="text-xs sm:text-sm font-medium text-[#667085] tracking-normal mt-0.5">
              Software Engineer · Full-Stack &amp; AI
            </span>
          </Link>

          {/* Redirections */}
          <nav className="flex flex-wrap items-center gap-x-6 sm:gap-x-8 gap-y-2 text-sm sm:text-base font-medium text-[#475467]">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-[#101828] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Back to top arrow with text below */}
          <button
            onClick={scrollToTop}
            className="group flex flex-col items-center gap-1.5 text-[#475467] hover:text-[#101828] transition-colors self-start md:self-auto cursor-pointer"
            aria-label="Back to top"
          >
            <div className="p-2.5 rounded-full border border-[#e4e7ec] bg-[#f8f9fb] group-hover:bg-white group-hover:border-[#101828] group-hover:-translate-y-0.5 transition-all shadow-2xs">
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
