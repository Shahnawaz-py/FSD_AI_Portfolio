"use client";

import { ArrowRight, FileText, Mail } from "lucide-react";
import HeroModel from "@/components/HeroModel";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative pt-24 pb-8 lg:pt-28 lg:pb-10 min-h-screen flex flex-col justify-between bg-transparent"
    >
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 flex-1 flex flex-col justify-between">
        {/* Top Center Giant Display Name (Lowered slightly, sleek outline + electric blue glow) */}
        <div className="text-center mt-4 sm:mt-6">
          <h2
            className="text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-[0.2em] text-[#356df3]/10 select-none drop-shadow-[0_0_22px_rgba(53,109,243,0.45)]"
            style={{ WebkitTextStroke: "1.5px rgba(147, 197, 253, 0.85)" }}
          >
            SHAHNAWAZ
          </h2>
        </div>

        {/* 3-Column Showcase: Left & Right anchored on Hero bottom bed, 3D Model lifted in center */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-end mt-auto">
          {/* Center 3D Model (Top on mobile, lifted center column on desktop) */}
          <div className="lg:col-span-4 lg:col-start-5 lg:row-start-1 flex justify-center lg:self-center lg:pb-10">
            <HeroModel />
          </div>

          {/* Left Column (Tall, thick bold stacked headline resting on Hero bottom bed) */}
          <div className="lg:col-span-4 lg:col-start-1 lg:row-start-1 flex flex-col items-start text-left lg:self-end">
            <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] xl:text-[4.35rem] font-black text-[#f9fafb] tracking-tight leading-[1.06] space-y-0.5">
              <span className="block">Building</span>
              <span className="block text-[#356df3]">Digital</span>
              <span className="block">Products</span>
              <span className="block">Solving Real</span>
              <span className="block text-[#60a5fa]">Problems</span>
            </h1>
          </div>

          {/* Right Column (Resting on Hero bottom bed, 3 CTAs in one line + metrics) */}
          <div className="lg:col-span-4 lg:col-start-9 lg:row-start-1 flex flex-col items-start lg:items-end text-left lg:text-right lg:self-end">
            <div className="flex flex-nowrap items-center lg:justify-end gap-2 whitespace-nowrap">
              <a
                href="#projects"
                className="btn-editorial-primary inline-flex items-center gap-1.5 text-xs sm:text-[13px] !px-3.5 !py-2"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" />
              </a>

              <a
                href="#contact"
                className="btn-editorial-secondary inline-flex items-center gap-1.5 text-xs sm:text-[13px] !px-3 !py-2"
              >
                <FileText className="h-3.5 w-3.5 text-[#F4F6F8] shrink-0" />
                <span>Resume</span>
              </a>

              <a
                href="#contact"
                className="btn-editorial-ghost inline-flex items-center gap-1.5 text-xs sm:text-[13px] !px-2.5 !py-2"
              >
                <Mail className="h-3.5 w-3.5 text-[#F4F6F8] shrink-0" />
                <span>Connect</span>
              </a>
            </div>

            {/* Hairline Divider + 2 Bold Metrics */}
            <div className="mt-5 pt-4 border-t border-white/15 w-full grid grid-cols-2 gap-6 text-left lg:text-right">
              <div>
                <div className="text-xl sm:text-2xl xl:text-[1.75rem] font-extrabold text-[#356df3] tabular-nums tracking-tight whitespace-nowrap">
                  1+ Year
                </div>
                <div className="text-xs font-medium text-[#F4F6F8] mt-0.5">
                  Experience
                </div>
              </div>

              <div>
                <div className="text-xl sm:text-2xl xl:text-[1.75rem] font-extrabold text-[#f9fafb] tabular-nums tracking-tight whitespace-nowrap">
                  10+ Full-Stack
                </div>
                <div className="text-xs font-medium text-[#F4F6F8] mt-0.5">
                  Projects Deployed
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
