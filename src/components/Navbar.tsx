"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { Menu, X, ArrowUpRight, FileText } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";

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
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
        ? "bg-[#ffffff]/95 backdrop-blur-md border-b border-[#e4e7ec] shadow-xs py-4 sm:py-5"
        : "bg-[#f8f9fb]/90 backdrop-blur-xs py-6 sm:py-7"
        }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Left: Prominent Wordmark & Role (No Initials) */}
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

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1.5 bg-white/80 border border-[#e4e7ec] rounded-full px-3.5 py-1.5 shadow-xs backdrop-blur-xs">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.replace("#", "");
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className={`px-3.5 py-1.5 text-xs sm:text-[13px] font-medium rounded-full transition-colors ${isActive
                    ? "bg-[#101828] text-white shadow-2xs"
                    : "text-[#475467] hover:text-[#101828] hover:bg-slate-50"
                    }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="#contact"
              className="btn-editorial-primary inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium"
            >
              <span>Download Resume</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-[#344054] hover:text-[#101828] hover:bg-white transition-colors border border-[#e4e7ec]"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-[#e4e7ec] bg-white px-4 pt-3 pb-6 shadow-md transition-all">
          <div className="flex flex-col gap-1.5">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2 rounded-lg text-sm font-medium text-[#344054] hover:bg-[#f8f9fb] hover:text-[#101828] transition-colors"
              >
                {item.label}
              </a>
            ))}

            <div className="pt-3 mt-2 border-t border-[#e4e7ec] flex items-center justify-between">
              <div className="flex items-center gap-2">
              </div>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-editorial-primary text-xs flex items-center gap-1.5"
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

