"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowRight, FileText, Mail } from "lucide-react";
import HeroModel from "@/components/HeroModel";

export default function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const nameRef = useRef<HTMLDivElement | null>(null);
  const modelRef = useRef<HTMLDivElement | null>(null);
  const leftRef = useRef<HTMLDivElement | null>(null);
  const rightRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set(
          [
            modelRef.current,
            leftRef.current?.children || [],
            rightRef.current?.children || [],
            nameRef.current,
          ],
          { opacity: 1, x: 0, y: 0, scale: 1 }
        );
        return;
      }

      const tl = gsap.timeline({
        delay: 0.2,
        defaults: { ease: "power2.out" },
      });

      // 1. Center 3D model first (silky, unhurried fade & rise)
      tl.fromTo(
        modelRef.current,
        { opacity: 0, scale: 0.97, y: 14 },
        { opacity: 1, scale: 1, y: 0, duration: 1.45, clearProps: "transform" }
      );

      // 2. Left headline lines: smooth left -> right
      if (leftRef.current) {
        tl.fromTo(
          leftRef.current.querySelectorAll(".hero-left-line"),
          { opacity: 0, x: -20 },
          {
            opacity: 1,
            x: 0,
            duration: 1.25,
            stagger: 0.16,
            clearProps: "transform",
          },
          "-=0.45"
        );
      }

      // 3. Right CTAs & metrics: smooth right -> left
      if (rightRef.current) {
        tl.fromTo(
          rightRef.current.children,
          { opacity: 0, x: 20 },
          {
            opacity: 1,
            x: 0,
            duration: 1.25,
            stagger: 0.22,
            clearProps: "transform",
          },
          "-=0.5"
        );
      }

      // 4. Top "SHAHNAWAZ" wordmark last (soft, calm settle)
      if (nameRef.current) {
        tl.fromTo(
          nameRef.current,
          { opacity: 0, y: -10 },
          { opacity: 1, y: 0, duration: 1.5, clearProps: "transform" },
          "-=0.45"
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative pt-24 pb-8 lg:pt-28 lg:pb-10 min-h-screen flex flex-col justify-between bg-transparent overflow-x-hidden"
    >
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 flex-1 flex flex-col justify-between">
        {/* Top Center Giant Display Name (commented out for now)
        <div ref={nameRef} className="text-center mt-5 sm:mt-7 opacity-0">
          <h2
            className="inline-block text-4xl sm:text-6xl lg:text-[4.75rem] font-black uppercase tracking-[0.22em] text-[#dbeafe]/85 select-none"
            style={{
              transform: "perspective(850px) rotateX(20deg) rotateZ(-1deg)",
              transformOrigin: "center bottom",
              WebkitMaskImage:
                "linear-gradient(to bottom, rgba(0,0,0,1) 58%, rgba(0,0,0,0.45) 88%, rgba(0,0,0,0.18) 100%)",
              maskImage:
                "linear-gradient(to bottom, rgba(0,0,0,1) 58%, rgba(0,0,0,0.45) 88%, rgba(0,0,0,0.18) 100%)",
              textShadow: [
                "0 1px 0 #93c5fd",
                "0 2px 0 #3b82f6",
                "0 3px 0 #1d4ed8",
                "0 4px 0 #1e3a8a",
                "0 5px 0 #172554",
                "0 6px 0 #0f172a",
                "0 7px 0 #090f1a",
                "0 8px 0 #05080f",
                "0 16px 24px rgba(4, 8, 18, 0.9)",
              ].join(", "),
            }}
          >
            SHAHNAWAZ
          </h2>
        </div>
        */}

        {/* 3-Column Showcase: Left & Right anchored on Hero bottom bed, 3D Model lifted in center */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-end mt-auto">
          {/* Center 3D Model (Appears first) */}
          <div
            ref={modelRef}
            className="lg:col-span-4 lg:col-start-5 lg:row-start-1 flex justify-center lg:self-center lg:pb-10 opacity-0"
          >
            <HeroModel />
          </div>

          {/* Left Column (Tall, thick bold stacked headline: left -> right) */}
          <div
            ref={leftRef}
            className="lg:col-span-4 lg:col-start-1 lg:row-start-1 flex flex-col items-start text-left lg:self-end"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] xl:text-[4.35rem] font-black text-[#f9fafb] tracking-tight leading-[1.06] space-y-0.5">
              <span className="hero-left-line block opacity-0">Building</span>
              <span className="hero-left-line block text-[#356df3] opacity-0">Digital</span>
              <span className="hero-left-line block opacity-0">Products</span>
              <span className="hero-left-line block opacity-0">Solving Real</span>
              <span className="hero-left-line block text-[#60a5fa] opacity-0">Problems</span>
            </h1>
          </div>

          {/* Right Column (CTAs & metrics: right -> left) */}
          <div
            ref={rightRef}
            className="lg:col-span-4 lg:col-start-9 lg:row-start-1 flex flex-col items-start lg:items-end text-left lg:text-right lg:self-end"
          >
            <div className="flex flex-nowrap items-center lg:justify-end gap-2 whitespace-nowrap opacity-0">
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
            <div className="mt-5 pt-4 border-t border-white/15 w-full grid grid-cols-2 gap-6 text-left lg:text-right opacity-0">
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
