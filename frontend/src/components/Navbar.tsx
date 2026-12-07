"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import { Menu, X, FileText, Sun, Moon } from "lucide-react";

function subscribeTheme(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

function getThemeSnapshot(): "dark" | "light" {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function getServerThemeSnapshot(): "dark" | "light" {
  return "dark";
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    if (nextTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("portfolio_theme", nextTheme);
  };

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
            <span className="text-xs sm:text-sm font-medium text-[#667085] dark:text-[#9ca3af] tracking-normal mt-0.5">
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
                    : "text-[#475467] dark:text-[#9ca3af] hover:text-[#101828] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5"
                    }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right Action CTAs + Light/Dark Toggle */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={toggleTheme}
              type="button"
              role="switch"
              aria-checked={theme === "dark"}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className={`relative inline-flex items-center w-16 h-8 rounded-full p-1 border transition-colors duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#356df3] ${
                theme === "dark"
                  ? "bg-[#0b0f17] border-[#374151] hover:border-[#356df3]"
                  : "bg-[#f2f4f7] border-[#d0d5dd] hover:border-[#356df3]"
              }`}
            >
              {/* Track icons */}
              <span className="absolute inset-0 flex items-center justify-between px-2 pointer-events-none">
                <Sun className={`h-3.5 w-3.5 transition-opacity duration-300 ${theme === "dark" ? "text-[#9ca3af] opacity-80" : "opacity-0"}`} />
                <Moon className={`h-3.5 w-3.5 transition-opacity duration-300 ${theme === "light" ? "text-[#667085] opacity-80" : "opacity-0"}`} />
              </span>

              {/* Sliding thumb */}
              <span
                className={`relative z-10 flex items-center justify-center w-6 h-6 rounded-full shadow-sm transition-all duration-300 ${
                  theme === "dark"
                    ? "translate-x-8 bg-[#356df3] text-white"
                    : "translate-x-0 bg-white text-amber-500 border border-[#e4e7ec]"
                }`}
              >
                {theme === "dark" ? (
                  <Moon className="h-3.5 w-3.5" />
                ) : (
                  <Sun className="h-3.5 w-3.5" />
                )}
              </span>
            </button>

            <a
              href="#contact"
              className="hidden sm:inline-flex btn-editorial-primary !rounded-full items-center gap-2 px-5 py-2 text-xs sm:text-sm font-medium"
            >
              <span>Download Resume</span>
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-full text-[#344054] dark:text-[#d1d5db] hover:text-[#101828] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors border border-[#e4e7ec] dark:border-[#374151]"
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
                className="px-3.5 py-2 rounded-lg text-sm font-medium text-[#344054] dark:text-[#d1d5db] hover:bg-[#f8f9fb] dark:hover:bg-white/5 hover:text-[#101828] dark:hover:text-white transition-colors"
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

