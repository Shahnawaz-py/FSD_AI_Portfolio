"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, FileText } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  const navItems = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Academics", href: "#academics" },
    { label: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sectionIds = ["hero", "about", "skills", "projects", "experience", "academics", "contact"];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sectionIds) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 pointer-events-none">
      <div
        className={`max-w-6xl mx-auto rounded-full border backdrop-blur-md transition-all duration-300 pointer-events-auto ${scrolled
          ? "bg-white/95 dark:bg-[#111827]/90 border-[#d0d5dd] dark:border-[#374151]/80 shadow-xl shadow-black/10 dark:shadow-black/40 px-6 sm:px-8 py-3 sm:py-3.5"
          : "bg-white/85 dark:bg-[#111827]/75 border-[#e4e7ec] dark:border-[#1f2937] shadow-lg shadow-black/5 dark:shadow-black/25 px-6 sm:px-8 py-3.5 sm:py-4"
          }`}
      >
        <div className="flex items-center justify-between">
          {/* Left: Prominent Wordmark & Role (No Initials) */}
          <Link
            href="#hero"
            className="group flex flex-col items-start transition-opacity hover:opacity-90"
          >
            <span className="font-bold text-lg sm:text-xl lg:text-2xl text-[#101828] dark:text-[#f9fafb] tracking-tight leading-snug">
              Shahnawaz Shaikh
            </span>
            <span className="text-xs sm:text-sm font-medium text-[#667085] dark:text-[#F4F6F8] tracking-normal mt-0.5">
              Software Engineer · Full-Stack &amp; AI
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1.5 bg-[#f8f9fb]/90 dark:bg-[#0b0f17]/80 border border-[#e4e7ec] dark:border-[#1f2937] rounded-full px-3 py-1.5">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.replace("#", "");
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className={`px-3.5 py-1.5 text-xs sm:text-[13px] font-medium rounded-full transition-colors ${isActive
                    ? "bg-[#356df3] text-white shadow-xs"
                    : "text-[#475467] dark:text-[#F4F6F8] hover:text-[#101828] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5"
                    }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right Action CTAs */}
          <div className="flex items-center gap-2.5">
            <a
              href="#contact"
              className="hidden sm:inline-flex btn-editorial-primary !rounded-full items-center gap-2 px-5 py-2 text-xs sm:text-sm font-medium"
            >
              <span>Download Resume</span>
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-full text-[#344054] dark:text-[#F4F6F8] hover:text-[#101828] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors border border-[#e4e7ec] dark:border-[#374151]"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden max-w-6xl mx-auto mt-2 rounded-2xl border border-[#e4e7ec] dark:border-[#1f2937] bg-white/95 dark:bg-[#111827]/95 backdrop-blur-md px-4 pt-3 pb-5 shadow-xl shadow-black/15 dark:shadow-black/40 pointer-events-auto transition-all">
          <div className="flex flex-col gap-1.5">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2 rounded-lg text-sm font-medium text-[#344054] dark:text-[#F4F6F8] hover:bg-[#f8f9fb] dark:hover:bg-white/5 hover:text-[#101828] dark:hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}

            <div className="pt-3 mt-2 border-t border-[#e4e7ec] dark:border-[#1f2937] flex items-center justify-between">
              <div className="flex items-center gap-2">
              </div>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-editorial-primary !rounded-full text-xs flex items-center gap-1.5"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

